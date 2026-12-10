import React from 'react';
import type { Metadata } from 'next';
import { PlaygroundClient } from '@/components/PlaygroundClient';

export const metadata: Metadata = {
  title: 'JS Playground — CodexBase',
  description:
    'Interactive browser JavaScript sandbox with starter templates and a quick syntax cheat sheet.',
};

export default function PlaygroundPage() {
  return <PlaygroundClient />;
}
