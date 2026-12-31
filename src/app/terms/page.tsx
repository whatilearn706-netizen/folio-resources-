import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — CodeNapkin',
  description: 'Terms and guidelines for using CodeNapkin.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#070809] text-[#F3F4F6] px-6 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-2">
          <Link href="/" className="text-xs font-mono text-[#9CA3AF] hover:text-white">
            ← Back to CodeNapkin
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Terms of Service</h1>
          <p className="text-xs font-mono text-[#9CA3AF]">Last updated: December 31, 2026</p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using CodeNapkin (codenapkin.com), you agree to follow these terms and
            applicable laws. If you do not agree, please discontinue use of the service.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">2. Accounts &amp; Usage</h2>
          <p>
            Signing in via Google is optional for browsing and required only to sync streaks,
            progress, snippets, and planner items. You agree not to abuse, scrape, overload, or
            attempt unauthorized access to CodeNapkin servers or other users&apos; data.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">3. Virtual Rewards</h2>
          <p>
            Napkin Coins, streaks, skips, themes, and NappedOwl levels are virtual learning
            progress indicators with no monetary value and cannot be exchanged for cash.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">4. Educational Content &amp; Availability</h2>
          <p>
            CodeNapkin is provided &quot;as is&quot; for educational purposes without warranties of
            uninterrupted availability or guaranteed career outcomes. External video links belong to
            their respective creators and platforms.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">5. Contact</h2>
          <p>
            Questions about these terms can be sent to{' '}
            <a className="underline text-white" href="mailto:hello@codenapkin.com">
              hello@codenapkin.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
