'use client';

import { useCallback, useEffect, useState } from 'react';
import { DepthMode, LearnerProgress } from '@/data/curriculum';
import { isSupabaseConfigured } from '@/lib/supabase/isConfigured';

const STORAGE_KEY = 'codexbase_learner_progress_v1';

const DEFAULT_PROGRESS: LearnerProgress = {
  completedLessons: [],
  solvedChallenges: [],
  passedQuizzes: [],
  depthMode: 'simple',
  lastLessonSlug: null,
  xp: 0,
  updatedAt: '',
};

function loadStoredProgress(): LearnerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
      passedQuizzes: Array.isArray(parsed.passedQuizzes) ? parsed.passedQuizzes : [],
      depthMode: parsed.depthMode === 'engineer' ? 'engineer' : 'simple',
      lastLessonSlug: typeof parsed.lastLessonSlug === 'string' ? parsed.lastLessonSlug : null,
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveStoredProgress(next: LearnerProgress) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('codexbase-progress-updated'));
  } catch {
    // Ignore storage quota or private browsing write errors
  }
}

export function useLearnerProgress() {
  const [progress, setProgress] = useState<LearnerProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  const isCloudReady = isSupabaseConfigured();

  useEffect(() => {
    setProgress(loadStoredProgress());
    setHydrated(true);

    const onSync = () => {
      setProgress(loadStoredProgress());
    };
    window.addEventListener('storage', onSync);
    window.addEventListener('codexbase-progress-updated', onSync);
    return () => {
      window.removeEventListener('storage', onSync);
      window.removeEventListener('codexbase-progress-updated', onSync);
    };
  }, []);

  const updateProgress = useCallback((updater: (prev: LearnerProgress) => LearnerProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const stamped: LearnerProgress = {
        ...next,
        updatedAt: new Date().toISOString(),
      };
      saveStoredProgress(stamped);
      return stamped;
    });
  }, []);

  const markLessonComplete = useCallback(
    (lessonId: string, xp: number) => {
      updateProgress((prev) => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        return {
          ...prev,
          completedLessons: [...prev.completedLessons, lessonId],
          xp: prev.xp + xp,
        };
      });
    },
    [updateProgress]
  );

  const markChallengeSolved = useCallback(
    (lessonId: string, bonusXp = 25) => {
      updateProgress((prev) => {
        if (prev.solvedChallenges.includes(lessonId)) return prev;
        return {
          ...prev,
          solvedChallenges: [...prev.solvedChallenges, lessonId],
          xp: prev.xp + bonusXp,
        };
      });
    },
    [updateProgress]
  );

  const markQuizPassed = useCallback(
    (lessonId: string, bonusXp = 15) => {
      updateProgress((prev) => {
        if (prev.passedQuizzes.includes(lessonId)) return prev;
        return {
          ...prev,
          passedQuizzes: [...prev.passedQuizzes, lessonId],
          xp: prev.xp + bonusXp,
        };
      });
    },
    [updateProgress]
  );

  const setDepthMode = useCallback(
    (depthMode: DepthMode) => {
      updateProgress((prev) => {
        if (prev.depthMode === depthMode) return prev;
        return { ...prev, depthMode };
      });
    },
    [updateProgress]
  );

  const setLastLesson = useCallback(
    (lastLessonSlug: string) => {
      updateProgress((prev) => {
        if (prev.lastLessonSlug === lastLessonSlug) return prev;
        return { ...prev, lastLessonSlug };
      });
    },
    [updateProgress]
  );

  const resetProgress = useCallback(() => {
    const fresh: LearnerProgress = {
      ...DEFAULT_PROGRESS,
      updatedAt: new Date().toISOString(),
    };
    setProgress(fresh);
    saveStoredProgress(fresh);
  }, []);

  return {
    progress,
    hydrated,
    isCloudReady,
    markLessonComplete,
    markChallengeSolved,
    markQuizPassed,
    setDepthMode,
    setLastLesson,
    resetProgress,
  };
}
