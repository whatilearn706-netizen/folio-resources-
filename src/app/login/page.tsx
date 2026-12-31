'use client';

import React, { useEffect, useState } from 'react';
import { LoginShowcase } from '@/components/auth/LoginShowcase';

export default function LoginPage() {
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: unknown; providers?: { google?: boolean } } | null) => {
        if (!mounted || !data) return;
        if (data.user) {
          window.location.href = '/beginner';
          return;
        }
        setGoogleEnabled(Boolean(data.providers?.google));
      })
      .catch(() => {
        // Ignore network errors silently; button shows clear message if clicked
      });

    const errParam = new URLSearchParams(window.location.search).get('authError');
    if (errParam) {
      setAuthError(
        errParam === 'google_not_configured'
          ? 'Google Sign-In keys are not configured on the server yet.'
          : 'Google sign-in could not be completed. Please try again.'
      );
    }

    return () => {
      mounted = false;
    };
  }, []);

  const handleGoogleSignIn = () => {
    setAuthError(null);
    if (!googleEnabled) {
      setAuthError('Google Sign-In is not configured on this server yet.');
      return;
    }
    setIsLoading(true);
    const params = new URLSearchParams(window.location.search);
    const nextPath = params.get('next') || '/beginner';
    window.location.href = `/api/auth/google?next=${encodeURIComponent(nextPath)}`;
  };

  return (
    <LoginShowcase
      mode="page"
      isLoading={isLoading}
      authError={authError}
      onGoogleSignIn={handleGoogleSignIn}
    />
  );
}
