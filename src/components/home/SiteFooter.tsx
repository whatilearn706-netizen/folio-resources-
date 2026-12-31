'use client';

import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

const STUDIO_LINKS = [
  { label: 'Chapters', href: '/beginner?lang=java&section=chapters' },
  { label: 'Videos', href: '/beginner?lang=java&section=videos' },
  { label: 'Notes', href: '/beginner?lang=java&section=notes' },
  { label: 'Practice', href: '/beginner?lang=java&section=practice' },
  { label: 'Compiler', href: '/beginner?lang=java&section=compiler' },
];

const TRACK_LINKS = [
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'react', label: 'React' },
  { id: 'sql', label: 'SQL' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'excel', label: 'Excel' },
  { id: 'cpp', label: 'C++' },
  { id: 'c', label: 'C' },
];

export function SiteFooter() {
  return (
    <footer
      aria-label="CodeNapkin Footer"
      className="relative w-full cb-footer-linen-bg border-t border-[#411E04]/12 shadow-[inset_0_16px_28px_-22px_rgba(65,30,4,0.22)] text-[#1D2B3A]"
    >
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Main 4-column editorial index */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand mark & Kollabrix attribution */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5 pr-0 lg:pr-8">
            <Link
              href="/"
              title="CodeNapkin Home"
              className="inline-block hover:opacity-95 transition-opacity"
            >
              <BrandMark className="h-16 sm:h-[76px] w-auto contrast-[1.08] saturate-[1.08] drop-shadow-[0_2px_6px_rgba(29,43,58,0.08)]" />
            </Link>

            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#344E4C]">
              Built by Kollabrix
            </p>

            <p className="font-sans text-[13.5px] leading-[1.68] text-[#4E5A64] max-w-[340px]">
              The best engineering ideas aren&apos;t born in bloated textbooks — they start sketched cleanly on a napkin: simple, visual, clear, and easy to revisit.
            </p>
          </div>

          {/* Col 2: Studio flow */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E777F]">
              [ STUDIO ]
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#1D2B3A]">
              {STUDIO_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-[#344E4C] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: All 11 core tracks */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E777F]">
              [ 11 CORE TRACKS ]
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[13.5px] text-[#1D2B3A]">
              {TRACK_LINKS.map((track) => (
                <li key={track.id}>
                  <Link
                    href={`/beginner?lang=${track.id}`}
                    className="hover:text-[#344E4C] hover:underline underline-offset-4 transition-colors"
                  >
                    {track.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Section jumps */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E777F]">
              [ JUMP TO ]
            </p>
            <ul className="space-y-2.5 text-[13.5px] text-[#1D2B3A]">
              <li>
                <a href="#tracks" className="hover:text-[#344E4C] hover:underline underline-offset-4 transition-colors">
                  Overview
                </a>
              </li>
              <li>
                <a href="#studio-flow" className="hover:text-[#344E4C] hover:underline underline-offset-4 transition-colors">
                  Studio Flow
                </a>
              </li>
              <li>
                <a href="#rewards" className="hover:text-[#344E4C] hover:underline underline-offset-4 transition-colors">
                  Rewards
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Baseline copyright strip */}
        <div className="py-6 border-t border-[#1D2B3A]/14 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6E777F]">
          <span>© 2026 CodeNapkin · Built by Kollabrix</span>
        </div>
      </div>
    </footer>
  );
}
