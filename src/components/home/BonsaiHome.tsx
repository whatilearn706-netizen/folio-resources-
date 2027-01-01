'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { NapkinHero } from '@/components/home/NapkinHero';
import { OwlScrollPath } from '@/components/home/OwlScrollPath';
import { RewardsSection } from '@/components/home/RewardsSection';
import { SiteFooter } from '@/components/home/SiteFooter';
import { StudioPillarsSection } from '@/components/home/StudioPillarsSection';
import { WhyDifferentSection } from '@/components/home/WhyDifferentSection';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { AppShell } from '@/components/AppShell';

export function BonsaiHome() {
  const [owlAway, setOwlAway] = useState(false);
  const [heroOwlHidden, setHeroOwlHidden] = useState(true);
  const [headerScrolled, setHeaderScrolled] = useState(false);

  // rAF-throttled scroll watcher with edge-triggered state updates (zero redundant renders)
  useEffect(() => {
    let raf = 0;
    let last = false;
    const check = () => {
      raf = 0;
      const next = window.scrollY > 40;
      if (next !== last) {
        last = next;
        setHeaderScrolled(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Always start at the very top of the page on refresh/reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };
    scrollToTop();
    window.addEventListener('pageshow', scrollToTop);
    return () => window.removeEventListener('pageshow', scrollToTop);
  }, []);

  return (
    <AppShell hideHeader hideFooter>
      <ScrollProgressBar />

      <div className="min-h-[100dvh] w-full cb-home-paper-bg text-[#22262B] overflow-x-clip flex flex-col">
        {/* Clean top bar — blends seamlessly into the hero paper at top, crisp frosted ivory on scroll (zero expensive blur lag!) */}
        <header
          className={`sticky top-0 z-30 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
            headerScrolled
              ? 'bg-[#FFFDF6]/95 border-[#411E04]/10 shadow-[0_6px_20px_-16px_rgba(29,43,58,0.16)]'
              : 'bg-[#F7F2E9] border-transparent shadow-none'
          }`}
        >
          <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 h-[86px] sm:h-[104px] flex items-center justify-between gap-4">
            <a
              id="cn-hero-brandmark"
              href="/"
              title="CodeNapkin Home"
              className="flex items-center shrink-0 hover:opacity-95 transition-opacity"
            >
              <BrandMark
                owlAway={owlAway}
                className="h-14 sm:h-[72px] lg:h-[86px] w-auto max-w-[72vw] sm:max-w-none contrast-[1.08] saturate-[1.08] drop-shadow-[0_2px_6px_rgba(29,43,58,0.1)]"
              />
            </a>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-full border border-[#1D2B3A]/20 bg-[#FFFDF6]/80 hover:bg-[#1D2B3A] text-[#1D2B3A] hover:text-[#FFFDF6] px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                Dashboard
              </Link>
              <HeaderAuthMenu variant="paper" />
            </div>
          </div>
        </header>

        {/* Unique Interactive Napkin Desk Hero */}
        <NapkinHero
          heroOwlHidden={heroOwlHidden}
          journeyDone={!owlAway && heroOwlHidden}
        />

        {/* Single continuous scroll-driven owl: Logo "O" slot -> S-curve (Java..C) -> Logo "O" slot */}
        <OwlScrollPath
          isHeroOwlSlide={false}
          onOwlAwayChange={setOwlAway}
          onHeroOwlHiddenChange={setHeroOwlHidden}
        />

        {/* Editorial Swiss-grid studio flow: 01 Chapters .. 05 Compiler */}
        <StudioPillarsSection />

        {/* 3-column Swiss-grid rewards overview: 01 Progression / 02 Habits & Seals / 03 Skins & Proof */}
        <RewardsSection />

        {/* CodeNapkin vs. Everyone Else comparison ledger */}
        <WhyDifferentSection />

        {/* Calm Swiss-editorial footer with full CodeNapkin logo & Built by Kollabrix */}
        <SiteFooter />
      </div>
    </AppShell>
  );
}
