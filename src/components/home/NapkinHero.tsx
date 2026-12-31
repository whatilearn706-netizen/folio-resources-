'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

interface NapkinHeroProps {
  heroOwlHidden: boolean;
  journeyDone: boolean;
}

// Jagged paper edge SVG clip paths for realistic torn perforation seams
const TORN_RIGHT_PATH =
  'polygon(0% 0%, 96% 0%, 100% 7%, 95% 15%, 100% 24%, 96% 32%, 100% 41%, 95% 50%, 100% 59%, 96% 68%, 100% 77%, 95% 86%, 100% 94%, 96% 100%, 0% 100%)';

const TORN_LEFT_PATH =
  'polygon(4% 0%, 100% 0%, 100% 100%, 4% 100%, 0% 94%, 5% 86%, 0% 77%, 4% 68%, 0% 59%, 5% 50%, 0% 41%, 4% 32%, 0% 24%, 5% 15%, 0% 7%)';

const TORN_TOP_PATH =
  'polygon(0% 12%, 7% 0%, 15% 14%, 24% 0%, 32% 12%, 41% 0%, 50% 14%, 59% 0%, 68% 12%, 77% 0%, 86% 14%, 94% 0%, 100% 12%, 100% 100%, 0% 100%)';

const TORN_BOTTOM_PATH =
  'polygon(0% 0%, 100% 0%, 100% 88%, 93% 100%, 84% 86%, 76% 100%, 67% 88%, 58% 100%, 49% 86%, 40% 100%, 31% 88%, 22% 100%, 14% 86%, 6% 100%, 0% 88%)';

/**
 * Perforated Tear-Off Ticket Hero (inspired by the uploaded recording):
 *  - Seamless warm vintage dot-grid notebook paper (cb-home-paper-bg)
 *  - 3 interactive tactile cards with realistic jagged tear seams:
 *      1. Left Wide Coupon Ticket ("Code you can feel.") — tear off right "11" stub -> reveals FREE / BEGINNER
 *      2. Middle Pull-Tab Box ("Eleven skills inside.") — pull top strip -> reveals Open Beginner Studio CTA
 *      3. Right Admit-One Ticket ("Code studio") — tear bottom stub -> reveals CHECKED IN / Launch Compiler
 *  - Perched CodeNapkin owl wired to #bn-hero-owl-slot for OwlScrollPath
 */
export function NapkinHero({ heroOwlHidden, journeyDone }: NapkinHeroProps) {
  const [couponTorn, setCouponTorn] = useState(false);
  const [boxOpened, setBoxOpened] = useState(false);
  const [ticketTorn, setTicketTorn] = useState(false);

  const anyTorn = couponTorn || boxOpened || ticketTorn;

  const resetAll = () => {
    setCouponTorn(false);
    setBoxOpened(false);
    setTicketTorn(false);
  };

  return (
    <section
      id="tracks"
      aria-label="CodeNapkin Interactive Tear-Off Hero"
      className="relative w-full min-h-[calc(100dvh-104px)] cb-hero-paper-bg text-[#1D2B3A] border-b border-[#411E04]/10 overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-14 py-8 sm:py-10"
    >
      {/* Subtle warm radial vignette grounding the paper cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 68% at 50% 48%, rgba(255, 253, 246, 0.2) 0%, rgba(235, 224, 202, 0.45) 72%, rgba(220, 206, 180, 0.62) 100%)',
        }}
      />

      {/* Top micro metadata bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#6E6254]">
        <span>Digital Notebook · 11 Tracks</span>
        <div className="flex items-center gap-4">
          {anyTorn && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-[#1D2B3A] hover:text-[#FF4D00] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset cards</span>
            </button>
          )}
          <span className="hidden sm:inline">Tear any perforation</span>
        </div>
      </div>

      {/* Main 3-Card Interactive Tear-Off Stage */}
      <div className="relative z-10 flex-1 w-full max-w-[1320px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10 py-10 lg:py-6">
        {/* 1. LEFT WIDE COUPON TICKET ("Code you can feel.") */}
        <div className="relative w-full max-w-[560px] h-[290px] sm:h-[310px] -rotate-[2deg] shrink-0 flex shadow-[0_26px_54px_-18px_rgba(65,30,4,0.22),0_4px_12px_rgba(65,30,4,0.08)] rounded-[14px]">
          {/* Underlying revealed vermilion layer behind the right stub */}
          <div className="w-full h-full flex rounded-[14px] overflow-hidden bg-[#FF4D00]">
            {/* Left crisp cream body */}
            <div
              className="relative z-10 flex-1 bg-[#FFFDF6] border-y border-l border-[#1D2B3A]/15 rounded-l-[14px] p-6 sm:p-8 flex flex-col justify-between"
              style={{
                clipPath: couponTorn ? TORN_RIGHT_PATH : undefined,
              }}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6254]">
                <span>CodeNapkin</span>
                <span>No. 0011</span>
              </div>

              <h1 className="font-sans font-bold text-[42px] sm:text-[54px] leading-[0.98] tracking-[-0.04em] text-[#1D2B3A]">
                Code you can
                <br />
                feel.
              </h1>

              <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6254]">
                <span>Zero setup · Free forever</span>
                {!couponTorn && (
                  <span className="text-[#FF4D00] font-semibold">Tear stub →</span>
                )}
              </div>
            </div>

            {/* Revealed vermilion slot under the right stub */}
            <Link
              href="/beginner"
              className="w-[144px] sm:w-[162px] shrink-0 bg-[#FF4D00] hover:bg-[#E64500] text-[#11100E] p-5 flex flex-col justify-between items-center text-center transition-colors"
            >
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em]">
                Unlocked
              </span>
              <div className="space-y-1">
                <p className="font-sans font-bold text-[24px] leading-none tracking-[-0.02em]">
                  FREE
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em]">
                  Start now
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]">
                <span>Enter</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

          {/* Perforated tear-off right stub (slides & tilts away on click) */}
          <button
            type="button"
            aria-label="Tear off right coupon stub"
            aria-pressed={couponTorn}
            onClick={() => setCouponTorn((prev) => !prev)}
            style={{
              clipPath: couponTorn ? TORN_LEFT_PATH : undefined,
              transform: couponTorn
                ? 'translate3d(46px, 130px, 0) rotate(18deg)'
                : 'translate3d(0, 0, 0) rotate(0deg)',
              transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease 140ms',
              opacity: couponTorn ? 0 : 1,
              pointerEvents: couponTorn ? 'none' : 'auto',
            }}
            className="absolute top-0 bottom-0 right-0 z-20 w-[144px] sm:w-[162px] rounded-r-[14px] bg-[#FFFDF6] hover:bg-[#F9F3E6] border-y border-r border-[#1D2B3A]/15 border-l-2 border-l-[#FF4D00] border-dashed p-5 flex flex-col justify-between items-center text-center cursor-pointer shadow-[0_14px_26px_rgba(65,30,4,0.16)]"
          >
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E6254]">
              Tracks
            </span>
            <span className="font-sans font-bold text-[44px] leading-none tracking-[-0.04em] text-[#1D2B3A]">
              11
            </span>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
              {couponTorn ? 'Put back' : 'Tear off'}
            </span>
          </button>
        </div>

        {/* 2. MIDDLE DARK PULL-TAB BOX ("Eleven skills inside.") */}
        <div className="relative w-[274px] sm:w-[290px] h-[270px] rotate-[2deg] shrink-0 rounded-[14px] bg-[#1D2B3A] text-[#FFFDF6] shadow-[0_26px_50px_-18px_rgba(29,43,58,0.34)] flex flex-col justify-between overflow-visible">
          {/* Revealed vermilion top bar behind the pull tab */}
          <Link
            href="/beginner"
            className="h-[64px] rounded-t-[14px] bg-[#FF4D00] hover:bg-[#E64500] text-[#11100E] px-5 flex items-center justify-between font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] transition-colors"
          >
            <span>Open Studio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Lower dark box body with jagged torn top edge when opened */}
          <div
            style={{
              clipPath: boxOpened ? TORN_TOP_PATH : undefined,
            }}
            className="flex-1 bg-[#1D2B3A] rounded-b-[14px] px-6 pb-6 pt-5 flex flex-col justify-between"
          >
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A9B7C4]">
              Sample Box
            </span>
            <h2 className="font-sans font-bold text-[30px] leading-[1.04] tracking-[-0.03em] text-[#FFFDF6]">
              Eleven skills
              <br />
              inside.
            </h2>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#A9B7C4]">
              Java · Python · Web · SQL
            </span>
          </div>

          {/* Perforated pull-to-open top strip */}
          <button
            type="button"
            aria-label="Pull tab to open beginner studio"
            aria-pressed={boxOpened}
            onClick={() => setBoxOpened((prev) => !prev)}
            style={{
              clipPath: boxOpened ? TORN_BOTTOM_PATH : undefined,
              transform: boxOpened
                ? 'translate3d(38px, -96px, 0) rotate(-14deg)'
                : 'translate3d(0, 0, 0) rotate(0deg)',
              transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease 140ms',
              opacity: boxOpened ? 0 : 1,
              pointerEvents: boxOpened ? 'none' : 'auto',
            }}
            className="absolute top-0 left-0 right-0 z-20 h-[64px] rounded-t-[14px] bg-[#1D2B3A] hover:bg-[#243547] border-b-2 border-dashed border-[#FF4D00] px-5 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF7A3D] cursor-pointer shadow-[0_8px_18px_rgba(0,0,0,0.22)]"
          >
            <span>{boxOpened ? 'Close strip' : 'Pull to open'}</span>
            <span className="text-[#FFFDF6]/70">Box 11</span>
          </button>
        </div>

        {/* 3. RIGHT TALL VERMILION ADMIT-ONE TICKET + PERCHED OWL */}
        <div className="relative flex flex-col items-center">
          {/* Perched CodeNapkin Owl (connects seamlessly to OwlScrollPath) */}
          {!journeyDone && (
            <div
              id="bn-hero-owl-slot"
              className={`hidden sm:block absolute -top-16 -right-3 z-30 pointer-events-none select-none transition-opacity duration-200 bn-float ${
                heroOwlHidden ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <BrandMark
                variant="icon"
                className="w-[82px] h-[82px] drop-shadow-[0_14px_20px_rgba(65,30,4,0.2)]"
              />
            </div>
          )}

          <div className="relative w-[224px] sm:w-[236px] h-[318px] -rotate-[3deg] shrink-0 rounded-[14px] bg-[#1D2B3A] shadow-[0_26px_50px_-18px_rgba(65,30,4,0.28)] flex flex-col overflow-visible">
            {/* Main vermilion ticket upper body */}
            <div
              style={{
                clipPath: ticketTorn ? TORN_BOTTOM_PATH : undefined,
              }}
              className="relative z-10 flex-1 bg-[#FF4D00] text-[#11100E] rounded-t-[14px] p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#11100E]/80">
                <span>Admit One</span>
                <span>Stage 01</span>
              </div>

              <div className="space-y-1">
                <p className="font-sans font-bold text-[36px] leading-[0.96] tracking-[-0.035em]">
                  Code
                  <br />
                  studio
                </p>
              </div>

              <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#11100E]/80">
                Zero setup runner
              </p>
            </div>

            {/* Revealed dark checked-in slot behind bottom stub */}
            <Link
              href="/beginner?lang=java&section=compiler"
              className="h-[78px] rounded-b-[14px] bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-5 flex items-center justify-between transition-colors"
            >
              <div className="leading-tight">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#FF7A3D] flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  <span>Checked In</span>
                </p>
                <p className="font-sans text-[13px] font-semibold mt-0.5">
                  Launch Compiler
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#FFFDF6]" />
            </Link>

            {/* Perforated bottom tear-off stub */}
            <button
              type="button"
              aria-label="Tear bottom admit-one ticket stub"
              aria-pressed={ticketTorn}
              onClick={() => setTicketTorn((prev) => !prev)}
              style={{
                clipPath: ticketTorn ? TORN_TOP_PATH : undefined,
                transform: ticketTorn
                  ? 'translate3d(-32px, 108px, 0) rotate(-12deg)'
                  : 'translate3d(0, 0, 0) rotate(0deg)',
                transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease 140ms',
                opacity: ticketTorn ? 0 : 1,
                pointerEvents: ticketTorn ? 'none' : 'auto',
              }}
              className="absolute bottom-0 left-0 right-0 z-20 h-[78px] rounded-b-[14px] bg-[#FF4D00] hover:bg-[#F24900] border-t-2 border-dashed border-[#11100E]/75 text-[#11100E] px-5 flex flex-col justify-center items-start gap-1 cursor-pointer shadow-[0_12px_24px_rgba(65,30,4,0.22)]"
            >
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em]">
                {ticketTorn ? 'Put stub back' : 'Tear to enter'}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#11100E]/75">
                Seat 01 · Beginner
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom micro metadata row */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#6E6254]">
        <span>Click any dotted seam to tear</span>
        <span>Built by Kollabrix</span>
      </div>
    </section>
  );
}
