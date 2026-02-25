'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import { Article } from '@/types';
import { formatRelativeTime } from '@/lib/utils';

interface TopStoriesSectionProps {
  articles: Article[];
}

export function TopStoriesSection({ articles }: TopStoriesSectionProps) {
  if (articles.length === 0) return null;

  const mainStory = articles[0];
  const sideStories = articles.slice(1, 3);

  return (
    <section className="py-20 px-6 lg:px-12 bg-xnn-bg dark:bg-xnn-dark">
      <div className="mb-12">
        <span className="xnn-label mb-3 block">Coverage</span>
        <h2 className="xnn-headline-2">Top Stories</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Story */}
        <Link href={`/article/${mainStory.slug}`} className="xnn-card overflow-hidden group row-span-2">
          <div className="h-64 lg:h-80 overflow-hidden">
            <Image
              src={mainStory.featuredImage || '/images/placeholder.jpg'}
              alt={mainStory.title}
              width={800}
              height={400}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <span className="xnn-badge-category mb-3 inline-block">{mainStory.category?.name}</span>
            <h3 className="xnn-headline-3 mb-3 group-hover:text-xnn-red transition-colors">
              {mainStory.title}
            </h3>
            <p className="text-xnn-muted mb-4 line-clamp-2">{mainStory.excerpt}</p>
            <div className="flex items-center gap-2 text-xnn-muted text-sm">
              <Clock className="w-4 h-4" />
              {mainStory.readingTime} min
            </div>
          </div>
        </Link>

        {/* Side Stories */}
        {sideStories.map((story, index) => (
          <Link
            key={story.id}
            href={`/article/${story.slug}`}
            className="xnn-card overflow-hidden group flex flex-col sm:flex-row"
          >
            <div className="sm:w-2/5 h-48 sm:h-auto overflow-hidden">
              <Image
                src={story.featuredImage || '/images/placeholder.jpg'}
                alt={story.title}
                width={400}
                height={300}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center">
              <span className="xnn-badge-category mb-2 inline-block text-[10px]">
                {story.category?.name}
              </span>
              <h3 className="font-serif font-bold text-lg mb-2 group-hover:text-xnn-red transition-colors">
                {story.title}
              </h3>
              <div className="flex items-center gap-2 text-xnn-muted text-sm">
                <Clock className="w-4 h-4" />
                {story.readingTime} min
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
