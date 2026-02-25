// Articles API Routes
import { NextRequest, NextResponse } from 'next/server';
import { query, getPagination, buildQuery } from '@/lib/db';
import { getCurrentUser, hasPermission } from '@/lib/auth';
import { rateLimit } from '@/lib/middleware/rateLimit';
import { createArticleSchema, articleQuerySchema } from '@/lib/utils/validation';
import { generateUniqueSlug, calculateReadingTime, generateExcerpt } from '@/lib/utils';
import { ZodError } from 'zod';
import { Article } from '@/types';

// GET /api/articles - List articles
export async function GET(req: NextRequest) {
  // Apply rate limiting
  const rateLimitResponse = await rateLimit('api')(req);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const { searchParams } = new URL(req.url);
    const params = Object.fromEntries(searchParams.entries());
    
    // Validate query params
    const validatedParams = articleQuerySchema.parse(params);
    const { limit, offset } = getPagination({ page: validatedParams.page, limit: validatedParams.limit });
    
    // Build query conditions
    const conditions: string[] = ['a.deleted_at IS NULL'];
    const queryParams: any[] = [];
    
    if (validatedParams.status) {
      conditions.push(`a.status = $${queryParams.length + 1}`);
      queryParams.push(validatedParams.status);
    } else {
      // Default to published for public access
      conditions.push(`a.status = 'published'`);
    }
    
    if (validatedParams.category) {
      conditions.push(`c.slug = $${queryParams.length + 1}`);
      queryParams.push(validatedParams.category);
    }
    
    if (validatedParams.region) {
      conditions.push(`r.slug = $${queryParams.length + 1}`);
      queryParams.push(validatedParams.region);
    }
    
    if (validatedParams.author) {
      conditions.push(`a.author_id = $${queryParams.length + 1}`);
      queryParams.push(validatedParams.author);
    }
    
    if (validatedParams.featured) {
      conditions.push(`a.is_featured = true`);
    }
    
    if (validatedParams.breaking) {
      conditions.push(`a.is_breaking = true`);
    }
    
    // Get total count
    const countResult = await query(
      `SELECT COUNT(*) FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN regions r ON a.region_id = r.id
       WHERE ${conditions.join(' AND ')}`,
      queryParams
    );
    
    const total = parseInt(countResult.rows[0].count);
    
    // Get articles
    const articlesQuery = `
      SELECT 
        a.id, a.title, a.slug, a.subtitle, a.excerpt, a.featured_image,
        a.status, a.visibility, a.is_breaking, a.is_featured, a.is_premium,
        a.reading_time, a.view_count, a.comment_count, a.like_count,
        a.published_at, a.created_at, a.updated_at,
        json_build_object(
          'id', u.id,
          'firstName', u.first_name,
          'lastName', u.last_name,
          'displayName', u.display_name,
          'avatarUrl', u.avatar_url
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
        ) as region
      FROM articles a
      LEFT JOIN users u ON a.author_id = u.id
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN regions r ON a.region_id = r.id
      WHERE ${conditions.join(' AND ')}
      ORDER BY a.${validatedParams.sortBy} ${validatedParams.sortOrder}
      LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}
    `;
    
    const articlesResult = await query<Article>(articlesQuery, [...queryParams, limit, offset]);
    
    return NextResponse.json({
      success: true,
      data: articlesResult.rows,
      meta: {
        page: validatedParams.page || 1,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasMore: offset + limit < total,
      },
    });
  } catch (error) {
    console.error('Get articles error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch articles' } },
      { status: 500 }
    );
  }
}

// POST /api/articles - Create article
export async function POST(req: NextRequest) {
  // Check authentication
  const user = await getCurrentUser(req);
  if (!user) {
    return NextResponse.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
      { status: 401 }
    );
  }
  
  // Check permission
  if (!hasPermission(user, 'create:article')) {
    return NextResponse.json(
      { success: false, error: { code: 'FORBIDDEN', message: 'Permission denied' } },
      { status: 403 }
    );
  }
  
  // Apply rate limiting
  const rateLimitResponse = await rateLimit('article')(req);
  if (rateLimitResponse) return rateLimitResponse;

  try {
    const body = await req.json();
    
    // Validate input
    const validatedData = createArticleSchema.parse(body);
    
    // Generate unique slug
    const slug = await generateUniqueSlug(validatedData.title, async (s) => {
      const result = await query('SELECT id FROM articles WHERE slug = $1', [s]);
      return result.rows.length > 0;
    });
    
    // Calculate reading time and excerpt
    const readingTime = calculateReadingTime(validatedData.content);
    const excerpt = validatedData.subtitle || generateExcerpt(validatedData.content, 200);
    
    // Parse SEO keywords
    const seoKeywords = validatedData.seoKeywords
      ? validatedData.seoKeywords.split(',').map(k => k.trim()).filter(Boolean)
      : [];
    
    // Insert article
    const result = await query<Article>(
      `INSERT INTO articles (
        title, slug, subtitle, excerpt, content, featured_image,
        author_id, category_id, region_id, status, visibility,
        reading_time, word_count, scheduled_at,
        seo_title, seo_description, seo_keywords, internal_notes
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *`,
      [
        validatedData.title,
        slug,
        validatedData.subtitle,
        excerpt,
        validatedData.content,
        validatedData.featuredImage,
        user.id,
        validatedData.categoryId,
        validatedData.regionId,
        validatedData.status,
        validatedData.visibility,
        readingTime,
        validatedData.content.split(/\s+/).length,
        validatedData.scheduledAt,
        validatedData.seoTitle,
        validatedData.seoDescription,
        seoKeywords,
        validatedData.internalNotes,
      ]
    );
    
    const article = result.rows[0];
    
    // Handle tags
    if (validatedData.tags && validatedData.tags.length > 0) {
      for (const tagName of validatedData.tags) {
        // Create tag if doesn't exist
        const tagResult = await query(
          `INSERT INTO tags (name, slug) VALUES ($1, $2)
           ON CONFLICT (slug) DO UPDATE SET usage_count = tags.usage_count + 1
           RETURNING id`,
          [tagName, tagName.toLowerCase().replace(/\s+/g, '-')]
        );
        
        // Link tag to article
        await query(
          'INSERT INTO article_tags (article_id, tag_id) VALUES ($1, $2)',
          [article.id, tagResult.rows[0].id]
        );
      }
    }
    
    return NextResponse.json({
      success: true,
      data: article,
    }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: error.errors } },
        { status: 400 }
      );
    }
    
    console.error('Create article error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to create article' } },
      { status: 500 }
    );
  }
}
