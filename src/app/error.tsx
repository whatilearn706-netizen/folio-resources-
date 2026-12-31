'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('CodeNapkin runtime boundary caught error:', error);
  }, [error]);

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
        <div className="inline-flex flex-col items-center">
          <BrandMark className="h-16 w-auto" />
          <span className="mt-1 text-[10px] font-mono tracking-[0.16em] text-[#7C828D]">
            Built by Kollabrix
          </span>
        </div>

        <h1 className="font-display-serif text-4xl font-normal tracking-tight text-[#F5F6F8]">
          Something unexpected happened
        </h1>
        <p className="text-sm text-[#A1A6B0] leading-relaxed">
          We caught a temporary rendering issue so the rest of your study session stays safe. Retry or head back to continue learning.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full bg-[#F5F6F8] text-[#040406] text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full bg-[#0B0B0F] border border-white/[0.12] text-sm font-medium text-[#F5F6F8] hover:border-white/[0.24] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/beginner"
            className="px-5 py-2.5 rounded-full bg-[#0B0B0F] border border-white/[0.12] text-sm font-medium text-[#A1A6B0] hover:text-[#F5F6F8] hover:border-white/[0.24] transition-colors"
          >
            Start Learning
          </Link>
        </div>
      </div>
    </div>
  );
}
