'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export function SubscribeSection() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        toast.success('Successfully subscribed!');
        setEmail('');
      } else {
        toast.error('Failed to subscribe. Please try again.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20 px-6 lg:px-12 bg-xnn-bg dark:bg-xnn-dark">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="xnn-headline-2 mb-4">Get the briefing</h2>
        <p className="xnn-body text-xnn-muted mb-8 max-w-xl mx-auto">
          Start your day with clear, curated coverage—no noise, no fluff.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            className="flex-1 px-4 py-3 rounded-lg border border-[rgba(11,12,16,0.15)] dark:border-white/20 bg-white dark:bg-xnn-dark text-xnn-text dark:text-white placeholder:text-xnn-muted focus:border-xnn-red focus:ring-2 focus:ring-xnn-red/20 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="xnn-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Subscribing...' : 'Subscribe free'}
          </button>
        </form>

        <p className="text-sm text-xnn-muted">
          Prefer updates only?{' '}
          <a href="/alerts" className="text-xnn-red hover:underline">
            Join the breaking alerts
          </a>
        </p>
      </motion.div>
    </section>
  );
}
