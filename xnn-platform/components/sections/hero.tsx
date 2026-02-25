'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Article } from '@/types';
import { formatRelativeTime } from '@/lib/utils';

interface HeroSectionProps {
  article: Article | null;
}

export function HeroSection({ article }: HeroSectionProps) {
  if (!article) {
    return (
      <section className="relative h-screen flex items-center justify-center bg-xnn-dark">
        <div className="text-center text-white">
          <h1 className="xnn-headline mb-4">Welcome to XNN</h1>
          <p className="text-xl text-white/70">The world, delivered with precision.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-screen">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={article.featuredImage || '/images/hero-default.jpg'}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full px-6 lg:px-12"
        >
          <div className="max-w-4xl">
            <div className="xnn-card p-8 lg:p-12">
              {article.isBreaking && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="xnn-badge-breaking mb-6 inline-flex"
                >
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse-red" />
                  BREAKING
                </motion.span>
              )}

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="xnn-headline mb-6"
              >
                {article.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="xnn-body text-xnn-muted mb-8 max-w-xl"
              >
                {article.excerpt}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-wrap gap-4"
              >
                <Link href={`/article/${article.slug}`} className="xnn-btn-primary">
                  Read the full story
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link href="/live" className="xnn-btn-secondary">
                  Explore live briefings
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-6 flex items-center gap-4 text-sm text-xnn-muted"
              >
                <span>By {article.author?.displayName || `${article.author?.firstName} ${article.author?.lastName}`}</span>
                <span>•</span>
                <span>{formatRelativeTime(article.publishedAt || article.createdAt)}</span>
                <span>•</span>
                <span>{article.readingTime} min read</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
