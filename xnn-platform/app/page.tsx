import { Suspense } from 'react';
import { Metadata } from 'next';
import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/sections/hero';
import { TopStoriesSection } from '@/components/sections/top-stories';
import { InvestigativeSection } from '@/components/sections/investigative';
import { FeaturedSection } from '@/components/sections/featured';
import { RegionalSection } from '@/components/sections/regional';
import { LiveBroadcastSection } from '@/components/sections/live-broadcast';
import { SubscribeSection } from '@/components/sections/subscribe';
import { Footer } from '@/components/footer';
import { BreakingTicker } from '@/components/breaking-ticker';
import { query } from '@/lib/db';
import { Article } from '@/types';

export const metadata: Metadata = {
  title: 'Xana National News (XNN) - The World, Delivered with Precision',
  description: 'Xana National News provides authoritative coverage of global events with unmatched depth and clarity.',
};

async function getHeroArticle(): Promise<Article | null> {
  const result = await query<Article>(`
    SELECT a.*, 
      json_build_object('id', u.id, 'firstName', u.first_name, 'lastName', u.last_name, 'displayName', u.display_name) as author,
      json_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category
    FROM articles a
    LEFT JOIN users u ON a.author_id = u.id
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published' AND a.is_featured = true AND a.deleted_at IS NULL
    ORDER BY a.published_at DESC
    LIMIT 1
  `);
  return result.rows[0] || null;
}

async function getTopStories(): Promise<Article[]> {
  const result = await query<Article>(`
    SELECT a.*, 
      json_build_object('id', u.id, 'firstName', u.first_name, 'lastName', u.last_name, 'displayName', u.display_name) as author,
      json_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category
    FROM articles a
    LEFT JOIN users u ON a.author_id = u.id
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published' AND a.deleted_at IS NULL
    ORDER BY a.published_at DESC
    LIMIT 6
  `);
  return result.rows;
}

async function getInvestigativeStories(): Promise<Article[]> {
  const result = await query<Article>(`
    SELECT a.*, 
      json_build_object('id', u.id, 'firstName', u.first_name, 'lastName', u.last_name, 'displayName', u.display_name) as author,
      json_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category
    FROM articles a
    LEFT JOIN users u ON a.author_id = u.id
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published' AND c.slug = 'investigations' AND a.deleted_at IS NULL
    ORDER BY a.published_at DESC
    LIMIT 4
  `);
  return result.rows;
}

async function getFeaturedStory(): Promise<Article | null> {
  const result = await query<Article>(`
    SELECT a.*, 
      json_build_object('id', u.id, 'firstName', u.first_name, 'lastName', u.last_name, 'displayName', u.display_name) as author,
      json_build_object('id', c.id, 'name', c.name, 'slug', c.slug) as category
    FROM articles a
    LEFT JOIN users u ON a.author_id = u.id
    LEFT JOIN categories c ON a.category_id = c.id
    WHERE a.status = 'published' AND c.slug = 'world' AND a.deleted_at IS NULL
    ORDER BY a.view_count DESC
    LIMIT 1
  `);
  return result.rows[0] || null;
}

async function getLatestHeadlines(): Promise<Article[]> {
  const result = await query<Article>(`
    SELECT id, title, slug, published_at
    FROM articles
    WHERE status = 'published' AND deleted_at IS NULL
    ORDER BY published_at DESC
    LIMIT 5
  `);
  return result.rows;
}

async function getRegionalStories(): Promise<Article[]> {
  const result = await query<Article>(`
    SELECT a.*, 
      json_build_object('id', r.id, 'name', r.name, 'slug', r.slug) as region
    FROM articles a
    LEFT JOIN regions r ON a.region_id = r.id
    WHERE a.status = 'published' AND a.region_id IS NOT NULL AND a.deleted_at IS NULL
    ORDER BY a.published_at DESC
    LIMIT 4
  `);
  return result.rows;
}

async function getLiveBroadcast() {
  const result = await query(`
    SELECT bs.*, bp.title as program_title
    FROM broadcast_schedules bs
    LEFT JOIN broadcast_programs bp ON bs.program_id = bp.id
    WHERE bs.scheduled_at > CURRENT_TIMESTAMP - INTERVAL '2 hours'
    ORDER BY bs.scheduled_at ASC
    LIMIT 3
  `);
  return result.rows;
}

export default async function HomePage() {
  const [
    heroArticle,
    topStories,
    investigativeStories,
    featuredStory,
    latestHeadlines,
    regionalStories,
    liveBroadcasts,
  ] = await Promise.all([
    getHeroArticle(),
    getTopStories(),
    getInvestigativeStories(),
    getFeaturedStory(),
    getLatestHeadlines(),
    getRegionalStories(),
    getLiveBroadcast(),
  ]);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        <Suspense fallback={<div className="h-screen bg-gray-100 animate-pulse" />}>
          <HeroSection article={heroArticle} />
        </Suspense>
        
        <BreakingTicker />
        
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <TopStoriesSection articles={topStories} />
        </Suspense>
        
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <InvestigativeSection articles={investigativeStories} />
        </Suspense>
        
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <FeaturedSection article={featuredStory} headlines={latestHeadlines} />
        </Suspense>
        
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <RegionalSection articles={regionalStories} />
        </Suspense>
        
        <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
          <LiveBroadcastSection broadcasts={liveBroadcasts} />
        </Suspense>
        
        <SubscribeSection />
      </main>
      
      <Footer />
      
      <div className="grain-overlay" />
    </div>
  );
}
