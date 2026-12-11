'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { ChevronDown, Loader2, LogOut, X } from 'lucide-react';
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

/**
 * Top-right authentication trigger & modal linked to Supabase Google OAuth
 * via `/auth/callback`. Degrades gracefully if offline or not yet configured.
 */
export function HeaderAuthMenu() {
  const [user, setUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    if (!configured) return;

    let mounted = true;
    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (mounted) {
          setUser(data.user ?? null);
        }
      })
      .catch(() => {
        // Keep clean signed-out UI on transient auth fetch errors
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
      }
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

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    if (!configured) {
      setAuthError('Google sign-in is not configured in this local environment.');
      return;
    }

    setIsLoading(true);
    try {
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
        setAuthError(error.message || 'Unable to start Google sign-in. Please try again.');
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

  const avatarInitial = displayName.trim().charAt(0).toUpperCase() || 'C';

  return (
    <>
      {user ? (
        <div ref={menuRef} className="pointer-events-auto relative shrink-0">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0D12]/85 hover:bg-[#131823] border border-white/20 px-3 py-1.5 text-xs sm:text-sm font-medium text-white backdrop-blur-md transition-all cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-sky-400/20 border border-sky-400/50 text-sky-200 text-xs font-semibold flex items-center justify-center">
              {avatarInitial}
            </span>
            <span className="max-w-[110px] sm:max-w-[160px] truncate">{displayName}</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
          </button>

          {isMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-60 rounded-2xl border border-white/15 bg-[#0B0E15]/95 backdrop-blur-xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 space-y-2.5"
            >
              <div className="px-2 py-1 border-b border-white/[0.08]">
                <p className="text-xs font-semibold text-white truncate">{displayName}</p>
                {user.email && (
                  <p className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
                    {user.email}
                  </p>
                )}
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setAuthError(null);
            setIsModalOpen(true);
          }}
          className="pointer-events-auto inline-flex items-center justify-center rounded-full bg-[#0B0D12]/80 hover:bg-[#141925] border border-white/20 hover:border-white/40 px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.45)] transition-all cursor-pointer shrink-0"
        >
          Login
        </button>
      )}

      {/* Login Modal */}
      {isModalOpen && (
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
          <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/[0.14] bg-[#0B0E15] p-6 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.9)] space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <BrandMark className="w-8 h-8 shrink-0" />
                <div className="flex flex-col leading-tight">
                  <span className="text-base font-bold tracking-tight text-white">
                    CodexBase
                  </span>
                  <span className="text-[10px] font-mono tracking-wide text-zinc-400">
                    Built by Kollabrix
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close login dialog"
                onClick={() => {
                  setIsModalOpen(false);
                  setAuthError(null);
                }}
                className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <h2
                id="codexbase-login-title"
                className="text-xl sm:text-2xl font-bold tracking-tight text-white"
              >
                Welcome to CodexBase
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Sign in with Google to save your track progress and continue seamlessly across web and mobile.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200 leading-relaxed"
              >
                {authError}
              </div>
            )}

            <button
              type="button"
              disabled={isLoading}
              onClick={handleGoogleSignIn}
              className="w-full min-h-[46px] rounded-full bg-white hover:bg-zinc-100 disabled:opacity-70 text-[#050608] font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 shadow-[0_8px_28px_rgba(255,255,255,0.12)] transition-all cursor-pointer"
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

            <p className="text-center text-[11px] font-mono text-zinc-400">
              Secured by Kollabrix Auth
            </p>
          </div>
        </div>
      )}
    </>
  );
}
