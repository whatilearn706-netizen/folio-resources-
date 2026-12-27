'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronRight,
  Code2,
  CornerDownLeft,
  CornerDownRight,
  FileText,
  PlayCircle,
  Share2,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { OwlStoryTour } from '@/components/OwlStoryTour';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo, type TechLogoId } from '@/components/TechLogos';
import { MOTION_EASE } from '@/lib/motion';

type SkillFilter = 'all' | 'languages' | 'web' | 'databases' | 'data';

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
  angleDeg: number; // Droplet position along the front half of the ellipse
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
    ctaLabel: 'view index',
    ctaHref: '#categories',
    angleDeg: 10,
  },
];

const PAIN_POINTS = [
  { num: '01', text: 'Buried in 400 random YouTube playlists with zero order.' },
  { num: '02', text: 'Ten open browser tabs, forgetting where you left off.' },
  { num: '03', text: 'Compilers that break on day one before your first print.' },
  { num: '04', text: 'Overwhelmed and exhausted, quietly quitting by week two.' },
];

const STUDY_FLOW = [
  {
    id: 'chapters',
    step: '01',
    label: 'Chapters',
    icon: BookOpen,
    title: 'Small, digestible chapters',
    body: 'Ordered lessons written in plain English so every concept builds naturally on the one before it.',
    href: '/beginner?lang=java&section=chapters',
  },
  {
    id: 'videos',
    step: '02',
    label: 'Videos',
    icon: PlayCircle,
    title: 'Curated chapter walkthroughs',
    body: 'One focused video clip tied directly to each chapter — no algorithmic detours or playlist bloat.',
    href: '/beginner?lang=java&section=videos',
  },
  {
    id: 'notes',
    step: '03',
    label: 'Notes',
    icon: FileText,
    title: 'Crisp, scannable summaries',
    body: 'Clean syntax tables, key watch-outs, and copyable examples instead of bloated 50-page PDFs.',
    href: '/beginner?lang=java&section=notes',
  },
  {
    id: 'practice',
    step: '04',
    label: 'Practice',
    icon: Code2,
    title: 'Hands-on exercises & checks',
    body: 'Short drills with inline hints and output checks right beside your notes to lock the skill in.',
    href: '/beginner?lang=java&section=practice',
  },
  {
    id: 'compiler',
    step: '05',
    label: 'Compiler',
    icon: Terminal,
    title: 'In-browser code runner',
    body: 'Write, execute, and save snippets directly in the studio with zero local compiler setup.',
    href: '/beginner?lang=java&section=compiler',
  },
  {
    id: 'planner',
    step: '06',
    label: 'Dashboard / Planner',
    icon: CalendarCheck,
    title: 'Streaks, mastery & next steps',
    body: 'Track completed chapters, watched clips, solved labs, and your daily study goals across sessions.',
    href: '/beginner?lang=java&section=planner',
  },
];

const FILTERS: Array<{ id: SkillFilter; label: string }> = [
  { id: 'all', label: 'All 11' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data' },
];

const CORE_SKILLS: Array<{
  num: string;
  id: string;
  logo: TechLogoId;
  name: string;
  focus: string;
  tag: string;
  group: Exclude<SkillFilter, 'all'>;
}> = [
  { num: '01', id: 'java', logo: 'java', name: 'Java', focus: 'Strong typing, OOP design, collections & JVM foundations', tag: 'Language', group: 'languages' },
  { num: '02', id: 'python', logo: 'python', name: 'Python', focus: 'Readable syntax, logic, automation & AI basics', tag: 'Language', group: 'languages' },
  { num: '03', id: 'html', logo: 'html', name: 'HTML', focus: 'Semantic markup & accessible document structure', tag: 'Web & UI', group: 'web' },
  { num: '04', id: 'css', logo: 'css', name: 'CSS', focus: 'Box model, flexbox, grid & refined responsive styling', tag: 'Web & UI', group: 'web' },
  { num: '05', id: 'javascript', logo: 'javascript', name: 'JavaScript', focus: 'Functions, DOM events, async flows & interactive apps', tag: 'Language', group: 'languages' },
  { num: '06', id: 'sql', logo: 'sql', name: 'SQL', focus: 'Filtering, grouping, joins & analytical CTE queries', tag: 'Database', group: 'databases' },
  { num: '07', id: 'mysql', logo: 'mysql', name: 'MySQL', focus: 'Normalized schemas, foreign keys & B-Tree indexes', tag: 'Database', group: 'databases' },
  { num: '08', id: 'excel', logo: 'excel', name: 'Excel', focus: 'XLOOKUP, SUMIFS, Pivot Tables & KPI reporting', tag: 'Data', group: 'data' },
  { num: '09', id: 'react', logo: 'react', name: 'React', focus: 'Reusable components, hooks, props & state flow', tag: 'Web & UI', group: 'web' },
  { num: '10', id: 'cpp', logo: 'cpp', name: 'C++', focus: 'Speed, STL containers & algorithmic problem solving', tag: 'Language', group: 'languages' },
  { num: '11', id: 'c', logo: 'c', name: 'C', focus: 'Pointers, memory addresses & systems fundamentals', tag: 'Language', group: 'languages' },
];

function OrbitCenterpiece({ slideId }: { slideId: string }) {
  if (slideId === 'studio') {
    return (
      <div className="relative flex flex-col items-center justify-end h-full select-none bn-float">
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
          <div className="absolute -top-5 -left-5 w-14 h-14 rounded-full bg-white border border-[#E3E8EC] p-2.5 shadow-[0_12px_28px_rgba(30,41,51,0.16)]">
            <TechLogo id="python" className="w-full h-full" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#8FA0AE] pb-3 border-b border-white/10">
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
    <div className="relative flex items-center justify-center h-full select-none bn-float">
      <div className="w-[300px] sm:w-[370px] grid grid-cols-4 gap-3.5 sm:gap-4 p-4">
        {CORE_SKILLS.map((skill, idx) => (
          <div
            key={skill.id}
            title={skill.name}
            className="aspect-square rounded-full bg-white border border-[#E3E8EC] p-3 flex items-center justify-center shadow-[0_14px_26px_-14px_rgba(30,41,51,0.2)] transition-transform duration-300 hover:scale-110"
            style={{
              transform: `translateY(${idx % 2 === 0 ? -4 : 6}px)`,
            }}
          >
            <TechLogo id={skill.logo} className="w-full h-full" />
          </div>
        ))}
        <div className="aspect-square rounded-full bg-[#344E4C] text-white flex items-center justify-center font-mono text-[11px] shadow-[0_14px_26px_-14px_rgba(52,78,76,0.45)]">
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
  const [activeFlowIdx, setActiveFlowIdx] = useState(0);
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('all');
  const [scrollY, setScrollY] = useState(0);
  const dragStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Gentle scroll parallax for the vertical word and pine-slate scroll accent
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setScrollY(Math.min(600, window.scrollY));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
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

  // Subtle auto-orbit every 6.5s (pauses on hover/interaction or reduced motion)
  useEffect(() => {
    if (isPaused) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => stepSlide(1), 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, stepSlide]);

  // Keyboard navigation for orbital stage
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && window.scrollY < 300) stepSlide(1);
      if (e.key === 'ArrowLeft' && window.scrollY < 300) stepSlide(-1);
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
  const activeFlow = STUDY_FLOW[activeFlowIdx];

  const visibleSkills =
    skillFilter === 'all'
      ? CORE_SKILLS
      : CORE_SKILLS.filter((s) => s.group === skillFilter);

  // Teardrop indicator position along front half of SVG ellipse (viewBox 0 0 600 90)
  const rad = (activeSlide.angleDeg * Math.PI) / 180;
  const dotX = 300 + 276 * Math.sin(rad);
  const dotY = 42 + 34 * Math.cos(rad);

  return (
    <AppShell hideHeader hideFooter>
      <ScrollProgressBar />
      <OwlStoryTour />

      <div className="min-h-[100dvh] w-full bg-white text-[#22262B] overflow-x-clip">
        {/* GALLERY TOP BAR WITH HANGING RIBBON BOOKMARK */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm">
          <div className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-[78px] flex items-center justify-between gap-6">
            <div className="flex items-start gap-10 lg:gap-16 min-w-0">
              {/* Hanging vertical dark bookmark ribbon holding the owl mark */}
              <a
                id="cn-hero-brandmark"
                href="/"
                title="CodeNapkin Home"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 82%, 0 100%)' }}
                className="bn-ribbon-drop relative -mt-0.5 w-[56px] sm:w-[62px] h-[88px] sm:h-[98px] bg-[#252A30] hover:bg-[#344E4C] transition-colors flex flex-col items-center justify-start pt-4 shrink-0 shadow-[0_12px_26px_-10px_rgba(37,42,48,0.45)]"
              >
                <span className="w-10 h-10 rounded-full bg-white/95 p-1 flex items-center justify-center shadow-sm">
                  <BrandMark variant="icon" className="w-full h-full" />
                </span>
              </a>

              <nav
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-8 lg:gap-11 pt-7 text-[12.5px] font-normal tracking-[0.06em] text-[#5B636A]"
              >
                <Link
                  href="/beginner"
                  className="hover:text-[#1D2429] transition-colors whitespace-nowrap"
                >
                  Studio
                </Link>
                <a
                  href="#story"
                  className="hover:text-[#1D2429] transition-colors whitespace-nowrap"
                >
                  Story
                </a>
                <a
                  href="#flow"
                  className="hover:text-[#1D2429] transition-colors whitespace-nowrap"
                >
                  Study Flow
                </a>
                <a
                  href="#categories"
                  className="hover:text-[#1D2429] transition-colors whitespace-nowrap"
                >
                  11 Skills
                </a>
              </nav>
            </div>

            <div className="flex items-center gap-3 pt-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('codenapkin-start-owl-tour'))
                }
                className="hidden sm:inline-flex items-center gap-1.5 text-[12px] tracking-[0.04em] text-[#5B636A] hover:text-[#344E4C] transition-colors cursor-pointer whitespace-nowrap px-2 py-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#344E4C]" />
                <span>Owl Tour</span>
              </button>
              <HeaderAuthMenu variant="paper" />
            </div>
          </div>
        </header>

        {/* GALLERY HERO — INSPIRED BY MINIMALIST BONSAI COMPOSITION */}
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
          className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-10 pb-14 lg:pb-0 lg:min-h-[calc(100svh-78px)] flex flex-col justify-between"
        >
          {/* Wide soft slate architectural band behind the right showcase + giant numeral */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-end pr-10 xl:pr-14 pointer-events-none absolute right-0 top-[29%] w-[52%] h-[196px] bg-[#E3E8EC] bn-band-in overflow-hidden"
          >
            <span
              key={activeSlide.num}
              className="bn-num-in font-sans font-light text-[138px] xl:text-[164px] leading-none tracking-[-0.04em] text-white/95 select-none translate-y-1"
            >
              {activeSlide.num}
            </span>
          </div>

          {/* Main 12-col split stage */}
          <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center py-6 lg:py-8">
            {/* LEFT: Vertical rotated word + Stacked thin editorial headline + angled explore button */}
            <div className="lg:col-span-5 flex items-start gap-4 sm:gap-7 lg:pl-6 xl:pl-12">
              {/* Vertical thin rotated display word */}
              <div
                style={{
                  transform: `translate3d(0, ${-scrollY * 0.08}px, 0)`,
                }}
                className="shrink-0 pt-1 select-none"
              >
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

              {/* Headline + hairline rule + concise copy + angled button */}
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

                {/* Crisp thin ink divider rule */}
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

                <div className="pt-2 flex items-center gap-4">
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
                {/* Mobile slate band */}
                <div
                  aria-hidden="true"
                  className="lg:hidden absolute inset-x-0 top-1/2 -translate-y-1/2 h-[140px] bg-[#E3E8EC] flex items-center justify-end pr-4 overflow-hidden"
                >
                  <span
                    key={`m-${activeSlide.num}`}
                    className="bn-num-in font-sans font-light text-[96px] leading-none text-white/90"
                  >
                    {activeSlide.num}
                  </span>
                </div>

                {/* Animated centerpiece */}
                <div
                  key={activeSlide.id}
                  className={`relative z-10 h-full w-full flex items-center justify-center ${
                    direction === 'next' ? 'bn-stage-next' : 'bn-stage-prev'
                  }`}
                >
                  <OrbitCenterpiece slideId={activeSlide.id} />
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
                    stroke="#1E242B"
                    strokeWidth="2.1"
                  />
                  {/* Sliding teardrop orbit handle */}
                  <g
                    style={{
                      transform: `translate(${dotX}px, ${dotY}px)`,
                      transition: `transform 580ms ${MOTION_EASE.editorial}`,
                    }}
                  >
                    <path
                      d="M0 -11 C6 -2, 8 4, 0 11 C-8 4, -6 -2, 0 -11 Z"
                      fill="#FFFFFF"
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

          {/* Bottom bar: Geometric pine-slate architectural scroll accent + subtle share */}
          <div className="relative z-10 mt-10 lg:mt-4 pb-6 flex items-end justify-between">
            <a
              href="#story"
              aria-label="Scroll to CodeNapkin story"
              style={{
                transform: `translate3d(0, ${scrollY * 0.05}px, 0)`,
              }}
              className="group relative w-[200px] sm:w-[230px] h-[94px] flex items-end pl-6 pb-2 select-none"
            >
              {/* Wireframe corner rectangle behind */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-1 w-[82px] h-[46px] border border-[#22262B]/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
              {/* Deep pine-slate block with vertical "scroll" text */}
              <span className="relative z-10 w-[132px] h-[54px] bg-[#344E4C] group-hover:bg-[#273D3B] transition-colors flex items-center justify-end pr-3 shadow-[0_14px_28px_-14px_rgba(52,78,76,0.5)]">
                <span
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                  }}
                  className="text-[10px] font-mono tracking-[0.2em] text-white/90"
                >
                  scroll
                </span>
              </span>
              {/* Thin hairline L-bracket wrapping over top-left */}
              <span
                aria-hidden="true"
                className="pointer-events-none z-20 absolute left-0 bottom-4 w-[144px] h-[72px] border-l border-b border-[#1E2328]"
              />
            </a>

            <div className="relative flex items-center gap-3 pb-2">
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
                className="w-9 h-9 rounded-full hover:bg-[#E3E8EC] text-[#22262B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 stroke-[1.8]" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: THE STORY (#story) — MINIMALIST EDITORIAL SPREAD */}
        <section
          id="story"
          className="relative w-full border-t border-[#E6EAED] bg-[#FAFBFC]"
        >
          <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#344E4C]">
                  01 · Why CodeNapkin
                </p>
                <h2 className="font-sans font-light text-3xl sm:text-5xl tracking-[-0.02em] leading-[1.08] text-[#1E2328]">
                  Starting from zero shouldn’t break you in week two.
                </h2>
                <div className="divide-y divide-[#DCE2E7] border-y border-[#DCE2E7]">
                  {PAIN_POINTS.map((p) => (
                    <div key={p.num} className="py-3.5 flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-[#8E98A1]">
                        {p.num}
                      </span>
                      <p className="text-sm text-[#4D565E] leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-8">
                <div className="relative bg-white border border-[#DCE2E7] p-8 sm:p-11 shadow-[0_24px_56px_-30px_rgba(30,41,51,0.18)]">
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 -left-3 w-10 h-10 border-l-2 border-t-2 border-[#344E4C]"
                  />
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7A848C] mb-4">
                    Why the name “CodeNapkin”?
                  </p>
                  <blockquote className="font-display-serif italic text-xl sm:text-2xl leading-[1.45] text-[#1E2328]">
                    “Because the best ideas in engineering aren’t born in bloated textbooks — they start sketched cleanly on a napkin: simple, visual, clear, and easy to revisit when you actually need them.”
                  </blockquote>
                  <div className="mt-6 pt-4 border-t border-[#E6EAED] flex items-center justify-between text-[11px] font-mono text-[#7A848C]">
                    <span>Built by Kollabrix</span>
                    <span>Beginner → Intermediate → Mastery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: 6-STEP UNIFIED STUDY FLOW (#flow) */}
        <section
          id="flow"
          className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#344E4C]">
                  02 · Unified Study Flow
                </p>
                <h2 className="font-sans font-light text-3xl sm:text-5xl tracking-[-0.02em] text-[#1E2328]">
                  One calm flow per topic.
                </h2>
              </div>
              <p className="text-sm text-[#6E777F] max-w-sm">
                Chapters, videos, notes, practice, compiler, and planner — unified in one distraction-free desk.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-[#DCE2E7] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE2E7]">
            {STUDY_FLOW.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeFlowIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveFlowIdx(idx)}
                  className={`relative p-5 text-left transition-colors duration-200 cursor-pointer flex flex-col gap-3 ${
                    active ? 'bg-[#E3E8EC]/65 text-[#1E2328]' : 'bg-white hover:bg-[#F7F9FA] text-[#5B636A]'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#344E4C]"
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#8E98A1]">
                      {item.step}
                    </span>
                    <Icon className={`w-4 h-4 ${active ? 'text-[#344E4C]' : 'text-[#8E98A1]'}`} />
                  </div>
                  <span className="text-sm font-medium leading-tight">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            key={activeFlow.id}
            style={{ animation: `cb-flow-fade 320ms ${MOTION_EASE.editorial}` }}
            className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-[#FAFBFC] border border-[#E3E8EC] p-7 sm:p-9"
          >
            <div className="space-y-2 max-w-xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#344E4C]">
                Step {activeFlow.step} · {activeFlow.label}
              </p>
              <h3 className="font-display-serif text-2xl sm:text-3xl text-[#1E2328]">
                {activeFlow.title}
              </h3>
              <p className="text-sm text-[#5B636A] leading-relaxed">
                {activeFlow.body}
              </p>
            </div>

            <Link
              href={activeFlow.href}
              style={{ clipPath: 'polygon(0 0, 100% 0, 93% 100%, 0 100%)' }}
              className="shrink-0 inline-flex items-center gap-2 bg-[#2B3035] hover:bg-[#344E4C] text-white pl-5 pr-6 py-2.5 text-xs font-medium tracking-[0.06em] transition-colors"
            >
              <span>open {activeFlow.label.toLowerCase()}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 4: 11 CORE SKILLS GALLERY INDEX (#categories) */}
        <section
          id="categories"
          className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 border-t border-[#E6EAED]"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#344E4C]">
                  03 · 11 Core Tracks
                </p>
                <h2 className="font-sans font-light text-3xl sm:text-5xl tracking-[-0.02em] text-[#1E2328]">
                  Every essential skill, in order.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter core skills"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTERS.map((f) => {
                  const selected = skillFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSkillFilter(f.id)}
                      className={`px-3.5 py-1.5 text-xs tracking-[0.04em] transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#344E4C] text-white'
                          : 'border border-[#DCE2E7] text-[#5B636A] hover:border-[#344E4C] hover:text-[#1E2328]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="border-y border-[#DCE2E7] divide-y divide-[#E6EAED]">
            {visibleSkills.map((skill) => (
              <Link
                key={skill.id}
                href={`/beginner?lang=${skill.id}`}
                className="group py-4 px-2 sm:px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#E3E8EC]/40 transition-colors"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <span className="w-6 shrink-0 font-mono text-[11px] text-[#8E98A1]">
                    {skill.num}
                  </span>
                  <div className="w-8 h-8 shrink-0 flex items-center justify-center">
                    <TechLogo id={skill.logo} className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-medium text-[#1E2328] group-hover:text-[#344E4C] transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E777F] truncate">
                      {skill.focus}
                    </p>
                  </div>
                </div>

                <div className="pl-10 sm:pl-0 flex items-center justify-between sm:justify-end gap-6 shrink-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E98A1]">
                    {skill.tag}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#8E98A1] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#344E4C]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* MINIMAL GALLERY FOOTER */}
        <footer className="border-t border-[#E6EAED] bg-[#FAFBFC]">
          <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col items-center sm:items-start gap-1">
              <BrandMark className="h-10 w-auto" />
              <span className="text-[10px] font-mono tracking-[0.18em] text-[#7A848C]">
                Built by Kollabrix
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-7 text-xs tracking-[0.05em] text-[#5B636A]">
              <Link href="/beginner" className="hover:text-[#1E2328] transition-colors">
                Beginner Studio
              </Link>
              <a href="#story" className="hover:text-[#1E2328] transition-colors">
                Story
              </a>
              <a href="#categories" className="hover:text-[#1E2328] transition-colors">
                11 Skills
              </a>
              <a
                href="https://kollabrix.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1E2328] transition-colors"
              >
                <span>Kollabrix</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </AppShell>
  );
}
