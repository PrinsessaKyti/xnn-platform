'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import { Article } from '@/types';
import { formatRelativeTime } from '@/lib/utils';

interface FeaturedSectionProps {
  article: Article | null;
  headlines: Article[];
}

export function FeaturedSection({ article, headlines }: FeaturedSectionProps) {
  if (!article) return null;

  return (
    <section className="py-20 px-6 lg:px-12 bg-xnn-bg dark:bg-xnn-dark">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <span className="xnn-label mb-3 block">Focus</span>
          <Link href={`/article/${article.slug}`} className="xnn-card overflow-hidden group block">
            <div className="h-80 lg:h-96 overflow-hidden">
              <Image
                src={article.featuredImage || '/images/placeholder.jpg'}
                alt={article.title}
                width={800}
                height={500}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <span className="xnn-badge-category mb-3 inline-block">{article.category?.name}</span>
              <h2 className="xnn-headline-2 mb-4 group-hover:text-xnn-red transition-colors">
                {article.title}
              </h2>
              <p className="xnn-body text-xnn-muted mb-6 max-w-2xl">{article.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xnn-muted text-sm">
                  <Clock className="w-4 h-4" />
                  {article.readingTime} min read
                </div>
                <span className="text-xnn-red font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read the full feature <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div>
          <span className="xnn-label mb-3 block">Latest</span>
          <div className="space-y-4">
            {headlines.map((item) => (
              <Link
                key={item.id}
                href={`/article/${item.slug}`}
                className="block p-4 bg-white dark:bg-card rounded-lg border border-[rgba(11,12,16,0.08)] dark:border-white/10 hover:border-xnn-red/30 hover:shadow-md transition-all group"
              >
                <h4 className="font-serif font-bold text-base mb-1 group-hover:text-xnn-red transition-colors">
                  {item.title}
                </h4>
                <span className="text-xnn-muted text-sm">{formatRelativeTime(item.publishedAt || item.createdAt)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
