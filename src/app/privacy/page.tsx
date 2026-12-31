import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — CodeNapkin',
  description: 'How CodeNapkin collects, uses, and protects your data.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#070809] text-[#F3F4F6] px-6 py-16">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-2">
          <Link href="/" className="text-xs font-mono text-[#9CA3AF] hover:text-white">
            ← Back to CodeNapkin
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-xs font-mono text-[#9CA3AF]">Last updated: December 31, 2026</p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">1. What We Collect</h2>
          <p>
            When you sign in with Google on CodeNapkin (codenapkin.com), we receive your basic
            Google profile information: your email address, display name, and profile picture URL
            (scopes: <code>openid</code>, <code>email</code>, <code>profile</code>). We do not
            request access to your Gmail messages, Drive files, or contacts.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">2. Study &amp; Learning Data</h2>
          <p>
            To sync your learning experience across sessions, CodeNapkin stores your track progress,
            completed chapters, watched videos, saved code snippets, study planner entries, daily
            study streaks, Napkin Coins, unlocked themes, and preferences in our self-hosted
            database.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">3. How We Use &amp; Protect Data</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>To authenticate you via Google Sign-In and maintain an encrypted HTTP-only session cookie.</li>
            <li>To save and restore your study progress, streaks, and code snippets.</li>
            <li>We do not sell your personal information and do not display third-party ads.</li>
            <li>All traffic is served over HTTPS (TLS).</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">4. Cookies</h2>
          <p>
            CodeNapkin uses strictly necessary cookies for authentication and CSRF protection during
            Google OAuth sign-in. No advertising or cross-site tracking cookies are used.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[#D1D5DB]">
          <h2 className="text-lg font-semibold text-white">5. Data Deletion &amp; Contact</h2>
          <p>
            You may request deletion of your account and associated learning data at any time by
            emailing{' '}
            <a className="underline text-white" href="mailto:hello@codenapkin.com">
              hello@codenapkin.com
            </a>{' '}
            from the Google email address associated with your account. We will remove your records
            from our active database within 7 days.
          </p>
        </section>
      </div>
    </main>
  );
}
