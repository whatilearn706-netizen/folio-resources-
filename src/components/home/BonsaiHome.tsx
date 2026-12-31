'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ChevronRight,
  CornerDownLeft,
  CornerDownRight,
  Share2,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { OwlScrollPath } from '@/components/home/OwlScrollPath';
import { RewardsSection } from '@/components/home/RewardsSection';
import { SiteFooter } from '@/components/home/SiteFooter';
import { StudioPillarsSection } from '@/components/home/StudioPillarsSection';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { TechLogo, type TechLogoId } from '@/components/TechLogos';
import { MOTION_EASE } from '@/lib/motion';

interface OrbitSlide {
  id: string;
  num: string;
  label: string;
  kickerTop: string;
  kickerSub: string;
  verticalWord: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  angleDeg: number;
}

const ORBIT_SLIDES: OrbitSlide[] = [
  {
    id: 'studio',
    num: '01',
    label: 'Beginner Studio',
    kickerTop: 'THE ART',
    kickerSub: 'OF LEARNING CODE',
    verticalWord: 'napkin',
    summary:
      'In the simplest sense, CodeNapkin turns 400 scattered playlists into one calm digital notebook — chapters, curated videos, crisp notes, and a live compiler under one roof.',
    ctaLabel: 'explore',
    ctaHref: '/beginner',
    angleDeg: 0,
  },
  {
    id: 'chapters',
    num: '02',
    label: 'Chapters & Notes',
    kickerTop: 'SKETCHED',
    kickerSub: 'NOT BLOATED',
    verticalWord: 'notes',
    summary:
      'Every topic is broken into bite-sized chapters with scannable summaries instead of 50-page PDFs — simple, visual, clear, and easy to revisit whenever you need them.',
    ctaLabel: 'open notes',
    ctaHref: '/beginner?lang=java&section=notes',
    angleDeg: 18,
  },
  {
    id: 'compiler',
    num: '03',
    label: 'Zero-Setup Runner',
    kickerTop: 'RUN CODE',
    kickerSub: 'ON DAY ONE',
    verticalWord: 'studio',
    summary:
      'No broken local SDKs, PATH errors, or heavy IDE downloads. Write, execute, test, and save code snippets directly inside the browser the moment you start.',
    ctaLabel: 'try runner',
    ctaHref: '/beginner?lang=python&section=compiler',
    angleDeg: -18,
  },
  {
    id: 'tracks',
    num: '04',
    label: '11 Core Tracks',
    kickerTop: 'ONE DOCK',
    kickerSub: 'EVERY ESSENTIAL',
    verticalWord: 'skills',
    summary:
      'Java, Python, HTML, CSS, JavaScript, SQL, MySQL, Excel, React, C++, and C — organized cleanly along a three-tier roadmap from Beginner to Mastery.',
    ctaLabel: 'open studio',
    ctaHref: '/beginner',
    angleDeg: 10,
  },
];

const CORE_SKILLS: Array<{ id: string; logo: TechLogoId; name: string }> = [
  { id: 'java', logo: 'java', name: 'Java' },
  { id: 'python', logo: 'python', name: 'Python' },
  { id: 'html', logo: 'html', name: 'HTML' },
  { id: 'css', logo: 'css', name: 'CSS' },
  { id: 'javascript', logo: 'javascript', name: 'JavaScript' },
  { id: 'react', logo: 'react', name: 'React' },
  { id: 'sql', logo: 'sql', name: 'SQL' },
  { id: 'mysql', logo: 'mysql', name: 'MySQL' },
  { id: 'excel', logo: 'excel', name: 'Excel' },
  { id: 'cpp', logo: 'cpp', name: 'C++' },
  { id: 'c', logo: 'c', name: 'C' },
];

function OrbitCenterpiece({
  slideId,
  heroOwlHidden,
  journeyDone,
}: {
  slideId: string;
  heroOwlHidden: boolean;
  journeyDone: boolean;
}) {
  if (slideId === 'studio') {
    if (journeyDone) {
      return (
        <div className="relative flex items-center justify-center h-full select-none bn-float">
          <div className="relative w-[290px] sm:w-[350px] rounded-sm border border-[#2D353C]/15 bg-[#FFFDF6] p-6 sm:p-8 shadow-[0_30px_60px_-24px_rgba(30,41,51,0.22)] text-center space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#344E4C]">
              Journey Complete · 11 / 11
            </p>
            <h3 className="font-display-serif text-3xl text-[#1D2B3A]">
              Ready for page one?
            </h3>
            <div className="mx-auto w-10 h-px bg-[#2D353C]/18" />
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#4E5A64]">
              Your owl is back home in the logo. Pick any of the 11 core tracks and start building calmly.
            </p>
            <div className="pt-2">
              <Link
                href="/beginner"
                className="inline-flex items-center gap-2 rounded-full bg-[#2E3A4A] hover:bg-[#1F2937] text-[#FFF8EF] px-5 py-2 text-xs font-semibold transition-colors"
              >
                <span>Open Studio</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        id="bn-hero-owl-slot"
        className={`relative flex flex-col items-center justify-end h-full select-none bn-float transition-opacity duration-200 ${
          heroOwlHidden ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <BrandMark
          variant="icon"
          className="h-[230px] w-[230px] sm:h-[290px] sm:w-[290px] lg:h-[340px] lg:w-[340px] drop-shadow-[0_26px_38px_rgba(30,41,51,0.16)]"
        />
      </div>
    );
  }

  if (slideId === 'chapters') {
    return (
      <div className="relative flex items-center justify-center h-full select-none bn-float">
        <div className="relative w-[290px] sm:w-[350px] rounded-sm border border-[#2D353C]/15 bg-[#FFFDF6] p-6 sm:p-7 shadow-[0_30px_60px_-24px_rgba(30,41,51,0.22)]">
          <div className="absolute -top-6 -right-5 w-14 h-14 rounded-full bg-white border border-[#E3E8EC] p-2.5 shadow-[0_12px_28px_rgba(30,41,51,0.12)]">
            <TechLogo id="java" className="w-full h-full" />
          </div>
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7A848C]">
            Chapter 01 · Overview
          </p>
          <h3 className="mt-2 font-display-serif text-3xl text-[#6B2323]">
            What is Java?
          </h3>
          <div className="my-4 h-px bg-[#2D353C]/12" />
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#4E5A64]">
            Conceived in 1991 with “Write Once, Run Anywhere.” Read the summary, watch the focused clip, and run your first class right beside it.
          </p>
          <div className="mt-5 flex items-center gap-2 text-[11px] font-mono text-[#344E4C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#344E4C]" />
            <span>Notes + Clip + Quick Check</span>
          </div>
        </div>
      </div>
    );
  }

  if (slideId === 'compiler') {
    return (
      <div className="relative flex items-center justify-center h-full select-none bn-float">
        <div className="relative w-[300px] sm:w-[360px] rounded-sm bg-[#232A31] p-5 sm:p-6 text-[#F4F6F8] shadow-[0_30px_60px_-22px_rgba(24,32,40,0.42)]">
          <div className="absolute -top-6 -left-6 w-14 h-14 rounded-full bg-white border border-[#E3E8EC] p-2.5 shadow-[0_12px_28px_rgba(30,41,51,0.16)]">
            <TechLogo id="python" className="w-full h-full" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#8FA0AE] pl-9 pb-3 border-b border-white/10">
            <span>day_one.py</span>
            <span className="text-[#88B8B0]">● Ready</span>
          </div>
          <pre className="mt-4 font-mono text-xs leading-relaxed text-[#EAEFF2]">
{`name = "Builder"
print("Hello, " + name)
print("Zero setup required.")`}
          </pre>
          <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-[#9CC2BC]">
            <div>› Hello, Builder</div>
            <div>› Zero setup required.</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center h-full select-none">
      <div className="w-[300px] sm:w-[370px] grid grid-cols-4 gap-3.5 sm:gap-4 p-4">
        {CORE_SKILLS.map((skill, idx) => (
          <div
            key={skill.id}
            title={skill.name}
            className="bn-chip-bob aspect-square rounded-full bg-[#FFFDF6] border border-[#DFD1B8] p-3 flex items-center justify-center shadow-[0_14px_26px_-14px_rgba(65,30,4,0.22)] transition-transform duration-300 hover:scale-110"
            style={{
              animationDelay: `${idx * 0.24}s`,
            }}
          >
            <TechLogo id={skill.logo} className="w-full h-full" />
          </div>
        ))}
        <div
          className="bn-chip-bob aspect-square rounded-full bg-[#344E4C] text-[#FFFDF6] flex items-center justify-center font-mono text-[11px] shadow-[0_14px_26px_-14px_rgba(52,78,76,0.45)]"
          style={{ animationDelay: '2.6s' }}
        >
          11
        </div>
      </div>
    </div>
  );
}

export function BonsaiHome() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [mounted, setMounted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [owlAway, setOwlAway] = useState(true);
  const [heroOwlHidden, setHeroOwlHidden] = useState(false);
  const dragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const stepSlide = useCallback((delta: 1 | -1) => {
    setDirection(delta === 1 ? 'next' : 'prev');
    setSlideIdx((prev) => (prev + delta + ORBIT_SLIDES.length) % ORBIT_SLIDES.length);
  }, []);

  const selectSlide = useCallback(
    (index: number) => {
      if (index === slideIdx) return;
      setDirection(index > slideIdx ? 'next' : 'prev');
      setSlideIdx(index);
    },
    [slideIdx]
  );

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

  // Subtle auto-orbit every 6.5s (pauses on hover/interaction or reduced motion)
  useEffect(() => {
    if (isPaused) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      if (window.scrollY < 10) stepSlide(1);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, stepSlide]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') stepSlide(1);
      if (e.key === 'ArrowLeft') stepSlide(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepSlide]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  const activeSlide = ORBIT_SLIDES[slideIdx];
  const prevSlide =
    ORBIT_SLIDES[(slideIdx - 1 + ORBIT_SLIDES.length) % ORBIT_SLIDES.length];
  const nextSlide = ORBIT_SLIDES[(slideIdx + 1) % ORBIT_SLIDES.length];

  const rad = (activeSlide.angleDeg * Math.PI) / 180;
  const dotX = 300 + 276 * Math.sin(rad);
  const dotY = 42 + 34 * Math.cos(rad);

  return (
    <AppShell hideHeader hideFooter>
      <ScrollProgressBar />

      <div className="min-h-[100dvh] w-full cb-home-paper-bg text-[#22262B] overflow-x-clip flex flex-col">
        {/* CLEAN TOP BAR WITH FULL CODENAPKIN WORDMARK */}
        <header className="sticky top-0 z-30 bg-[#FFFDF6]/95 backdrop-blur-sm border-b border-[#411E04]/[0.06]">
          <div className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 h-[78px] sm:h-[88px] flex items-center justify-between gap-4">
            <a
              id="cn-hero-brandmark"
              href="/"
              title="CodeNapkin Home"
              className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
            >
              <BrandMark
                owlAway={owlAway}
                className="h-11 sm:h-[58px] lg:h-[68px] w-auto max-w-[65vw] sm:max-w-none"
              />
            </a>

            <div className="flex items-center gap-3 shrink-0">
              <HeaderAuthMenu variant="paper" />
            </div>
          </div>
        </header>

        {/* CLEAN SINGLE-SCREEN HERO CANVAS */}
        <section
          id="tracks"
          aria-label="CodeNapkin Hero Showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={(e) => {
            dragStartXRef.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartXRef.current === null) return;
            const dx = e.clientX - dragStartXRef.current;
            dragStartXRef.current = null;
            if (Math.abs(dx) > 48) {
              stepSlide(dx < 0 ? 1 : -1);
            }
          }}
          className="relative flex-1 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-10 pb-8 flex flex-col justify-between"
        >
          {/* Wide soft warm-stone architectural band behind the right showcase + giant numeral */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-end pr-10 xl:pr-14 pointer-events-none absolute right-0 top-[29%] w-[52%] h-[196px] bg-[#EDE5D5]/80 bn-band-in overflow-hidden"
          >
            <span
              key={activeSlide.num}
              className="bn-num-in font-sans font-light text-[138px] xl:text-[164px] leading-none tracking-[-0.04em] text-[#FFFDF6] select-none translate-y-1"
            >
              {activeSlide.num}
            </span>
          </div>

          {/* Main 12-col split stage */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-6 lg:py-8">
            {/* LEFT: Vertical rotated word + Stacked thin editorial headline + angled explore button */}
            <div className="lg:col-span-5 flex items-start gap-4 sm:gap-7 lg:pl-6 xl:pl-12">
              <div className="shrink-0 pt-1 select-none">
                <span
                  key={activeSlide.verticalWord}
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                    animation: `cb-flow-fade 460ms ${MOTION_EASE.editorial}`,
                  }}
                  className="block font-sans font-extralight text-[52px] sm:text-[66px] xl:text-[78px] leading-[0.88] tracking-[0.04em] text-[#202428]"
                >
                  {activeSlide.verticalWord}
                </span>
              </div>

              <div className="pt-2 space-y-5 max-w-[330px]">
                <div
                  key={activeSlide.id}
                  style={{
                    animation: `cb-flow-fade 420ms ${MOTION_EASE.editorial}`,
                  }}
                  className="space-y-1.5"
                >
                  <h1 className="font-sans font-light text-[38px] sm:text-[46px] xl:text-[52px] leading-[0.98] tracking-[0.03em] text-[#1E2328] uppercase">
                    {activeSlide.kickerTop}
                  </h1>
                  <p className="pl-7 sm:pl-10 font-sans font-normal text-[14px] sm:text-[16px] tracking-[0.12em] text-[#30373D] uppercase">
                    {activeSlide.kickerSub}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className={`h-[1.5px] bg-[#202428] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mounted ? 'w-14 opacity-100' : 'w-0 opacity-0'
                  }`}
                />

                <p
                  key={`copy-${activeSlide.id}`}
                  style={{
                    animation: `cb-flow-fade 480ms ${MOTION_EASE.editorial}`,
                  }}
                  className="text-[12.5px] sm:text-[13px] leading-[1.7] text-[#6E777F]"
                >
                  {activeSlide.summary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href={activeSlide.ctaHref}
                    style={{ clipPath: 'polygon(0 0, 100% 0, 93% 100%, 0 100%)' }}
                    className="group inline-flex items-center gap-3 bg-[#2B3035] hover:bg-[#344E4C] text-white pl-5 pr-6 py-2.5 text-[12px] font-medium tracking-[0.08em] transition-all duration-200 hover:translate-x-0.5 active:scale-[0.98]"
                  >
                    <span>{activeSlide.ctaLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT: Focal centerpiece + Elliptical orbital ring + curved arrows */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[600px] h-[290px] sm:h-[340px] lg:h-[380px] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute inset-x-0 top-1/2 -translate-y-1/2 h-[140px] bg-[#EDE5D5]/80 flex items-center justify-end pr-4 overflow-hidden"
                >
                  <span
                    key={`m-${activeSlide.num}`}
                    className="bn-num-in font-sans font-light text-[96px] leading-none text-[#FFFDF6]"
                  >
                    {activeSlide.num}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="bn-halo-breathe pointer-events-none absolute left-1/2 top-1/2 w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(217, 130, 43, 0.14) 0%, rgba(52, 78, 76, 0.08) 42%, rgba(255, 253, 246, 0) 72%)',
                  }}
                />

                <div
                  key={activeSlide.id}
                  className={`relative z-10 h-full w-full flex items-center justify-center ${
                    direction === 'next' ? 'bn-stage-next' : 'bn-stage-prev'
                  }`}
                >
                  <OrbitCenterpiece
                    slideId={activeSlide.id}
                    heroOwlHidden={heroOwlHidden}
                    journeyDone={!owlAway && heroOwlHidden}
                  />
                </div>
              </div>

              {/* Elliptical SVG orbital track with sliding teardrop marker */}
              <div className="relative w-full max-w-[560px] -mt-9 sm:-mt-11 z-0 pointer-events-none">
                <svg
                  viewBox="0 0 600 90"
                  className="w-full h-auto overflow-visible"
                  aria-hidden="true"
                >
                  <ellipse
                    cx="300"
                    cy="42"
                    rx="276"
                    ry="34"
                    fill="none"
                    stroke="#2E3A4A"
                    strokeOpacity="0.2"
                    strokeWidth="1.6"
                    className="bn-orbit-dash"
                  />
                  <ellipse
                    cx="300"
                    cy="42"
                    rx="276"
                    ry="34"
                    fill="none"
                    stroke="#1E242B"
                    strokeWidth="1.8"
                  />
                  <g
                    style={{
                      transform: `translate(${dotX}px, ${dotY}px)`,
                      transition: `transform 580ms ${MOTION_EASE.editorial}`,
                    }}
                  >
                    <circle
                      r="9"
                      fill="none"
                      stroke="#344E4C"
                      strokeWidth="1.5"
                      className="bn-pulse-ring"
                    />
                    <path
                      d="M0 -11 C6 -2, 8 4, 0 11 C-8 4, -6 -2, 0 -11 Z"
                      fill="#FFFDF6"
                      stroke="#1E242B"
                      strokeWidth="2"
                    />
                  </g>
                </svg>
              </div>

              {/* Orbital label switcher + curved left/right arrows */}
              <div className="mt-2 flex flex-col items-center gap-2.5">
                <div className="flex items-center justify-center gap-5 sm:gap-8 text-[12px] tracking-[0.02em]">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    className="hidden sm:inline-block text-[#B8C0C7] hover:text-[#4F5961] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {prevSlide.label}
                  </button>
                  <span className="font-medium text-[#1E2328] whitespace-nowrap">
                    {activeSlide.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    className="hidden sm:inline-block text-[#B8C0C7] hover:text-[#4F5961] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {nextSlide.label}
                  </button>
                </div>

                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    aria-label="Previous showcase item"
                    onClick={() => stepSlide(-1)}
                    className="p-1.5 text-[#454D54] hover:text-[#1D2429] hover:-translate-x-0.5 transition-all cursor-pointer"
                  >
                    <CornerDownLeft className="w-4 h-4 stroke-[1.6]" />
                  </button>

                  <div className="flex items-center gap-2" role="tablist" aria-label="Showcase slides">
                    {ORBIT_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIdx}
                        aria-label={`Show ${s.label}`}
                        onClick={() => selectSlide(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === slideIdx
                            ? 'w-6 bg-[#344E4C]'
                            : 'w-1.5 bg-[#CFD6DC] hover:bg-[#8E98A1]'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label="Next showcase item"
                    onClick={() => stepSlide(1)}
                    className="p-1.5 text-[#454D54] hover:text-[#1D2429] hover:translate-x-0.5 transition-all cursor-pointer"
                  >
                    <CornerDownRight className="w-4 h-4 stroke-[1.6]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle bottom-right share button */}
          <div className="relative z-10 flex items-center justify-end pt-2">
            <div className="relative flex items-center gap-3">
              {copied && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#344E4C] px-3 py-1 text-[10px] font-mono text-white">
                  <Check className="w-3 h-3" />
                  <span>Link copied</span>
                </span>
              )}
              <button
                type="button"
                onClick={handleShare}
                aria-label="Copy CodeNapkin link"
                className="w-9 h-9 rounded-full hover:bg-[#EDE5D5] text-[#22262B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>
          </div>
        </section>

        {/* Single continuous scroll-driven owl: Hero -> S-curve -> Logo "O" slot */}
        <OwlScrollPath
          isHeroOwlSlide={activeSlide.id === 'studio'}
          onOwlAwayChange={setOwlAway}
          onHeroOwlHiddenChange={setHeroOwlHidden}
        />

        {/* Editorial Swiss-grid studio flow: 01 Chapters .. 05 Compiler */}
        <StudioPillarsSection />

        {/* 3-column Swiss-grid rewards overview: 01 Progression / 02 Habits & Seals / 03 Skins & Proof */}
        <RewardsSection />

        {/* Calm Swiss-editorial footer with full CodeNapkin logo & Built by Kollabrix */}
        <SiteFooter />
      </div>
    </AppShell>
  );
}
