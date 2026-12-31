import React from 'react';
import type { Metadata } from 'next';
import { BonsaiHome } from '@/components/home/BonsaiHome';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://codenapkin.com').replace(/\/$/, '');

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'CodeNapkin',
      alternateName: ['codenapkin.com', 'CodeNapkin Academy'],
      url: `${SITE_URL}/`,
      description:
        'A practical 3-tier Software Engineering academy (Beginner, Intermediate, Mastery) built so anyone can start from zero and grow to market-ready skills.',
    },
    {
      '@type': 'Organization',
      name: 'CodeNapkin',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BonsaiHome />
    </>
  );
}
