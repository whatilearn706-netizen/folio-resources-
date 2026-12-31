'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronDown,
  Loader2,
  LogIn,
  LogOut,
  MoreVertical,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

interface SessionUser {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string | null;
  provider?: string;
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.63H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l4 3.09C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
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

  // After a signed-out visitor finishes scrolling to the end of the homepage,
  // wait 1 minute and gently open the Login modal once per session.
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
    let reachedBottom = false;

    const checkReachedEnd = () => {
      if (reachedBottom) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight > window.innerHeight + 200 && scrollBottom >= docHeight - 240) {
        reachedBottom = true;
        window.removeEventListener('scroll', checkReachedEnd);
        timerId = window.setTimeout(() => {
          try {
            if (window.sessionStorage.getItem(PROMPT_KEY) === '1') return;
            window.sessionStorage.setItem(PROMPT_KEY, '1');
          } catch {
            // ignore storage errors
          }
          setAuthError(null);
          setIsModalOpen(true);
        }, 60_000);
      }
    };

    window.addEventListener('scroll', checkReachedEnd, { passive: true });
    checkReachedEnd();

    return () => {
      window.removeEventListener('scroll', checkReachedEnd);
      if (timerId !== null) window.clearTimeout(timerId);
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
            className="pointer-events-auto fixed inset-0 z-[9999] flex items-center justify-center p-4"
          >
            <div
              onClick={() => {
                if (!isLoading) {
                  setIsModalOpen(false);
                  setAuthError(null);
                }
              }}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            <div className="relative z-10 w-full max-w-sm rounded-2xl bg-[#0B0B0F] border border-white/[0.14] shadow-[0_24px_60px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] p-6 sm:p-7 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col items-start">
                  <div className="rounded-lg bg-[#FFFDF6] px-2.5 py-1">
                    <BrandMark className="h-9 w-auto shrink-0" />
                  </div>
                  <span className="mt-1.5 pl-0.5 text-[9px] font-mono tracking-[0.14em] text-[#8A909A]">
                    Built by Kollabrix
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Close login dialog"
                  onClick={() => {
                    setIsModalOpen(false);
                    setAuthError(null);
                  }}
                  className="w-8 h-8 rounded-lg bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.1] text-[#8A909A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <h2
                  id="codexbase-login-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-white"
                >
                  Welcome to CodeNapkin
                </h2>
                <p className="text-sm leading-relaxed text-[#8A909A]">
                  Sign in with Google to save your track progress, streaks, and snippets.
                </p>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200 leading-relaxed"
                >
                  {authError}
                </div>
              )}

              <button
                type="button"
                disabled={isLoading}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[46px] rounded-xl bg-white hover:bg-[#E4E7EC] disabled:opacity-70 text-[#040406] font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 transition-colors cursor-pointer shadow-[0_8px_22px_rgba(255,255,255,0.12)]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting to Google...</span>
                  </>
                ) : (
                  <>
                    <GoogleGlyph />
                    <span>Continue with Google</span>
                  </>
                )}
              </button>

              <p className="text-center text-[11px] font-mono text-[#8A909A]">
                Secured by CodeNapkin Auth
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
