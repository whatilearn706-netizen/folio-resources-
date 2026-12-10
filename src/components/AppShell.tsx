'use client';

import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';

export function AppShell({
  children,
  overlayHeader = false,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
}) {
  return (
    <div className="min-h-screen bg-[#050608] text-zinc-100 flex flex-col relative selection:bg-sky-500/30">
      <ScrollProgressBar />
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
            ? 'absolute top-0 inset-x-0 z-30 bg-transparent border-b border-transparent pointer-events-none'
            : 'sticky top-0 z-30 border-b border-white/[0.08] bg-[#050608]/90 backdrop-blur-md'
        }
      >
        <div className="w-full px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="pointer-events-auto flex items-center gap-3 shrink-0">
            <BrandMark className="w-7 h-7" />
            <div className="flex flex-col leading-tight">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                CodexBase
              </span>
              <span className="text-[10px] font-mono tracking-wide text-zinc-400">
                Built by Kollabrix
              </span>
            </div>
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full">{children}</main>

      <footer className="relative z-10 border-t border-white/[0.07] py-6 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
          <span>CodexBase · Built by Kollabrix</span>
          <span>Beginner · Intermediate · Pro</span>
        </div>
      </footer>
    </div>
  );
}
