// GET /api/articles/[slug] - Get single article
import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { getCache, setCache } from '@/lib/db/redis';

export async function GET(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    const user = await getCurrentUser(req);
    
    // Check cache
    const cacheKey = `article:${slug}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      return NextResponse.json({ success: true, data: cached });
    }
    
    // Get article
    const result = await query(
      `SELECT 
        a.*,
        json_build_object(
          'id', u.id,
          'firstName', u.first_name,
          'lastName', u.last_name,
          'displayName', u.display_name,
          'avatarUrl', u.avatar_url,
          'bio', u.bio
        ) as author,
        json_build_object(
          'id', c.id,
          'name', c.name,
          'slug', c.slug
        ) as category,
        json_build_object(
          'id', r.id,
          'name', r.name,
          'slug', r.slug
        ) as region,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', t.id,
              'name', t.name,
              'slug', t.slug
            )
          ) FILTER (WHERE t.id IS NOT NULL),
          '[]'
        ) as tags,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', m.id,
              'type', m.type,
              'url', m.url,
              'thumbnailUrl', m.thumbnail_url,
              'caption', m.caption,
              'altText', m.alt_text,
              'sortOrder', m.sort_order
            )
          ) FILTER (WHERE m.id IS NOT NULL),
          '[]'
        ) as media
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN regions r ON a.region_id = r.id
      LEFT JOIN article_tags at ON a.id = at.article_id
      LEFT JOIN tags t ON at.tag_id = t.id
      LEFT JOIN article_media m ON a.id = m.article_id
      WHERE a.slug = $1 AND a.deleted_at IS NULL
      GROUP BY a.id, u.id, c.id, r.id`,
      [slug]
    );
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Article not found' } },
        { status: 404 }
      );
    }
    
    const article = result.rows[0];
    
    // Check visibility permissions
    if (article.visibility === 'premium' && (!user || user.subscriptionTier === 'free')) {
      return NextResponse.json(
        { success: false, error: { code: 'PREMIUM_REQUIRED', message: 'Premium subscription required' } },
        { status: 402 }
      );
    }
    
    // Track view (async, don't wait)
    if (!user || user.id !== article.author_id) {
      query(
        'INSERT INTO article_views (article_id, user_id, ip_address, user_agent) VALUES ($1, $2, $3, $4)',
        [article.id, user?.id, req.ip, req.headers.get('user-agent')]
      );
    }
    
    // Cache article
    await setCache(cacheKey, article, 300); // 5 minutes
    
    return NextResponse.json({ success: true, data: article });
  } catch (error) {
    console.error('Get article error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch article' } },
      { status: 500 }
    );
  }
}

// PATCH /api/articles/[slug] - Update article
export async function PATCH(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { getCurrentUser, hasPermission } = await import('@/lib/auth');
  const user = await getCurrentUser(req);
  
  if (!user) {
    return NextResponse.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
      { status: 401 }
    );
  }
  
  try {
    const { slug } = params;
    const body = await req.json();
    
    // Get existing article
    const existingResult = await query(
      'SELECT * FROM articles WHERE slug = $1 AND deleted_at IS NULL',
      [slug]
    );
    
    if (existingResult.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Article not found' } },
        { status: 404 }
      );
    }
    
    const article = existingResult.rows[0];
    
    // Check permissions
    const canEditAny = hasPermission(user, 'edit:any');
    const canEditOwn = hasPermission(user, 'edit:own') && article.author_id === user.id;
    
    if (!canEditAny && !canEditOwn) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } },
        { status: 403 }
      );
    }
    
    // Build update query
    const updates: string[] = [];
    const values: any[] = [];
    
    const allowedFields = [
      'title', 'subtitle', 'content', 'featured_image', 'category_id',
      'region_id', 'status', 'visibility', 'scheduled_at', 'seo_title',
      'seo_description', 'internal_notes'
    ];
    
    for (const [key, value] of Object.entries(body)) {
      const dbKey = key.replace(/[A-Z]/g, l => `_${l.toLowerCase()}`);
      if (allowedFields.includes(dbKey) && value !== undefined) {
        updates.push(`${dbKey} = $${values.length + 1}`);
        values.push(value);
      }
    }
    
    if (updates.length === 0) {
      return NextResponse.json(
        { success: false, error: { code: 'NO_CHANGES', message: 'No valid fields to update' } },
        { status: 400 }
      );
    }
    
    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    updates.push(`editor_id = $${values.length + 1}`);
    values.push(user.id);
    values.push(article.id);
    
    const result = await query(
      `UPDATE articles SET ${updates.join(', ')} WHERE id = $${values.length} RETURNING *`,
      values
    );
    
    // Clear cache
    const { deleteCache } = await import('@/lib/db/redis');
    await deleteCache(`article:${slug}`);
    
    return NextResponse.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Update article error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to update article' } },
      { status: 500 }
    );
  }
}

// DELETE /api/articles/[slug] - Delete article (soft delete)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { getCurrentUser, hasPermission } = await import('@/lib/auth');
  const user = await getCurrentUser(req);
  
  if (!user) {
    return NextResponse.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
      { status: 401 }
    );
  }
  
  try {
    const { slug } = params;
    
    // Get existing article
    const existingResult = await query(
      'SELECT * FROM articles WHERE slug = $1 AND deleted_at IS NULL',
      [slug]
    );
    
    if (existingResult.rows.length === 0) {
      return NextResponse.json(
        { success: false, error: { code: 'NOT_FOUND', message: 'Article not found' } },
        { status: 404 }
      );
    }
    
    const article = existingResult.rows[0];
    
    // Check permissions
    const canDeleteAny = hasPermission(user, 'edit:any');
    const canDeleteOwn = hasPermission(user, 'edit:own') && article.author_id === user.id;
    
    if (!canDeleteAny && !canDeleteOwn) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } },
        { status: 403 }
      );
    }
    
    // Soft delete
    await query(
      'UPDATE articles SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1',
      [article.id]
    );
    
    // Clear cache
    const { deleteCache } = await import('@/lib/db/redis');
    await deleteCache(`article:${slug}`);
    
    return NextResponse.json({ success: true, message: 'Article deleted' });
  } catch (error) {
    console.error('Delete article error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to delete article' } },
      { status: 500 }
    );
  }
}
