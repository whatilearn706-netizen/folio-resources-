import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-[#040406] text-[#F5F6F8] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 320px at 50% 0%, #161617 0%, rgba(4,4,6,0) 78%)',
        }}
      />

      <div className="relative z-10 max-w-md space-y-6">
        <Link href="/" className="inline-flex flex-col items-center">
          <BrandMark className="h-16 w-auto" />
          <span className="mt-1 text-[10px] font-mono tracking-[0.16em] text-[#7C828D]">
            Built by Kollabrix
          </span>
        </Link>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#7C828D]">
            404
          </p>
          <h1 className="font-display-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F5F6F8]">
            Page not found
          </h1>
          <p className="text-sm text-[#A1A6B0] leading-relaxed">
            That notebook page isn’t here yet. Head back home or open the Beginner Studio to keep building.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-1">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#F5F6F8] text-[#040406] text-sm font-semibold hover:bg-white transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/beginner"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0B0B0F] border border-white/[0.12] text-sm font-medium text-[#F5F6F8] hover:border-white/[0.24] transition-colors"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </div>
  );
}
