'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types';

interface RegionalSectionProps {
  articles: Article[];
}

export function RegionalSection({ articles }: RegionalSectionProps) {
  if (articles.length === 0) return null;

  return (
    <section className="py-20 px-6 lg:px-12 bg-white dark:bg-xnn-dark/50">
      <div className="mb-12">
        <span className="xnn-label mb-3 block">Reach</span>
        <h2 className="xnn-headline-2">Regional Bureaus</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((article, index) => (
          <Link
            key={article.id}
            href={`/article/${article.slug}`}
            className={`xnn-card overflow-hidden group ${index === 0 ? 'row-span-2' : ''}`}
          >
            <div className={`overflow-hidden ${index === 0 ? 'h-80 lg:h-full' : 'h-48'}`}>
              <Image
                src={article.featuredImage || '/images/placeholder.jpg'}
                alt={article.title}
                width={400}
                height={index === 0 ? 600 : 300}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className={`p-5 ${index === 0 ? 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent' : ''}`}>
              <h3 className={`font-serif font-bold mb-1 ${index === 0 ? 'text-xl text-white' : 'group-hover:text-xnn-red transition-colors'}`}>
                {article.region?.name}
              </h3>
              <span className={index === 0 ? 'text-white/70 text-sm' : 'text-xnn-muted text-sm'}>
                Latest dispatch • {article.readingTime} min
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
