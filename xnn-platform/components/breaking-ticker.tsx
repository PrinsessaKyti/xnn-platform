'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { query } from '@/lib/db';

interface BreakingNews {
  id: string;
  content: string;
  linkUrl?: string;
}

async function getBreakingNews(): Promise<BreakingNews[]> {
  const result = await query<BreakingNews>(`
    SELECT id, content, link_url
    FROM breaking_ticker
    WHERE is_active = true 
      AND (expires_at IS NULL OR expires_at > CURRENT_TIMESTAMP)
      AND starts_at <= CURRENT_TIMESTAMP
    ORDER BY priority DESC, created_at DESC
    LIMIT 5
  `);
  return result.rows;
}

export function BreakingTicker() {
  const [news, setNews] = useState<BreakingNews[]>([]);

  useEffect(() => {
    getBreakingNews().then(setNews);
    
    // Refresh every 30 seconds
    const interval = setInterval(() => {
      getBreakingNews().then(setNews);
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (news.length === 0) return null;

  // Duplicate news for seamless scrolling
  const duplicatedNews = [...news, ...news];

  return (
    <div className="bg-xnn-dark text-white py-2 overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 px-4 lg:px-6">
          <span className="xnn-badge-breaking">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
            BREAKING
          </span>
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="animate-ticker whitespace-nowrap flex gap-12">
            {duplicatedNews.map((item, i) => (
              <span key={`${item.id}-${i}`} className="text-sm font-medium flex items-center gap-3">
                {item.linkUrl ? (
                  <Link href={item.linkUrl} className="hover:text-xnn-red transition-colors">
                    {item.content}
                  </Link>
                ) : (
                  item.content
                )}
                <span className="w-1 h-1 bg-xnn-red rounded-full" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
