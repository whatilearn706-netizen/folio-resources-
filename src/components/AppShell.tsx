'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';

const FOOTER_COLUMNS = [
  {
    heading: 'TRACKS',
    links: [
      { label: 'Beginner', href: '#tracks' },
      { label: 'Intermediate', href: '#tracks' },
      { label: 'Pro', href: '#tracks' },
      { label: 'From Scratch to Skills', href: '#tracks' },
    ],
  },
  {
    heading: 'CATEGORIES',
    links: [
      { label: 'Java & Python', href: '#categories' },
      { label: 'Web Dev & React', href: '#categories' },
      { label: 'JavaScript & Node.js', href: '#categories' },
      { label: 'C & C++', href: '#categories' },
      { label: 'SQL & MySQL', href: '#categories' },
    ],
  },
  {
    heading: 'PRACTICE',
    links: [
      { label: 'Coding Challenges', href: '#practice' },
      { label: 'Topic Drills', href: '#practice' },
      { label: 'Mini Projects', href: '#practice' },
    ],
  },
];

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

      <footer className="relative z-10 border-t border-white/[0.08] bg-[#050608] pt-14 pb-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand summary */}
            <div className="md:col-span-4 space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <BrandMark className="w-8 h-8" />
                <div className="flex flex-col leading-tight">
                  <span className="text-lg font-bold tracking-tight text-white">
                    CodexBase
                  </span>
                  <span className="text-[10px] font-mono tracking-wide text-zinc-400">
                    Built by Kollabrix
                  </span>
                </div>
              </Link>

              <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                From Scratch to Skills — structured engineering tracks and core computer science built for web and mobile.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>Beginner · Intermediate · Pro</span>
              </div>
            </div>

            {/* Structured navigation columns */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="space-y-4">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          className="text-sm text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Ecosystem & Studio column */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                  ECOSYSTEM
                </h3>
                <ul className="space-y-2.5">
                  <li>
                    <a
                      href="https://kollabrix.in"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1 py-0.5"
                    >
                      <span>Kollabrix Studio</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#tracks"
                      className="text-sm text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                    >
                      Web Platform
                    </a>
                  </li>
                  <li>
                    <span className="text-sm text-zinc-400 inline-block py-0.5">
                      Mobile App · Next
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
            <span>© 2026 CodexBase · Built by Kollabrix</span>
            <a
              href="#tracks"
              className="text-zinc-300 hover:text-white font-mono transition-colors"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
