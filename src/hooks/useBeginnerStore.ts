'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  type CourseLanguageId,
  getCourseModules,
} from '@/data/beginnerCurriculum';

export interface SavedSnippet {
  id: string;
  language: CourseLanguageId;
  title: string;
  topicId: string | null;
  code: string;
  updatedAt: string;
}

export interface PlannerItem {
  id: string;
  language: CourseLanguageId;
  dayOfWeek: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  scheduledTime: string;
  title: string;
  durationMin: number;
  isRecall: boolean;
  completed: boolean;
  topicId?: string;
}

interface PersistedBeginnerState {
  focusMode: boolean;
  dailyStudyTime: string;
  completedCheckpoints: string[];
  solvedProblems: string[];
  solvedExternal: string[];
  struggledTopics: string[];
  savedSnippets: SavedSnippet[];
  plannerItems: PlannerItem[];
  activityByDate: Record<string, number>;
  waitlistTracks: string[];
}

const STORAGE_KEY = 'codexbase_beginner_hub_v1';

function todayKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_SNIPPETS: SavedSnippet[] = [];
const DEFAULT_PLANNER: PlannerItem[] = [];

const INITIAL_STATE: PersistedBeginnerState = {
  focusMode: true,
  dailyStudyTime: '19:00',
  completedCheckpoints: [],
  solvedProblems: [],
  solvedExternal: [],
  struggledTopics: [],
  savedSnippets: DEFAULT_SNIPPETS,
  plannerItems: DEFAULT_PLANNER,
  activityByDate: {},
  waitlistTracks: [],
};

export function useBeginnerStore() {
  const [state, setState] = useState<PersistedBeginnerState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedBeginnerState>;
        setState({
          ...INITIAL_STATE,
          ...parsed,
          savedSnippets: parsed.savedSnippets || DEFAULT_SNIPPETS,
          plannerItems: parsed.plannerItems || DEFAULT_PLANNER,
          activityByDate: parsed.activityByDate || INITIAL_STATE.activityByDate,
          waitlistTracks: parsed.waitlistTracks || [],
        });
      }
    } catch {
      // Fall back cleanly to initial state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state, hydrated]);

  const bumpTodayActivity = useCallback((points = 1) => {
    const key = todayKey(0);
    setState((prev) => ({
      ...prev,
      activityByDate: {
        ...prev.activityByDate,
        [key]: (prev.activityByDate[key] || 0) + points,
      },
    }));
  }, []);

  const setFocusMode = useCallback((focusMode: boolean) => {
    setState((prev) => ({ ...prev, focusMode }));
  }, []);

  const setDailyStudyTime = useCallback((dailyStudyTime: string) => {
    setState((prev) => ({ ...prev, dailyStudyTime }));
  }, []);

  const markCheckpointComplete = useCallback((checkpointId: string) => {
    setState((prev) => {
      if (prev.completedCheckpoints.includes(checkpointId)) return prev;
      const key = todayKey(0);
      return {
        ...prev,
        completedCheckpoints: [...prev.completedCheckpoints, checkpointId],
        activityByDate: {
          ...prev.activityByDate,
          [key]: (prev.activityByDate[key] || 0) + 2,
        },
      };
    });
  }, []);

  const toggleCheckpointComplete = useCallback((checkpointId: string) => {
    setState((prev) => {
      const exists = prev.completedCheckpoints.includes(checkpointId);
      if (exists) {
        return {
          ...prev,
          completedCheckpoints: prev.completedCheckpoints.filter(
            (id) => id !== checkpointId
          ),
        };
      }
      const key = todayKey(0);
      return {
        ...prev,
        completedCheckpoints: [...prev.completedCheckpoints, checkpointId],
        activityByDate: {
          ...prev.activityByDate,
          [key]: (prev.activityByDate[key] || 0) + 2,
        },
      };
    });
  }, []);

  const markProblemSolved = useCallback(
    (problemId: string, topicId: string, struggled: boolean) => {
      setState((prev) => {
        const already = prev.solvedProblems.includes(problemId);
        const key = todayKey(0);
        const nextStruggled =
          struggled && !prev.struggledTopics.includes(topicId)
            ? [...prev.struggledTopics, topicId]
            : prev.struggledTopics;
        return {
          ...prev,
          solvedProblems: already ? prev.solvedProblems : [...prev.solvedProblems, problemId],
          struggledTopics: nextStruggled,
          activityByDate: {
            ...prev.activityByDate,
            [key]: (prev.activityByDate[key] || 0) + (already ? 1 : 3),
          },
        };
      });
    },
    []
  );

  const toggleExternalSolved = useCallback((externalId: string) => {
    setState((prev) => {
      const exists = prev.solvedExternal.includes(externalId);
      const key = todayKey(0);
      return {
        ...prev,
        solvedExternal: exists
          ? prev.solvedExternal.filter((id) => id !== externalId)
          : [...prev.solvedExternal, externalId],
        activityByDate: exists
          ? prev.activityByDate
          : { ...prev.activityByDate, [key]: (prev.activityByDate[key] || 0) + 2 },
      };
    });
  }, []);

  const saveSnippet = useCallback((snippet: Omit<SavedSnippet, 'updatedAt'>) => {
    const full: SavedSnippet = { ...snippet, updatedAt: new Date().toISOString() };
    setState((prev) => {
      const exists = prev.savedSnippets.some((s) => s.id === full.id);
      const next = exists
        ? prev.savedSnippets.map((s) => (s.id === full.id ? full : s))
        : [full, ...prev.savedSnippets];
      const key = todayKey(0);
      return {
        ...prev,
        savedSnippets: next,
        activityByDate: {
          ...prev.activityByDate,
          [key]: (prev.activityByDate[key] || 0) + 1,
        },
      };
    });
    return full;
  }, []);

  const deleteSnippet = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedSnippets: prev.savedSnippets.filter((s) => s.id !== id),
    }));
  }, []);

  const addPlannerItem = useCallback((item: Omit<PlannerItem, 'id'>) => {
    const full: PlannerItem = { ...item, id: `plan-${Date.now()}` };
    setState((prev) => ({
      ...prev,
      plannerItems: [...prev.plannerItems, full],
    }));
  }, []);

  const updatePlannerItem = useCallback(
    (id: string, patch: Partial<Omit<PlannerItem, 'id'>>) => {
      setState((prev) => ({
        ...prev,
        plannerItems: prev.plannerItems.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }));
    },
    []
  );

  const togglePlannerItem = useCallback((id: string) => {
    setState((prev) => {
      const key = todayKey(0);
      let becameDone = false;
      const next = prev.plannerItems.map((item) => {
        if (item.id !== id) return item;
        becameDone = !item.completed;
        return { ...item, completed: becameDone };
      });
      return {
        ...prev,
        plannerItems: next,
        activityByDate: becameDone
          ? { ...prev.activityByDate, [key]: (prev.activityByDate[key] || 0) + 2 }
          : prev.activityByDate,
      };
    });
  }, []);

  const deletePlannerItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      plannerItems: prev.plannerItems.filter((item) => item.id !== id),
    }));
  }, []);

  const generateSpacedRecall = useCallback(
    (language: CourseLanguageId) => {
      const modules = getCourseModules(language);
      const candidate =
        modules.find((m) => state.struggledTopics.includes(m.id)) || modules[0];
      if (!candidate) return;
      const days: PlannerItem['dayOfWeek'][] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const todayDay = days[new Date().getDay()];
      addPlannerItem({
        language,
        dayOfWeek: todayDay,
        scheduledTime: state.dailyStudyTime,
        title: `Quick Recall: ${candidate.title} (5-min retention drill)`,
        durationMin: 10,
        isRecall: true,
        completed: false,
        topicId: candidate.id,
      });
    },
    [addPlannerItem, state.dailyStudyTime, state.struggledTopics]
  );

  const toggleWaitlistTrack = useCallback((trackId: string) => {
    setState((prev) => {
      const exists = prev.waitlistTracks.includes(trackId);
      return {
        ...prev,
        waitlistTracks: exists
          ? prev.waitlistTracks.filter((id) => id !== trackId)
          : [...prev.waitlistTracks, trackId],
      };
    });
  }, []);

  const currentStreak = useMemo(() => {
    let streak = 0;
    const todayVal = state.activityByDate[todayKey(0)] || 0;
    let offset = todayVal > 0 ? 0 : -1;
    while (offset >= -90) {
      if ((state.activityByDate[todayKey(offset)] || 0) > 0) {
        streak++;
        offset--;
      } else {
        break;
      }
    }
    return streak;
  }, [state.activityByDate]);

  return {
    state,
    hydrated,
    currentStreak,
    bumpTodayActivity,
    setFocusMode,
    setDailyStudyTime,
    markCheckpointComplete,
    toggleCheckpointComplete,
    markProblemSolved,
    toggleExternalSolved,
    saveSnippet,
    deleteSnippet,
    addPlannerItem,
    updatePlannerItem,
    togglePlannerItem,
    deletePlannerItem,
    generateSpacedRecall,
    toggleWaitlistTrack,
  };
}
