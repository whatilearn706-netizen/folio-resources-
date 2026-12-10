import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonPlayerClient } from '@/components/LessonPlayerClient';
import { BEGINNER_LESSONS, getBeginnerLessonBySlug } from '@/data/curriculum';

export function generateStaticParams() {
  return BEGINNER_LESSONS.map((lesson) => ({
    lessonSlug: lesson.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { lessonSlug: string };
}): Metadata {
  const lesson = getBeginnerLessonBySlug(params.lessonSlug);
  if (!lesson) {
    return { title: 'Lesson Not Found — CodexBase' };
  }
  return {
    title: `${lesson.title} — CodexBase Beginner Track`,
    description: lesson.tagline,
  };
}

export default function BeginnerLessonPage({
  params,
}: {
  params: { lessonSlug: string };
}) {
  const lesson = getBeginnerLessonBySlug(params.lessonSlug);
  if (!lesson) {
    notFound();
  }
  return <LessonPlayerClient lessonSlug={params.lessonSlug} />;
}
