'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Flame, Home, Map, Terminal } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { BEGINNER_LESSONS } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

const NAV_ITEMS = [
  { href: '/', label: 'Overview', icon: Home, match: (p: string) => p === '/' },
  {
    href: '/tracks/beginner',
    label: 'Beginner',
    icon: BookOpen,
    match: (p: string) => p.startsWith('/tracks'),
  },
  {
    href: '/playground',
    label: 'Playground',
    icon: Terminal,
    match: (p: string) => p.startsWith('/playground'),
  },
  {
    href: '/roadmap',
    label: '4-Yr Roadmap',
    icon: Map,
    match: (p: string) => p.startsWith('/roadmap'),
  },
];

export function AppShell({
  children,
  overlayHeader = false,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
}) {
  const pathname = usePathname();
  const { progress, hydrated } = useLearnerProgress();

  const completedCount = progress.completedLessons.length;
  const totalLessons = BEGINNER_LESSONS.length;

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-100 flex flex-col relative selection:bg-sky-500/30">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 inset-x-0 h-[440px] z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 280px at 50% 0%, rgba(56,189,248,0.14) 0%, rgba(167,139,250,0.05) 45%, rgba(5,6,8,0) 78%)',
        }}
      />

      <header
        className={
          overlayHeader
            ? 'fixed top-0 inset-x-0 z-30 bg-transparent border-b border-transparent pointer-events-none'
            : 'sticky top-0 z-30 border-b border-white/[0.08] bg-[#050608]/85 backdrop-blur-md'
        }
      >
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            <BrandMark className="w-7 h-7" />
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">
              CodexBase
            </span>
            <span className="hidden lg:inline-flex px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-[10px] font-mono text-zinc-400">
              Built by Kollabrix
            </span>
          </Link>

          {!overlayHeader && (
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const active = item.match(pathname);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-white/[0.1] text-white border border-white/[0.12]'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
            <Link
              href="/tracks/beginner"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B0D12] border border-white/[0.1] hover:border-sky-400/40 transition-colors text-xs"
            >
              <Flame className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-mono text-zinc-200">
                {hydrated ? `${completedCount}/${totalLessons}` : `0/${totalLessons}`}
              </span>
              <span className="text-zinc-500">·</span>
              <span className="font-mono text-sky-300">{hydrated ? progress.xp : 0} XP</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full">{children}</main>

      <footer className="relative z-10 border-t border-white/[0.07] py-6 pb-24 md:pb-6 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>CodexBase · Built by Kollabrix</span>
          <span>Beginner → Intermediate → Pro · Website now, Mobile App ready</span>
        </div>
      </footer>

      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/[0.1] bg-[#07090E]/95 backdrop-blur-md"
      >
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  active ? 'text-sky-400' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
