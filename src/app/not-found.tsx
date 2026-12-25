import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#040406] text-zinc-100 flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md space-y-6">
        <Link href="/" className="inline-flex flex-col items-center">
          <BrandMark className="h-16 w-auto" />
          <span className="mt-1 text-[10px] font-mono tracking-[0.16em] text-zinc-400">
            Built by Kollabrix
          </span>
        </Link>

        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#C8CCD4]">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Page not found
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            The track or page you requested is not here yet. Head back to explore all coding tracks and categories.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-[#040406] text-sm font-semibold hover:bg-zinc-200 transition-colors"
        >
          Return to CodeNapkin
        </Link>
      </div>
    </div>
  );
}
