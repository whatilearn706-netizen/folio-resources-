import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BeginnerHubClient } from '@/components/beginner/BeginnerHubClient';

export const metadata: Metadata = {
  title: 'Beginner Track (Java & Python) — CodeNapkin',
  description:
    'Start from zero with guided Java and Python tracks inside CodeNapkin: curated video timestamps, clear notes, an in-browser compiler with saved code, automated practice problems, streaks, and a weekly study planner.',
  alternates: {
    canonical: '/beginner',
  },
};

export default function BeginnerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#040406] text-[#8A909A] flex items-center justify-center font-sans text-sm">
          Loading CodeNapkin Learning Studio...
        </div>
      }
    >
      <BeginnerHubClient />
    </Suspense>
  );
}
