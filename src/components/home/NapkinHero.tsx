'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Code2 } from 'lucide-react';

interface NapkinHeroProps {
  heroOwlHidden: boolean;
  journeyDone: boolean;
}

/**
 * EdgeDrop-inspired warm sunlit top-down desk hero for CodeNapkin:
 *  - Warm matte cream/linen desk surface with diagonal dappled sunlight shadows
 *  - Centered chunky Cherry Bomb One headline ("Learn. Sketch. Ship.")
 *  - Warm cocoa subheadline + two tactile liquid-glass capsule CTAs
 *  - Wide-tracked ochre micro-tagline ("FREE   BEAUTIFUL   ZERO SETUP")
 *  - Perimeter desk props (yellow & blue sticky notes, open spiral notebook,
 *    perched CodeNapkin owl wired cleanly to #bn-hero-owl-slot for OwlScrollPath)
 */
export function NapkinHero({ heroOwlHidden: _heroOwlHidden, journeyDone: _journeyDone }: NapkinHeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="tracks"
      aria-label="CodeNapkin Hero"
      className="relative w-full min-h-[calc(100dvh-104px)] bg-[#F7F2E9] border-b border-[#4A301A]/9 overflow-hidden flex items-center justify-center"
    >
      {/* Subtle matte paper/linen base tone + fine radial warmth (75% intensity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 82% 76% at 50% 42%, rgba(255, 252, 245, 0.72) 0%, rgba(244, 238, 226, 0.36) 58%, rgba(226, 217, 200, 0.48) 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 32%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 32%, black 100%)',
        }}
      />

      {/* Diagonal dappled morning-sunlight / soft leaf shadows across upper-left & center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.32]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 40% 18% at 18% 22%, rgba(112, 92, 68, 0.16) 0%, transparent 72%), radial-gradient(ellipse 46% 20% at 8% 58%, rgba(102, 82, 58, 0.18) 0%, transparent 70%), radial-gradient(ellipse 35% 16% at 32% 78%, rgba(112, 92, 68, 0.14) 0%, transparent 72%), radial-gradient(ellipse 38% 18% at 84% 26%, rgba(120, 100, 74, 0.12) 0%, transparent 70%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 16%, black 34%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 16%, black 34%, black 100%)',
        }}
      />

      {/* Subtle fine linen grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.17]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(74, 48, 26, 0.16) 0.6px, transparent 0.6px)',
          backgroundSize: '4px 4px',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 22%, black 100%)',
        }}
      />

      {/* TOP-LEFT PROP: Tilted warm butter-yellow sticky note (75% intensity) */}
      <div
        aria-hidden="true"
        className={`hidden md:flex flex-col justify-between absolute left-6 lg:left-14 top-12 lg:top-16 w-[132px] lg:w-[152px] h-[126px] lg:h-[144px] bn-desk-note-l bg-gradient-to-br from-[#F9EBAE] via-[#F5E498] to-[#EBD67F] p-4 shadow-[0_18px_28px_-14px_rgba(74,48,26,0.32),0_3px_6px_rgba(74,48,26,0.12)] hover:shadow-[0_26px_38px_-14px_rgba(74,48,26,0.42),0_6px_12px_rgba(74,48,26,0.14)] hover:scale-[1.04] border border-[#DFC45B]/42 select-none cursor-default transition-[opacity,box-shadow,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p
          style={{ fontFamily: 'var(--font-hand), cursive' }}
          className="text-[22px] lg:text-[25px] leading-[1.05] text-[#2E241E] font-semibold"
        >
          Start from
          <br />
          zero.
        </p>
        <svg viewBox="0 0 60 32" className="w-10 h-6 self-end text-[#2E241E]/75" fill="none">
          <path
            d="M8 6 C22 4, 38 12, 46 26 M46 26 L38 23 M46 26 L48 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* TOP-RIGHT PROP: Tilted soft sky-blue sticky note (75% intensity) */}
      <div
        aria-hidden="true"
        className={`hidden md:flex flex-col justify-between absolute right-6 lg:right-16 top-12 lg:top-16 w-[134px] lg:w-[154px] h-[126px] lg:h-[144px] bn-desk-note-r bg-gradient-to-br from-[#D6EAFA] via-[#C5E1F5] to-[#AED1EC] p-4 shadow-[0_18px_28px_-14px_rgba(52,78,108,0.29),0_3px_6px_rgba(52,78,108,0.12)] hover:shadow-[0_26px_38px_-14px_rgba(52,78,108,0.38),0_6px_12px_rgba(52,78,108,0.14)] hover:scale-[1.04] border border-[#8CBCE0]/42 select-none cursor-default transition-[opacity,box-shadow,scale] duration-500 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p
          style={{ fontFamily: 'var(--font-hand), cursive' }}
          className="text-[22px] lg:text-[25px] leading-[1.05] text-[#1D2B3A] font-semibold"
        >
          Run on
          <br />
          day one.
        </p>
        <svg viewBox="0 0 60 32" className="w-10 h-6 self-start text-[#1D2B3A]/75" fill="none">
          <path
            d="M48 6 C34 8, 20 14, 14 26 M14 26 L13 18 M14 26 L22 23"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* BOTTOM-LEFT PROP: Open ruled spiral notebook spread */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex absolute -left-8 -bottom-10 w-[330px] h-[200px] bn-desk-notebook rounded-[10px] bg-[#FBF8F1] border border-[#D9CEB8] shadow-[0_24px_44px_-16px_rgba(74,48,26,0.36)] hover:shadow-[0_30px_52px_-16px_rgba(74,48,26,0.44)] hover:scale-[1.02] overflow-hidden select-none cursor-default transition-[opacity,box-shadow,scale] duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Left faint ruled page */}
        <div
          className="w-[34%] h-full border-r border-[#C9BDA7]/70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(46, 58, 74, 0.14) 28px)',
          }}
        />
        {/* Right page with 3 checked learning steps */}
        <div
          className="flex-1 h-full px-6 pt-6 space-y-3"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(46, 58, 74, 0.14) 28px)',
          }}
        >
          {['Learn calmly.', 'Sketch notes.', 'Run code live.'].map((label) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-[3px] border-[1.6px] border-[#2E3A4A] flex items-center justify-center text-[#2E3A4A]">
                <Check className="w-3 h-3 stroke-[2.8]" />
              </span>
              <span
                style={{ fontFamily: 'var(--font-hand), cursive' }}
                className="text-[22px] leading-none text-[#2E3A4A] font-semibold"
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM-RIGHT PROP: Taped mini "Hello, World!" index card (decorative, non-redirecting) */}
      <div
        aria-hidden="true"
        className={`group hidden md:block absolute right-7 lg:right-14 bottom-7 lg:bottom-10 z-20 bn-desk-card select-none cursor-default transition-[opacity,scale] duration-700 delay-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Subtle translucent masking tape strip at top center */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-[2deg] w-14 h-5 bg-[#EDE4CC]/85 border border-[#D4C7A6]/50 shadow-[0_2px_4px_rgba(74,48,26,0.08)] backdrop-blur-[1px]"
        />
        <div className="w-[218px] bg-[#FFFCF6] border border-[#DFD5C2] rounded-[4px] shadow-[0_18px_32px_-16px_rgba(74,48,26,0.34),0_3px_8px_rgba(74,48,26,0.08)] group-hover:shadow-[0_24px_38px_-16px_rgba(74,48,26,0.42),0_5px_12px_rgba(74,48,26,0.1)] transition-shadow duration-300 overflow-hidden">
          <div className="px-3.5 py-2 border-b border-[#E8DFCE] bg-[#F6F0E4]/80 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6254]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4E8568] animate-pulse" />
              <span>main.py</span>
            </span>
            <span className="text-[#845E21]">Output</span>
          </div>
          <div className="px-3.5 py-3 font-mono text-[11px] leading-[1.55] text-[#2E241E]">
            <div>
              <span className="text-[#344E4C] font-semibold">print</span>
              <span>(&quot;Hello, World!&quot;)</span>
            </div>
            <div className="mt-1.5 pt-1.5 border-t border-dashed border-[#DFD5C2] text-[10px] text-[#4E8568] flex items-center gap-1">
              <span>›</span>
              <span className="font-semibold">Hello, World!</span>
            </div>
          </div>
        </div>
      </div>

      {/* CENTER HERO COPY & LIQUID-GLASS CAPSULE CTAs */}
      <div
        className={`relative z-10 w-full max-w-[880px] mx-auto px-6 py-16 text-center flex flex-col items-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mounted ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-3 blur-[4px]'
        }`}
      >
        <h1
          style={{ fontFamily: 'var(--font-cherry), var(--font-sans), sans-serif' }}
          className="text-[clamp(3.15rem,7.2vw,5.6rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#09090B] select-none"
        >
          Learn. Sketch. Ship.
        </h1>

        <p className="font-sans text-[17px] sm:text-[21px] font-medium leading-[1.52] text-[#5C3826]/90 max-w-[600px]">
          Less tab-hopping. More actually understanding code.
        </p>

        {/* Side-by-side liquid-glass warm ivory capsule buttons matching EdgeDrop */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/beginner"
            className="group h-[52px] px-7 rounded-full bg-gradient-to-b from-[#FFFCF5] to-[#F2EADD] border border-[#DCCEB8] text-[#2E241E] text-[15px] font-medium tracking-[-0.01em] inline-flex items-center gap-2.5 shadow-[0_14px_28px_-14px_rgba(74,48,26,0.36),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(107,74,42,0.09)] hover:-translate-y-0.5 hover:from-[#FFFFFF] hover:to-[#F3EBDC] active:translate-y-0 transition-all"
          >
            <span>Open Beginner Studio</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="/beginner?lang=java&section=compiler"
            className="group h-[52px] px-7 rounded-full bg-gradient-to-b from-[#FFFCF5]/95 to-[#EEE6D7]/95 border border-[#DCCEB8] text-[#2E241E] text-[15px] font-medium tracking-[-0.01em] inline-flex items-center gap-2.5 shadow-[0_14px_28px_-14px_rgba(74,48,26,0.3),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(107,74,42,0.09)] hover:-translate-y-0.5 hover:from-[#FFFFFF] hover:to-[#F3EBDC] active:translate-y-0 transition-all"
          >
            <Code2 className="w-4 h-4 text-[#845E21]" />
            <span>Try Live Compiler</span>
          </Link>
        </div>

        {/* Balanced editorial micro-tagline */}
        <div className="pt-2 flex items-center justify-center gap-3.5 font-mono text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#845E21]">
          <span aria-hidden="true" className="w-6 h-px bg-[#845E21]/30" />
          <span className="whitespace-nowrap">Calm</span>
          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-[#845E21]/45" />
          <span className="whitespace-nowrap">Zero Setup</span>
          <span aria-hidden="true" className="w-6 h-px bg-[#845E21]/30" />
        </div>
      </div>
    </section>
  );
}
