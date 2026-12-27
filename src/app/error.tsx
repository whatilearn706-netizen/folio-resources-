'use client';

import React, { useEffect } from 'react';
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
    <div className="min-h-screen bg-[#040406] text-zinc-100 flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="inline-flex flex-col items-center">
          <BrandMark className="h-16 w-auto" />
          <span className="mt-1 text-[10px] font-mono tracking-[0.16em] text-zinc-400">
            Built by Kollabrix
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Something unexpected happened
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          We caught a temporary rendering issue so the rest of your session stays safe. Retry or refresh to continue.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-full bg-white text-[#040406] text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <a
            href="/"
            className="px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-sm font-medium text-zinc-200 hover:bg-white/[0.12] transition-colors"
          >
            Reload Home
          </a>
        </div>
      </div>
    </div>
  );
}
