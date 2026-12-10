import React from 'react';
import type { Metadata } from 'next';
import { RoadmapOverviewClient } from '@/components/RoadmapOverviewClient';

export const metadata: Metadata = {
  title: '4-Year Software Engineering Roadmap — CodexBase',
  description:
    'Beginner, Intermediate, and Pro curriculum covering 4 years of CS from Class 6 foundations to market-ready engineering.',
};

export default function RoadmapPage() {
  return <RoadmapOverviewClient />;
}
