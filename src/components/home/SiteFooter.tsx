'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ChevronUp,
  Code2,
  FileText,
  Folder,
  LogIn,
  PenTool,
  Play,
  Terminal,
} from 'lucide-react';

const DOCK_TOOLS = [
  { label: 'Chapters', href: '/beginner?lang=java&section=chapters', Icon: BookOpen },
  { label: 'Videos', href: '/beginner?lang=java&section=videos', Icon: Play },
  { label: 'Notes', href: '/beginner?lang=java&section=notes', Icon: FileText },
  { label: 'Practice', href: '/beginner?lang=java&section=practice', Icon: PenTool },
  { label: 'Compiler', href: '/beginner?lang=java&section=compiler', Icon: Terminal },
];

export function SiteFooter() {
  const [spinning, setSpinning] = useState(true);

  const handleBackToTop = () => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      aria-label="CodeNapkin Footer"
      className="relative w-full min-h-[540px] sm:min-h-[590px] bg-[#FDFCF9] border-t border-[#1D2B3A]/10 text-[#1D2B3A] overflow-hidden flex flex-col justify-between"
    >
      {/* LEFT DESK COLLAGE: Angled open notebook, clipping, pen & laptop */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none absolute left-0 top-0 bottom-0 w-[340px]"
      >
        {/* Warm newsprint clipping tucked behind the open notebook */}
        <div className="absolute left-[118px] top-[98px] w-[118px] bg-[#E8DEC8] px-3 py-2 -rotate-[12deg] shadow-[0_6px_14px_rgba(65,30,4,0.12)] border border-[#C9BEA6]">
          <p className="font-mono text-[7px] uppercase tracking-[0.06em] text-[#5C5346] leading-tight">
            from zero to shipped
          </p>
          <p className="font-display-serif text-[16px] font-bold leading-none text-[#1D2B3A] my-0.5">
            Sketch
          </p>
          <p className="font-mono text-[7px] text-[#5C5346] leading-tight">
            chapters · notes · code
          </p>
        </div>

        {/* Tilted open sketchbook spread peeking from the bottom-left corner */}
        <div className="absolute -left-[96px] bottom-[-86px] w-[390px] h-[390px] -rotate-[28deg] bg-[#F1EEE8] border border-[#DBD6CC] shadow-[0_24px_48px_rgba(46,36,26,0.16)] flex overflow-hidden">
          <div className="w-1/2 h-full border-r border-[#CBC5B9] bg-gradient-to-l from-[#E2DDD4] to-[#F4F1EC]" />
          <div className="w-1/2 h-full bg-gradient-to-r from-[#E8E4DC] to-[#FAF8F4] relative">
            {/* Minimal slim pen resting along the page */}
            <div className="absolute right-8 top-6 w-[6px] h-[155px] rounded-full bg-gradient-to-b from-[#2E3A4A] via-[#C8CFD6] to-[#E5E8EC] shadow-[2px_4px_10px_rgba(29,43,58,0.18)] rotate-[24deg]" />
            {/* Tiny warm vermilion-tipped bookmark card */}
            <div className="absolute left-8 top-[120px] w-[42px] h-[68px] rounded-[6px] bg-white border border-[#DCD7CE] shadow-[0_6px_14px_rgba(46,36,26,0.14)] -rotate-[12deg] flex flex-col items-center justify-center gap-1">
              <span className="w-5 h-5 rounded-full bg-[#FF4D00]/90" />
              <span className="font-mono text-[6px] uppercase text-[#5C5346]">Note</span>
            </div>
          </div>
        </div>

        {/* Minimalist aluminum laptop sitting playfully beside the desk collage */}
        <div className="absolute left-[18px] top-[36px] -rotate-[8deg] drop-shadow-[0_14px_22px_rgba(29,43,58,0.18)]">
          <div className="w-[104px] flex flex-col items-center">
            {/* Screen lid */}
            <div className="w-[88px] h-[58px] rounded-t-[7px] bg-gradient-to-b from-[#2A3340] to-[#171E27] p-[4px] border border-[#1D2B3A]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex flex-col">
              {/* Tiny webcam dot */}
              <div className="w-full flex justify-center pb-[2px]">
                <span className="w-[2.5px] h-[2.5px] rounded-full bg-[#4A5565]" />
              </div>
              {/* Code editor display */}
              <div className="flex-1 rounded-[3px] bg-[#10161D] px-2 py-1.5 flex flex-col gap-[3.5px] overflow-hidden">
                <div className="flex items-center gap-[2.5px] mb-[1px]">
                  <span className="w-[3px] h-[3px] rounded-full bg-[#E06C5A]" />
                  <span className="w-[3px] h-[3px] rounded-full bg-[#E5B85C]" />
                  <span className="w-[3px] h-[3px] rounded-full bg-[#68B89A]" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-4 rounded-full bg-[#C99A4E]" />
                  <span className="h-[2.5px] w-7 rounded-full bg-[#E9ECEF]/75" />
                </div>
                <div className="flex items-center gap-1 pl-2">
                  <span className="h-[2.5px] w-6 rounded-full bg-[#88B8B0]" />
                  <span className="h-[2.5px] w-5 rounded-full bg-[#E9ECEF]/55" />
                </div>
                <div className="flex items-center gap-1 pl-2">
                  <span className="h-[2.5px] w-8 rounded-full bg-[#E9ECEF]/45" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-[2.5px] w-3 rounded-full bg-[#C99A4E]/80" />
                  <span className="h-[2.5px] w-9 rounded-full bg-[#88B8B0]/70" />
                </div>
              </div>
            </div>
            {/* Brushed aluminum base deck */}
            <div className="relative w-[104px] h-[7px] rounded-b-[5px] rounded-t-[1.5px] bg-gradient-to-b from-[#E5E8EC] via-[#CBD1D8] to-[#A6B0BA] border border-[#8E98A4]/50 shadow-[0_2px_4px_rgba(29,43,58,0.16)] flex justify-center">
              <span className="w-5 h-[2.5px] rounded-b-[2px] bg-[#95A0AC]/80" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT DESK COLLAGE: Vinyl player card, blue macOS folder, AirDrop invite card & vertical tool strip */}
      <div className="hidden lg:flex flex-col items-end justify-center gap-4 absolute right-6 top-8 bottom-8 w-[310px] z-10">
        {/* Mini Vinyl Card */}
        <button
          type="button"
          onClick={() => setSpinning((s) => !s)}
          title="Click to pause / spin"
          className="mr-10 w-[166px] bg-white border border-[#1D2B3A]/10 p-3 shadow-[0_14px_30px_-14px_rgba(29,43,58,0.18)] flex flex-col items-center gap-2 cursor-pointer"
        >
          <div
            className={`relative w-[108px] h-[108px] rounded-full bg-[radial-gradient(circle,#11100E_0%,#2A2825_22%,#11100E_34%,#262422_52%,#11100E_72%,#22201E_100%)] flex items-center justify-center shadow-inner ${
              spinning ? 'animate-[spin_10s_linear_infinite]' : ''
            }`}
          >
            <span className="w-[38px] h-[38px] rounded-full bg-[#C8372D] flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-white" />
            </span>
          </div>
          <div className="text-center leading-tight">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#7A848C]">
              {spinning ? 'Playing · 11 Tracks' : 'Paused'}
            </p>
            <p className="font-display-serif italic text-[12px] text-[#1D2B3A] mt-0.5">
              Calm Coding Lo-fi
            </p>
          </div>
        </button>

        {/* Sky-blue macOS Folder + Orange AirDrop Invite Card */}
        <div className="relative mr-14 flex flex-col items-start gap-3">
          <Link
            href="/beginner"
            className="group inline-flex items-center gap-2 -rotate-[8deg] hover:rotate-0 transition-transform"
          >
            <div className="flex flex-col items-center">
              <div className="w-[74px] h-[54px] rounded-[8px] bg-gradient-to-b from-[#69C0FF] to-[#3B97E8] shadow-[0_12px_22px_-8px_rgba(59,151,232,0.45)] flex items-center justify-center border border-[#2C82CE]/30">
                <Folder className="w-6 h-6 text-white/90" />
              </div>
              <span className="mt-1 font-mono text-[8.5px] text-[#5C5346]">11_tracks_final</span>
            </div>
          </Link>

          <div className="w-[152px] rounded-[12px] bg-white border border-[#1D2B3A]/10 shadow-[0_16px_32px_-14px_rgba(29,43,58,0.2)] overflow-hidden rotate-[7deg]">
            <p className="px-2.5 py-1.5 text-center font-sans text-[8px] text-[#4E5A64] leading-tight">
              <strong className="text-[#1D2B3A]">CodeNapkin</strong> would like to open Studio
            </p>
            <div className="h-[74px] bg-gradient-to-br from-[#FF8C42] via-[#FF5E1A] to-[#D92D20]" />
            <div className="grid grid-cols-2 border-t border-[#1D2B3A]/10 font-sans text-[8.5px] font-semibold">
              <button
                type="button"
                onClick={handleBackToTop}
                className="py-1.5 text-[#6E777F] hover:bg-[#F6F1E6] border-r border-[#1D2B3A]/10 cursor-pointer"
              >
                Top
              </button>
              <Link
                href="/beginner"
                className="py-1.5 text-center text-[#1D2B3A] hover:bg-[#F6F1E6]"
              >
                Open
              </Link>
            </div>
          </div>
        </div>

        {/* Tiny vertical monochrome toolbar strip on far right */}
        <nav
          aria-label="Footer studio tools"
          className="absolute right-0 bottom-2 grid grid-cols-1 border border-[#1D2B3A]/40 bg-white divide-y divide-[#1D2B3A]/20 shadow-sm"
        >
          {DOCK_TOOLS.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              title={label}
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center text-[#1D2B3A] hover:bg-[#1D2B3A] hover:text-white transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </Link>
          ))}
        </nav>
      </div>

      {/* CENTER SIGNATURE STACK (faithful to Jackie Hu reference) */}
      <div className="relative z-10 flex-1 w-full max-w-[540px] mx-auto px-6 pt-20 sm:pt-24 pb-10 flex flex-col items-center justify-center text-center space-y-5">
        <div className="flex flex-col items-center gap-1.5">
          <Link
            href="/"
            title="CodeNapkin Home"
            className="inline-block hover:opacity-85 transition-opacity"
          >
            <span
              style={{ fontFamily: 'var(--font-hand), cursive' }}
              className="text-[58px] sm:text-[68px] font-bold leading-none tracking-[-0.01em] text-[#1D2B3A]"
            >
              CodeNapkin
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-5 h-px bg-[#1D2B3A]/20" />
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#6E777F] whitespace-nowrap">
              Built by <span className="font-semibold text-[#1D2B3A]">Kollabrix</span>
            </span>
            <span aria-hidden="true" className="w-5 h-px bg-[#1D2B3A]/20" />
          </div>
        </div>

        <p className="font-mono text-[12px] font-semibold tracking-[0.04em] text-[#1D2B3A]">
          Software Engineering Academy
        </p>

        <p className="font-mono text-[12.5px] leading-[1.7] text-[#4E5A64] max-w-[430px]">
          a calm digital notebook for learning code from scratch — chapters, notes, practice, and live code under one roof.
        </p>

        {/* 3 tiny tactile rounded-square icon buttons */}
        <div className="pt-6 flex items-center justify-center gap-3">
          <Link
            href="/beginner"
            title="Beginner Studio"
            aria-label="Open Beginner Studio"
            className="w-10 h-10 rounded-[10px] bg-[#EFECE6] hover:bg-[#1D2B3A] border border-[#1D2B3A]/14 text-[#1D2B3A] hover:text-white flex items-center justify-center transition-colors"
          >
            <BookOpen className="w-4 h-4" />
          </Link>
          <Link
            href="/beginner?lang=java&section=compiler"
            title="Live Compiler"
            aria-label="Open Live Compiler"
            className="w-10 h-10 rounded-[10px] bg-[#EFECE6] hover:bg-[#1D2B3A] border border-[#1D2B3A]/14 text-[#1D2B3A] hover:text-white flex items-center justify-center transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            title="Login"
            aria-label="Login"
            className="w-10 h-10 rounded-[10px] bg-[#EFECE6] hover:bg-[#1D2B3A] border border-[#1D2B3A]/14 text-[#1D2B3A] hover:text-white flex items-center justify-center transition-colors"
          >
            <LogIn className="w-4 h-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Back to top"
          className="pt-4 text-[#6E777F] hover:text-[#1D2B3A] transition-colors cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      {/* Subtle bottom baseline strip */}
      <div className="relative z-10 w-full px-6 sm:px-12 pb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A848C]">
        <span>© 2026 CodeNapkin · Built by Kollabrix</span>
        <Link href="/privacy" className="hover:text-[#1D2B3A] transition-colors">
          Privacy
        </Link>
        <Link href="/terms" className="hover:text-[#1D2B3A] transition-colors">
          Terms
        </Link>
      </div>
    </footer>
  );
}
