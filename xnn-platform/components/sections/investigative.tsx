'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import { Article } from '@/types';

interface InvestigativeSectionProps {
  articles: Article[];
}

export function InvestigativeSection({ articles }: InvestigativeSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section className="py-20 px-6 lg:px-12 bg-white dark:bg-xnn-dark/50">
      <div className="mb-12">
        <span className="xnn-label mb-3 block">Depth</span>
        <h2 className="xnn-headline-2">Investigative Desk</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/article/${article.slug}`}
            className="xnn-card overflow-hidden group"
          >
            <div className="h-48 overflow-hidden">
              <Image
                src={article.featuredImage || '/images/placeholder.jpg'}
                alt={article.title}
                width={400}
                height={300}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">
                {article.category?.name}
              </span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">
                {article.title}
              </h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                {article.readingTime} min
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
