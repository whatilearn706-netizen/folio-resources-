import React from 'react';
import type { Metadata } from 'next';
import { BeginnerRoadmapClient } from '@/components/BeginnerRoadmapClient';

export const metadata: Metadata = {
  title: 'Beginner Track — CodexBase',
  description:
    'Start from zero with intuitive everyday analogies, visual labs, and live JavaScript coding challenges.',
};

export default function BeginnerTrackPage() {
  return <BeginnerRoadmapClient />;
}
