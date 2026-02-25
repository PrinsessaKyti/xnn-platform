'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface Broadcast {
  id: string;
  title: string;
  scheduled_at: string;
  is_live: boolean;
  program_title: string;
}

interface LiveBroadcastSectionProps {
  broadcasts: Broadcast[];
}

export function LiveBroadcastSection({ broadcasts }: LiveBroadcastSectionProps) {
  const liveBroadcast = broadcasts.find((b) => b.is_live);
  const upcomingBroadcasts = broadcasts.filter((b) => !b.is_live).slice(0, 3);

  return (
    <section className="py-20 px-6 lg:px-12 bg-xnn-dark text-white">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <span className="xnn-label mb-3 block text-white/50">Now</span>
          <Link href="/live" className="block relative rounded-[10px] overflow-hidden group">
            <div className="h-80 lg:h-96 overflow-hidden bg-gradient-to-br from-xnn-red/20 to-xnn-dark">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-xnn-red/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <div className="w-12 h-12 rounded-full bg-xnn-red flex items-center justify-center">
                      <span className="w-3 h-3 bg-white rounded-full" />
                    </div>
                  </div>
                  <span className="text-xnn-red font-semibold uppercase tracking-wider">Live Now</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h2 className="xnn-headline-2 text-white mb-4">
                {liveBroadcast?.title || 'Markets Close: Live Analysis'}
              </h2>
              <p className="text-white/70 mb-6 max-w-xl">
                Real-time context on the day&apos;s moves and what comes next.
              </p>
              <span className="inline-flex items-center gap-2 text-xnn-red font-semibold">
                Join the live briefing <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        </div>

        <div>
          <span className="xnn-label mb-3 block text-white/50">Upcoming</span>
          <div className="space-y-4">
            {upcomingBroadcasts.map((broadcast, index) => (
              <div
                key={broadcast.id}
                className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
              >
                <span className="text-xnn-red font-mono font-bold">
                  {new Date(broadcast.scheduled_at).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
                <span className="text-white font-medium">{broadcast.title || broadcast.program_title}</span>
              </div>
            ))}
            {upcomingBroadcasts.length === 0 && (
              <p className="text-white/50">No upcoming broadcasts scheduled.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
