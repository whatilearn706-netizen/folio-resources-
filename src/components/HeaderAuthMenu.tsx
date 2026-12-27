'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ChevronDown,
  Loader2,
  LogIn,
  LogOut,
  MoreVertical,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { supabase } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/isConfigured';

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

function GitHubGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0 fill-current"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function DiscordGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0 fill-[#5865F2]"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

type OAuthProviderId = 'google' | 'github' | 'discord';

const PROVIDER_LABELS: Record<OAuthProviderId, string> = {
  google: 'Google',
  github: 'GitHub',
  discord: 'Discord',
};

let cachedAuthResolved = false;
let cachedAuthUser: User | null = null;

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
 * Authentication trigger & modal linked to CodeNapkin's Supabase OAuth
 * (Google, GitHub, Discord) via `/auth/callback`.
 */
export function HeaderAuthMenu({ variant = 'dark' }: HeaderAuthMenuProps) {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(() =>
    configured ? cachedAuthUser : null
  );
  const [isAuthResolved, setIsAuthResolved] = useState<boolean>(
    () => !configured || cachedAuthResolved
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loadingProvider, setLoadingProvider] =
    useState<OAuthProviderId | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const isLoading = loadingProvider !== null;

  const menuRef = useRef<HTMLDivElement | null>(null);
  const isSidebar = variant === 'sidebar-dark' || variant === 'sidebar-light';
  const isCompact = variant === 'compact-dark' || variant === 'light';
  const isAvatar = variant === 'avatar-dark';
  const isPaper = variant === 'paper';

  useEffect(() => {
    if (!configured) {
      setIsAuthResolved(true);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        const sessionUser = data.session?.user ?? null;
        if (sessionUser) {
          cachedAuthUser = sessionUser;
          cachedAuthResolved = true;
          setUser(sessionUser);
          setIsModalOpen(false);
          setIsAuthResolved(true);
        }
        return supabase.auth.getUser();
      })
      .then((res) => {
        if (!mounted || !res) return;
        const verifiedUser = res.data.user ?? null;
        cachedAuthUser = verifiedUser;
        cachedAuthResolved = true;
        setUser(verifiedUser);
        if (verifiedUser) {
          setIsModalOpen(false);
        }
        setIsAuthResolved(true);
      })
      .catch(() => {
        if (mounted) {
          setIsAuthResolved(true);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const nextUser = session?.user ?? null;
      cachedAuthUser = nextUser;
      cachedAuthResolved = true;
      setUser(nextUser);
      if (nextUser) {
        setIsModalOpen(false);
      }
      setIsAuthResolved(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [configured]);

  // Close login dialog on Escape and lock body scroll while open
  useEffect(() => {
    if (!isModalOpen) return;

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

  // Close signed-in dropdown when clicking outside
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

  const handleOAuthSignIn = async (provider: OAuthProviderId) => {
    const label = PROVIDER_LABELS[provider];
    setAuthError(null);
    if (!configured) {
      setAuthError(`${label} sign-in is not configured in this local environment.`);
      return;
    }

    setLoadingProvider(provider);
    try {
      const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (sbUrl && sbKey) {
        const res = await fetch(`${sbUrl}/auth/v1/settings`, {
          headers: { apikey: sbKey },
        }).catch(() => null);
        if (res && res.ok) {
          const settings = (await res.json()) as {
            external?: Record<string, boolean>;
          };
          if (settings?.external?.[provider] === false) {
            setAuthError(
              `${label} Sign-In is not enabled in Supabase yet. Please enable ${label} in Supabase Authentication → Providers.`
            );
            setLoadingProvider(null);
            return;
          }
        }
      }

      const nextPath = `${window.location.pathname}${window.location.search}`;
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath || '/'
      )}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
          queryParams:
            provider === 'google' ? { prompt: 'select_account' } : undefined,
        },
      });

      if (error) {
        setAuthError(
          error.message || `Unable to start ${label} sign-in. Please try again.`
        );
        setLoadingProvider(null);
      }
    } catch {
      setAuthError(`Network error while connecting to ${label}. Please try again.`);
      setLoadingProvider(null);
    }
  };

  const handleSignOut = async () => {
    setIsMenuOpen(false);
    try {
      await supabase.auth.signOut();
      cachedAuthUser = null;
      cachedAuthResolved = true;
      setUser(null);
    } catch {
      // Ignore signout errors silently
    }
  };

  const displayName =
    (user?.user_metadata?.full_name as string | undefined) ||
    (user?.user_metadata?.name as string | undefined) ||
    user?.email?.split('@')[0] ||
    'Account';

  const handleSubtitle = user?.email
    ? `@${user.email.split('@')[0]}`
    : 'Synced learner';

  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || 'C';

  return (
    <>
      {user ? (
        <div
          ref={menuRef}
          className={`pointer-events-auto relative ${
            isSidebar ? 'w-full' : 'shrink-0'
          }`}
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
              <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                isPaper ? 'bg-[#FFFDF5] text-[#2C3848]' : 'bg-white text-[#040406]'
              }`}>
                {avatarInitial}
              </span>
              <span className="max-w-[110px] sm:max-w-[160px] truncate">
                {displayName}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 ${isPaper ? 'text-[#E5DEC9]' : 'text-[#8A909A]'}`} />
            </button>
          )}

          {isMenuOpen && (
            <div
              role="menu"
              className={`absolute ${
                isSidebar
                  ? 'left-0 bottom-full mb-2 w-full'
                  : 'right-0 mt-2 w-60'
              } rounded-xl bg-[#0B0B0F] border border-white/[0.14] shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] p-2 z-50 space-y-1.5`}
            >
              <div className="px-2.5 py-1.5 border-b border-white/[0.08]">
                <p className="text-xs font-semibold truncate text-white">
                  {displayName}
                </p>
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

      {/* Dark Login Modal */}
      {!user && isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="codexbase-login-title"
          className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            onClick={() => {
              if (!isLoading) {
                setIsModalOpen(false);
                setAuthError(null);
              }
            }}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-[#0B0B0F] border border-white/[0.14] shadow-[0_24px_60px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col items-start">
                <BrandMark className="h-12 w-auto shrink-0" />
                <span className="mt-0.5 pl-1 text-[9px] font-mono tracking-[0.14em] text-[#8A909A]">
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
                Sign in to save your track progress and continue seamlessly
                across web and mobile.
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

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleOAuthSignIn('google')}
                className="w-full min-h-[46px] rounded-xl bg-white hover:bg-[#E4E7EC] disabled:opacity-70 text-[#040406] font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 transition-colors cursor-pointer shadow-[0_8px_22px_rgba(255,255,255,0.12)]"
              >
                {loadingProvider === 'google' ? (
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

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleOAuthSignIn('github')}
                className="w-full min-h-[46px] rounded-xl bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.12] disabled:opacity-70 text-white font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                {loadingProvider === 'github' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting to GitHub...</span>
                  </>
                ) : (
                  <>
                    <GitHubGlyph />
                    <span>Continue with GitHub</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleOAuthSignIn('discord')}
                className="w-full min-h-[46px] rounded-xl bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.12] disabled:opacity-70 text-white font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 transition-colors cursor-pointer"
              >
                {loadingProvider === 'discord' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting to Discord...</span>
                  </>
                ) : (
                  <>
                    <DiscordGlyph />
                    <span>Continue with Discord</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-center text-[11px] font-mono text-[#8A909A]">
              Secured by CodeNapkin Auth
            </p>
          </div>
        </div>
      )}
    </>
  );
}
