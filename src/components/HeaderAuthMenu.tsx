'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  MoreVertical,
} from 'lucide-react';
import { LoginShowcase } from '@/components/auth/LoginShowcase';

interface SessionUser {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string | null;
  provider?: string;
}

let cachedAuthResolved = false;
let cachedAuthUser: SessionUser | null = null;
let cachedGoogleEnabled = false;

interface HeaderAuthMenuProps {
  variant?:
    | 'dark'
    | 'paper'
    | 'sidebar-dark'
    | 'compact-dark'
    | 'avatar-dark'
    | 'sidebar-light'
    | 'light';
}

/**
 * Self-hosted authentication trigger & modal powered by CodeNapkin's
 * direct Google OAuth (`/api/auth/google`) and SQLite sessions.
 */
export function HeaderAuthMenu({ variant = 'dark' }: HeaderAuthMenuProps) {
  const [user, setUser] = useState<SessionUser | null>(() => cachedAuthUser);
  const [googleEnabled, setGoogleEnabled] = useState<boolean>(() => cachedGoogleEnabled);
  const [isAuthResolved, setIsAuthResolved] = useState<boolean>(() => cachedAuthResolved);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const isSidebar = variant === 'sidebar-dark' || variant === 'sidebar-light';
  const isCompact = variant === 'compact-dark' || variant === 'light';
  const isAvatar = variant === 'avatar-dark';
  const isPaper = variant === 'paper';

  useEffect(() => {
    let mounted = true;
    fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: SessionUser | null; providers?: { google?: boolean } } | null) => {
        if (!mounted || !data) return;
        const nextUser = data.user ?? null;
        cachedAuthUser = nextUser;
        cachedGoogleEnabled = Boolean(data.providers?.google);
        cachedAuthResolved = true;
        setUser(nextUser);
        setGoogleEnabled(Boolean(data.providers?.google));
        if (nextUser) setIsModalOpen(false);
        setIsAuthResolved(true);
      })
      .catch(() => {
        if (mounted) {
          cachedAuthResolved = true;
          setIsAuthResolved(true);
        }
      });

    // Surface any OAuth error returned in query string
    const errParam = new URLSearchParams(window.location.search).get('authError');
    if (errParam) {
      setAuthError(
        errParam === 'google_not_configured'
          ? 'Google Sign-In keys are not configured on the server yet.'
          : 'Google sign-in could not be completed. Please try again.'
      );
      setIsModalOpen(true);
    }

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    try {
      window.sessionStorage.setItem('codenapkin:end-login-prompted', '1');
    } catch {
      // ignore storage errors
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setAuthError(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  // Wait until the signed-out visitor actually reaches the end of the <footer>
  // and stays there for 3 full seconds, then gently open the Login modal once per session.
  useEffect(() => {
    if (!isAuthResolved || user || isModalOpen) return;
    if (typeof window === 'undefined' || window.location.pathname !== '/') return;

    const PROMPT_KEY = 'codenapkin:end-login-prompted';
    try {
      if (window.sessionStorage.getItem(PROMPT_KEY) === '1') return;
    } catch {
      // proceed even if sessionStorage is unavailable
    }

    let timerId: number | null = null;
    let rafId = 0;
    let footerBottomDoc = 0;
    let footerEl: Element | null = null;

    const refreshFooterPos = () => {
      footerEl = document.querySelector('footer');
      if (footerEl) {
        const r = footerEl.getBoundingClientRect();
        footerBottomDoc = r.height > 0 ? r.bottom + window.scrollY : 0;
      } else {
        footerBottomDoc = 0;
      }
    };

    const cancelTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const isAtFooterEnd = () => {
      const vh = window.innerHeight;
      if (footerBottomDoc > 0) {
        return footerBottomDoc - window.scrollY <= vh + 12;
      }
      const scrollBottom = window.scrollY + vh;
      const docHeight = document.documentElement.scrollHeight;
      return docHeight > vh + 200 && scrollBottom >= docHeight - 16;
    };

    const checkFooter = () => {
      rafId = 0;
      if (isAtFooterEnd()) {
        if (timerId === null) {
          timerId = window.setTimeout(() => {
            timerId = null;
            try {
              if (window.sessionStorage.getItem(PROMPT_KEY) === '1') return;
              window.sessionStorage.setItem(PROMPT_KEY, '1');
            } catch {
              // ignore storage errors
            }
            setAuthError(null);
            setIsModalOpen(true);
          }, 3_000);
        }
      } else {
        cancelTimer();
      }
    };

    const handleScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(checkFooter);
    };

    const handleResize = () => {
      refreshFooterPos();
      handleScroll();
    };

    refreshFooterPos();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refreshFooterPos) : null;
    if (ro && document.body) ro.observe(document.body);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    checkFooter();

    return () => {
      ro?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelTimer();
    };
  }, [isAuthResolved, user, isModalOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [isMenuOpen]);

  const handleGoogleSignIn = () => {
    setAuthError(null);
    if (!googleEnabled) {
      setAuthError('Google Sign-In is not configured on this server yet.');
      return;
    }
    setIsLoading(true);
    const nextPath = `${window.location.pathname}${window.location.search}`;
    window.location.href = `/api/auth/google?next=${encodeURIComponent(nextPath || '/')}`;
  };

  const handleSignOut = async () => {
    setIsMenuOpen(false);
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
      cachedAuthUser = null;
      cachedAuthResolved = true;
      setUser(null);
      window.location.reload();
    } catch {
      // Ignore signout errors silently
    }
  };

  const displayName = user?.display_name || user?.email?.split('@')[0] || 'Account';
  const handleSubtitle = user?.email ? `@${user.email.split('@')[0]}` : 'Synced learner';
  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || 'C';

  return (
    <>
      {user ? (
        <div
          ref={menuRef}
          className={`pointer-events-auto relative ${isSidebar ? 'w-full' : 'shrink-0'}`}
        >
          {isSidebar ? (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              className="w-full flex items-center justify-between gap-2.5 rounded-xl px-2 py-2 hover:bg-white/[0.06] transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] text-xs font-bold flex items-center justify-center shrink-0">
                  {avatarInitial}
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="text-[13px] font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                    {displayName}
                  </p>
                  <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate mt-0.5">
                    {handleSubtitle}
                  </p>
                </div>
              </div>
              <MoreVertical className="w-4 h-4 text-[rgb(var(--cb-ink-muted-rgb))] shrink-0" />
            </button>
          ) : isAvatar ? (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              aria-label={`Account menu for ${displayName}`}
              className="inline-flex items-center gap-1.5 rounded-full p-1 pr-2 hover:bg-[rgba(var(--cb-accent-rgb),0.15)] transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] text-xs font-bold flex items-center justify-center ring-1 ring-[rgba(var(--cb-accent-rgb),0.45)]">
                {avatarInitial}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
            </button>
          ) : isCompact ? (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#0C0C11] hover:bg-[#15151C] border border-white/[0.12] px-2.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full bg-white text-[#040406] text-xs font-bold flex items-center justify-center">
                {avatarInitial}
              </span>
              <span className="max-w-[110px] truncate">{displayName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8A909A]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isPaper
                  ? 'bg-[#2C3848] hover:bg-[#1E2836] border-[#2C3848] text-[#FFFDF5]'
                  : 'bg-[#0C0C11] hover:bg-[#15151C] border-white/[0.12] text-white'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                  isPaper ? 'bg-[#FFFDF5] text-[#2C3848]' : 'bg-white text-[#040406]'
                }`}
              >
                {avatarInitial}
              </span>
              <span className="max-w-[110px] sm:max-w-[160px] truncate">{displayName}</span>
              <ChevronDown className={`w-3.5 h-3.5 ${isPaper ? 'text-[#E5DEC9]' : 'text-[#8A909A]'}`} />
            </button>
          )}

          {isMenuOpen && (
            <div
              role="menu"
              className={`absolute ${
                isSidebar ? 'left-0 bottom-full mb-2 w-full' : 'right-0 mt-2 w-60'
              } rounded-xl bg-[#0B0B0F] border border-white/[0.14] shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] p-2 z-50 space-y-1.5`}
            >
              <div className="px-2.5 py-1.5 border-b border-white/[0.08]">
                <p className="text-xs font-semibold truncate text-white">{displayName}</p>
                {user.email && (
                  <p className="text-[11px] font-mono truncate mt-0.5 text-[#8A909A]">
                    {user.email}
                  </p>
                )}
              </div>
              <a
                href="/dashboard"
                role="menuitem"
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-[#D4D8DF] hover:text-white hover:bg-white/[0.07] transition-colors"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#8A909A]" />
                <span>Dashboard</span>
              </a>
              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-[#D4D8DF] hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#8A909A]" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      ) : isAuthResolved ? (
        isSidebar ? (
          <button
            type="button"
            onClick={() => {
              setAuthError(null);
              setIsModalOpen(true);
            }}
            className="pointer-events-auto w-full flex items-center justify-between gap-2.5 rounded-xl bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgba(var(--cb-accent-rgb),0.25)] px-3 py-2.5 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
                <LogIn className="w-4 h-4" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                  Sign in to sync
                </p>
                <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate mt-0.5">
                  Save progress &amp; streaks
                </p>
              </div>
            </div>
          </button>
        ) : isAvatar ? (
          <button
            type="button"
            onClick={() => {
              setAuthError(null);
              setIsModalOpen(true);
            }}
            title="Sign in to sync progress"
            aria-label="Sign in"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full p-1 pr-2 hover:bg-[rgba(var(--cb-accent-rgb),0.15)] transition-colors cursor-pointer shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[rgb(var(--cb-card-rgb))] border border-[rgba(var(--cb-accent-rgb),0.3)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shadow-[inset_0_1px_0_rgba(239,217,202,0.08)]">
              <LogIn className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
          </button>
        ) : isCompact ? (
          <button
            type="button"
            onClick={() => {
              setAuthError(null);
              setIsModalOpen(true);
            }}
            className="pointer-events-auto inline-flex items-center justify-center rounded-xl bg-white hover:bg-[#E4E7EC] px-3.5 py-1.5 text-xs font-semibold text-[#040406] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            Login
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setAuthError(null);
              setIsModalOpen(true);
            }}
            className={`pointer-events-auto inline-flex items-center justify-center rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 ${
              isPaper
                ? 'bg-[#2C3848] hover:bg-[#1E2836] text-[#FFFDF5] shadow-[0_6px_18px_rgba(44,56,72,0.18)]'
                : 'bg-white hover:bg-[#E4E7EC] text-[#040406]'
            }`}
          >
            Login
          </button>
        )
      ) : null}

      {!user &&
        isModalOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="codexbase-login-title"
            className="pointer-events-auto fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            {/* Atmospheric sky backdrop matching the reference login experience */}
            <div
              onClick={() => {
                if (!isLoading) {
                  setIsModalOpen(false);
                  setAuthError(null);
                }
              }}
              className="fixed inset-0 bg-gradient-to-b from-[#7BBCE6]/95 via-[#C7E4F6]/90 to-[#EDF5FC]/95 backdrop-blur-sm"
            />

            <LoginShowcase
              mode="modal"
              isLoading={isLoading}
              authError={authError}
              onGoogleSignIn={handleGoogleSignIn}
              onClose={() => {
                if (!isLoading) {
                  setIsModalOpen(false);
                  setAuthError(null);
                }
              }}
            />
          </div>,
          document.body
        )}
    </>
  );
}
