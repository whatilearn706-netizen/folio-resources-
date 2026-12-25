'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ChevronDown,
  Eye,
  EyeOff,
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

let cachedAuthResolved = false;
let cachedAuthUser: User | null = null;

interface HeaderAuthMenuProps {
  variant?:
    | 'dark'
    | 'sidebar-dark'
    | 'compact-dark'
    | 'avatar-dark'
    | 'sidebar-light'
    | 'light';
}

/**
 * Authentication trigger & modal linked to CodeNapkin's Supabase Auth
 * (in-app Email/Password + Google OAuth via `/auth/callback`).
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
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const isSidebar = variant === 'sidebar-dark' || variant === 'sidebar-light';
  const isCompact = variant === 'compact-dark' || variant === 'light';
  const isAvatar = variant === 'avatar-dark';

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
        setAuthMessage(null);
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

  const handleEmailAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    setAuthMessage(null);

    if (!configured) {
      setAuthError('Sign-in is not configured in this local environment.');
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setAuthError('Please enter both your email and password.');
      return;
    }
    if (authMode === 'signup' && password.length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      if (authMode === 'signin') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (error) {
          setAuthError(
            error.message || 'Invalid email or password. Please try again.'
          );
        } else if (data.user) {
          cachedAuthUser = data.user;
          cachedAuthResolved = true;
          setUser(data.user);
          setPassword('');
          setIsModalOpen(false);
        }
      } else {
        const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
          `${window.location.pathname}${window.location.search}` || '/'
        )}`;
        const { data, error } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: fullName.trim() ? { full_name: fullName.trim() } : undefined,
          },
        });
        if (error) {
          setAuthError(
            error.message || 'Unable to create account. Please try again.'
          );
        } else if (data.session && data.user) {
          cachedAuthUser = data.user;
          cachedAuthResolved = true;
          setUser(data.user);
          setPassword('');
          setIsModalOpen(false);
        } else {
          setAuthMessage(
            'Account created! Check your email inbox to confirm your address, then sign in.'
          );
          setAuthMode('signin');
          setPassword('');
        }
      }
    } catch {
      setAuthError('Network error while contacting CodeNapkin Auth. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthMessage(null);
    if (!configured) {
      setAuthError('Google sign-in is not configured in this local environment.');
      return;
    }

    setIsLoading(true);
    try {
      const sbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const sbKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (sbUrl && sbKey) {
        const res = await fetch(`${sbUrl}/auth/v1/settings`, {
          headers: { apikey: sbKey },
        }).catch(() => null);
        if (res && res.ok) {
          const settings = (await res.json()) as {
            external?: { google?: boolean };
          };
          if (settings?.external?.google === false) {
            setAuthError(
              'Google Sign-In is not enabled in Supabase yet. Use Email & Password above, or enable Google in Supabase Authentication → Providers.'
            );
            setIsLoading(false);
            return;
          }
        }
      }

      const nextPath = `${window.location.pathname}${window.location.search}`;
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath || '/'
      )}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          queryParams: {
            prompt: 'select_account',
          },
        },
      });

      if (error) {
        setAuthError(
          error.message || 'Unable to start Google sign-in. Please try again.'
        );
        setIsLoading(false);
      }
    } catch {
      setAuthError('Network error while connecting to Google. Please try again.');
      setIsLoading(false);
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
              className="inline-flex items-center gap-2 rounded-full bg-[#0C0C11] hover:bg-[#15151C] border border-white/[0.12] px-3 py-1.5 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer"
            >
              <span className="w-6 h-6 rounded-full bg-white text-[#040406] text-xs font-bold flex items-center justify-center">
                {avatarInitial}
              </span>
              <span className="max-w-[110px] sm:max-w-[160px] truncate">
                {displayName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#8A909A]" />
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
            className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-white hover:bg-[#E4E7EC] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-[#040406] transition-colors cursor-pointer shrink-0"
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
                setAuthMessage(null);
              }
            }}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-sm rounded-2xl bg-[#0B0B0F] border border-white/[0.14] shadow-[0_24px_60px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] p-6 sm:p-7 space-y-5">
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
                  setAuthMessage(null);
                }}
                className="w-8 h-8 rounded-lg bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.1] text-[#8A909A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <h2
                id="codexbase-login-title"
                className="text-xl sm:text-2xl font-bold tracking-tight text-white"
              >
                Welcome to CodeNapkin
              </h2>
              <p className="text-sm leading-relaxed text-[#8A909A]">
                {authMode === 'signin'
                  ? 'Sign in right inside CodeNapkin to save your progress.'
                  : 'Create your free CodeNapkin account in seconds.'}
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-xl bg-[#14141B] border border-white/[0.08] p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setAuthError(null);
                  setAuthMessage(null);
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  authMode === 'signin'
                    ? 'bg-white text-[#040406]'
                    : 'text-[#8A909A] hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError(null);
                  setAuthMessage(null);
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-white text-[#040406]'
                    : 'text-[#8A909A] hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200 leading-relaxed"
              >
                {authError}
              </div>
            )}

            {authMessage && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200 leading-relaxed"
              >
                {authMessage}
              </div>
            )}

            <form onSubmit={handleEmailAuth} className="space-y-3">
              {authMode === 'signup' && (
                <div className="space-y-1">
                  <label
                    htmlFor="codenapkin-auth-name"
                    className="block text-[11px] font-medium text-[#A3A9B3]"
                  >
                    Full name
                  </label>
                  <input
                    id="codenapkin-auth-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#14141B] border border-white/[0.1] focus:border-white/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#5F6672] focus:outline-none transition-colors"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label
                  htmlFor="codenapkin-auth-email"
                  className="block text-[11px] font-medium text-[#A3A9B3]"
                >
                  Email
                </label>
                <input
                  id="codenapkin-auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#14141B] border border-white/[0.1] focus:border-white/35 px-3.5 py-2.5 text-sm text-white placeholder:text-[#5F6672] focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="codenapkin-auth-password"
                  className="block text-[11px] font-medium text-[#A3A9B3]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="codenapkin-auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={authMode === 'signup' ? 6 : undefined}
                    autoComplete={
                      authMode === 'signin'
                        ? 'current-password'
                        : 'new-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      authMode === 'signup'
                        ? 'At least 6 characters'
                        : 'Your password'
                    }
                    className="w-full rounded-xl bg-[#14141B] border border-white/[0.1] focus:border-white/35 pl-3.5 pr-10 py-2.5 text-sm text-white placeholder:text-[#5F6672] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#8A909A] hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full min-h-[44px] rounded-xl bg-white hover:bg-[#E4E7EC] disabled:opacity-70 text-[#040406] font-semibold text-sm px-5 py-2.5 flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-[0_8px_22px_rgba(255,255,255,0.12)]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      {authMode === 'signin'
                        ? 'Signing in...'
                        : 'Creating account...'}
                    </span>
                  </>
                ) : (
                  <span>
                    {authMode === 'signin' ? 'Sign In' : 'Create Account'}
                  </span>
                )}
              </button>
            </form>

            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-white/[0.1]" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#6D7480]">
                or
              </span>
              <span className="h-px flex-1 bg-white/[0.1]" />
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="w-full min-h-[44px] rounded-xl bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.12] disabled:opacity-70 text-white font-medium text-sm px-5 py-2.5 flex items-center justify-center gap-3 transition-colors cursor-pointer"
            >
              <GoogleGlyph />
              <span>Continue with Google</span>
            </button>

            <p className="text-center text-[11px] font-mono text-[#8A909A]">
              Secured by CodeNapkin Auth
            </p>
          </div>
        </div>
      )}
    </>
  );
}
