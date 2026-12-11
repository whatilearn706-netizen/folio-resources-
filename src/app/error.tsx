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
    console.error('CodexBase runtime boundary caught error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#050608] text-zinc-100 flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md space-y-6">
        <div className="inline-flex items-center gap-3">
          <BrandMark className="w-8 h-8" />
          <div className="flex flex-col text-left leading-tight">
            <span className="text-lg font-bold tracking-tight text-white">CodexBase</span>
            <span className="text-[10px] font-mono tracking-wide text-zinc-400">
              Built by Kollabrix
            </span>
          </div>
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
            className="px-5 py-2.5 rounded-full bg-white text-[#050608] text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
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
