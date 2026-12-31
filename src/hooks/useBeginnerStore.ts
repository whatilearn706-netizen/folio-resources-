'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  type CourseLanguageId,
  getCourseModules,
} from '@/data/beginnerCurriculum';
import {
  deleteCloudSnippet,
  getSignedInUserId,
  loadBeginnerCloudState,
  replaceCloudPlanner,
  updateProfileRewards,
  upsertCloudSnippet,
  upsertTrackProgress,
} from '@/lib/codenapkinSync';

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
  const userIdRef = useRef<string | null>(null);
  const cloudReadyRef = useRef(false);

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

    let cancelled = false;
    void (async () => {
      const uid = await getSignedInUserId();
      if (!uid || cancelled) return;
      userIdRef.current = uid;
      const cloud = await loadBeginnerCloudState(uid);
      if (!cloud || cancelled) {
        cloudReadyRef.current = true;
        return;
      }

      setState((prev) => {
        const completedSet = new Set(prev.completedCheckpoints);
        const solvedSet = new Set(prev.solvedProblems);
        const externalSet = new Set(prev.solvedExternal);
        const struggledSet = new Set(prev.struggledTopics);

        cloud.progress.forEach((row) => {
          row.completed_chapters.forEach((id) => completedSet.add(id));
          row.solved_drills.forEach((id) => solvedSet.add(id));
          row.solved_external.forEach((id) => externalSet.add(id));
          row.struggled_topics.forEach((id) => struggledSet.add(id));
        });

        const mergedSnippets: SavedSnippet[] =
          cloud.snippets.length > 0
            ? cloud.snippets.map((row) => ({
                id: `${row.track_id}::${row.filename}`,
                language: row.track_id,
                title: row.filename,
                topicId: row.topic_id ?? null,
                code: row.code,
                updatedAt: row.updated_at,
              }))
            : prev.savedSnippets;

        const mergedPlanner: PlannerItem[] =
          cloud.planner.length > 0
            ? cloud.planner.map((row) => ({
                id: row.id,
                language: row.track_id,
                dayOfWeek: row.day_of_week,
                scheduledTime: row.scheduled_time,
                title: row.title,
                durationMin: row.duration_min,
                isRecall: row.is_recall,
                completed: row.completed,
                topicId: row.topic_id ?? undefined,
              }))
            : prev.plannerItems;

        return {
          ...prev,
          focusMode: cloud.focusMode ?? prev.focusMode,
          dailyStudyTime: cloud.dailyStudyTime ?? prev.dailyStudyTime,
          completedCheckpoints: Array.from(completedSet),
          solvedProblems: Array.from(solvedSet),
          solvedExternal: Array.from(externalSet),
          struggledTopics: Array.from(struggledSet),
          savedSnippets: mergedSnippets,
          plannerItems: mergedPlanner,
        };
      });

      cloudReadyRef.current = true;
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state, hydrated]);

  // Debounced cloud sync for authenticated learners (zero impact for signed-out guests)
  useEffect(() => {
    if (!hydrated || !cloudReadyRef.current || !userIdRef.current) return;
    const uid = userIdRef.current;
    const timer = window.setTimeout(() => {
      void updateProfileRewards(uid, {
        focus_mode: state.focusMode,
        daily_study_time: state.dailyStudyTime,
      });

      const TRACK_TOKENS: Record<CourseLanguageId, string> = {
        java: 'java',
        python: 'py',
        html: 'html',
        css: 'css',
        javascript: 'js',
        react: 'react',
        sql: 'sql',
        mysql: 'mysql',
        excel: 'excel',
        cpp: 'cpp',
        c: 'c',
      };
      const matchesTrack = (id: string, trackId: CourseLanguageId): boolean => {
        const tok = TRACK_TOKENS[trackId];
        return (
          id.startsWith(`${tok}-`) ||
          id.startsWith(`${trackId}-`) ||
          id.startsWith(`cp-${tok}-`) ||
          id.startsWith(`mt-${tok}-`) ||
          id.startsWith(`prob-${tok}-`) ||
          id.startsWith(`ext-${tok}-`)
        );
      };

      (Object.keys(TRACK_TOKENS) as CourseLanguageId[]).forEach((trackId) => {
        const completed = state.completedCheckpoints.filter((id) => matchesTrack(id, trackId));
        const solved = state.solvedProblems.filter((id) => matchesTrack(id, trackId));
        const external = state.solvedExternal.filter((id) => matchesTrack(id, trackId));
        const struggled = state.struggledTopics.filter((id) => matchesTrack(id, trackId));
        if (completed.length || solved.length || external.length || struggled.length) {
          void upsertTrackProgress(uid, trackId, {
            completed_chapters: completed,
            watched_videos: [],
            solved_drills: solved,
            solved_external: external,
            struggled_topics: struggled,
          });
        }
      });

      void replaceCloudPlanner(
        uid,
        state.plannerItems.map((item) => ({
          track_id: item.language,
          day_of_week: item.dayOfWeek,
          scheduled_time: item.scheduledTime,
          title: item.title,
          duration_min: item.durationMin,
          is_recall: item.isRecall,
          completed: item.completed,
          topic_id: item.topicId ?? null,
        }))
      );
    }, 900);

    return () => window.clearTimeout(timer);
  }, [
    hydrated,
    state.focusMode,
    state.dailyStudyTime,
    state.completedCheckpoints,
    state.solvedProblems,
    state.solvedExternal,
    state.struggledTopics,
    state.plannerItems,
  ]);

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
    if (userIdRef.current) {
      void upsertCloudSnippet(userIdRef.current, {
        track_id: full.language,
        filename: full.title,
        topic_id: full.topicId,
        code: full.code,
      });
    }
    return full;
  }, []);

  const deleteSnippet = useCallback((id: string) => {
    setState((prev) => {
      const target = prev.savedSnippets.find((s) => s.id === id);
      if (target && userIdRef.current) {
        void deleteCloudSnippet(userIdRef.current, target.language, target.title);
      }
      return {
        ...prev,
        savedSnippets: prev.savedSnippets.filter((s) => s.id !== id),
      };
    });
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
