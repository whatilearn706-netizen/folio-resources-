import { BEGINNER_LESSONS } from './beginnerLessons';
import { TRACKS } from './tracks';
import { Lesson, Track, TrackId } from './types';

export * from './types';
export { TRACKS, BEGINNER_LESSONS };

export function getTrackById(id: TrackId): Track | undefined {
  return TRACKS.find((track) => track.id === id);
}

export function getBeginnerLessonBySlug(slug: string): Lesson | undefined {
  return BEGINNER_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getLessonsForModule(moduleId: string): Lesson[] {
  return BEGINNER_LESSONS.filter((lesson) => lesson.moduleId === moduleId).sort(
    (a, b) => a.order - b.order
  );
}

export function getAdjacentBeginnerLessons(slug: string): {
  prev: Lesson | null;
  next: Lesson | null;
  index: number;
  total: number;
} {
  const index = BEGINNER_LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) {
    return { prev: null, next: null, index: -1, total: BEGINNER_LESSONS.length };
  }
  return {
    prev: index > 0 ? BEGINNER_LESSONS[index - 1] : null,
    next: index < BEGINNER_LESSONS.length - 1 ? BEGINNER_LESSONS[index + 1] : null,
    index,
    total: BEGINNER_LESSONS.length,
  };
}
