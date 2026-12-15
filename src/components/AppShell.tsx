'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { FooterDoorReveal } from '@/components/FooterDoorReveal';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';

const TRACK_LINKS = [
  { id: 'beginner' as const, label: 'Beginner' },
  { id: 'intermediate' as const, label: 'Intermediate' },
  { id: 'pro' as const, label: 'Mastery' },
];

const CATEGORY_LINKS = [
  { id: 'java', label: 'Java' },
  { id: 'web-dev', label: 'Web Dev' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'python', label: 'Python' },
  { id: 'cpp', label: 'C++' },
  { id: 'c', label: 'C' },
  { id: 'sql', label: 'SQL' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'excel', label: 'Excel' },
  { id: 'nodejs', label: 'Node.js' },
  { id: 'react', label: 'React' },
];

const PRACTICE_LINKS = [
  { id: 'challenges', label: 'Coding Challenges' },
  { id: 'drills', label: 'Topic Drills' },
  { id: 'projects', label: 'Mini Projects' },
];

export function AppShell({
  children,
  overlayHeader = false,
  hideHeader = false,
  hideFooter = false,
}: {
  children: React.ReactNode;
  overlayHeader?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
}) {
  const router = useRouter();

  const focusCategory = (id: string) => {
    if (window.location.pathname !== '/') {
      if (id === 'nodejs') {
        router.push(`/#cat-${id}`);
      } else {
        router.push(`/beginner?lang=${id === 'web-dev' ? 'html' : id}`);
      }
      return;
    }
    window.dispatchEvent(
      new CustomEvent('codexbase-focus-category', { detail: { id } })
    );
  };

  const focusTrack = (id: 'beginner' | 'intermediate' | 'pro') => {
    if (id === 'beginner') {
      router.push('/beginner');
      return;
    }
    if (window.location.pathname !== '/') {
      router.push('/#tracks');
      return;
    }
    window.dispatchEvent(
      new CustomEvent('codexbase-focus-track', { detail: { id } })
    );
  };

  const focusPractice = (id: string) => {
    if (window.location.pathname !== '/') {
      router.push(`/#practice-${id}`);
      return;
    }
    window.dispatchEvent(
      new CustomEvent('codexbase-focus-practice', { detail: { id } })
    );
  };

  const refreshHome = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    if (window.location.pathname === '/') {
      window.location.reload();
    } else {
      window.location.assign('/');
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-[#040406] text-[#F5F6F8] flex flex-col relative selection:bg-white/20">
      {!hideHeader && (
        <>
          <ScrollProgressBar />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-32 inset-x-0 h-[440px] z-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 280px at 50% 0%, rgba(255,255,255,0.08) 0%, rgba(190,196,208,0.035) 45%, rgba(4,4,6,0) 78%)',
            }}
          />

          <header
            className={
              overlayHeader
                ? 'absolute top-0 inset-x-0 z-30 bg-transparent border-b border-transparent pointer-events-none'
                : 'sticky top-0 z-30 border-b border-white/[0.08] bg-[#040406]/90 backdrop-blur-md'
            }
          >
            <div className="w-full px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
              <a
                href="/"
                onClick={refreshHome}
                title="Refresh CodexBase"
                className="pointer-events-auto flex items-center gap-3.5 shrink-0 cursor-pointer transition-opacity hover:opacity-90 active:scale-[0.98]"
              >
                <BrandMark className="w-8 h-8" />
                <div className="flex flex-col leading-tight">
                  <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                    CodexBase
                  </span>
                  <span className="text-[10px] font-mono tracking-wide text-zinc-400">
                    Built by Kollabrix
                  </span>
                </div>
              </a>

              <HeaderAuthMenu />
            </div>
          </header>
        </>
      )}

      <main className="relative z-10 flex-1 w-full">{children}</main>

      {!hideFooter && (
        <FooterDoorReveal
        doorFace={
          <div className="w-full flex-1 flex flex-col justify-between gap-8 sm:gap-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 pt-2 sm:pt-4">
              {/* Brand summary */}
              <div className="md:col-span-4 space-y-3 sm:space-y-4">
                <a
                  href="/"
                  onClick={refreshHome}
                  title="Refresh CodexBase"
                  className="inline-flex items-center gap-3.5 cursor-pointer transition-opacity hover:opacity-90"
                >
                  <BrandMark className="w-9 h-9" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-lg font-bold tracking-tight text-white">
                      CodexBase
                    </span>
                    <span className="text-[10px] font-mono tracking-wide text-zinc-400">
                      Built by Kollabrix
                    </span>
                  </div>
                </a>

                <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                  Master software engineering from your very first line of code to production-grade craft — interactive tracks, core languages, and hands-on practice built to scale with you.
                </p>
              </div>

              {/* Structured columns */}
              <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                    TRACKS
                  </h3>
                  <ul className="space-y-2">
                    {TRACK_LINKS.map((item) => (
                      <li key={item.id}>
                        <a
                          href="#tracks"
                          onClick={(e) => {
                            e.preventDefault();
                            focusTrack(item.id);
                          }}
                          className="text-sm text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 sm:space-y-4 col-span-2 sm:col-span-1">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                    CATEGORIES
                  </h3>
                  <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-1.5 sm:gap-2">
                    {CATEGORY_LINKS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#cat-${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            focusCategory(item.id);
                          }}
                          className="text-sm text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                    PRACTICE
                  </h3>
                  <ul className="space-y-2">
                    {PRACTICE_LINKS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#practice-${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            focusPractice(item.id);
                          }}
                          className="text-sm text-zinc-400 hover:text-white transition-colors inline-block py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <h3 className="text-xs font-mono font-semibold tracking-[0.18em] text-white uppercase">
                    ECOSYSTEM
                  </h3>
                  <ul className="space-y-2">
                    <li>
                      <a
                        href="https://kollabrix.in"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1 py-0.5"
                      >
                        <span>Kollabrix Studio</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                    <li>
                      <span className="text-sm text-zinc-400 inline-block py-0.5">
                        Mobile App · Next
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/[0.06] flex items-center justify-between gap-3 text-xs text-zinc-400">
              <span>© 2026 CodexBase · Built by Kollabrix</span>
            </div>
          </div>
        }
        />
      )}
    </div>
  );
}
