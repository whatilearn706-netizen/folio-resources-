import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif-display',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050608',
};

export const metadata: Metadata = {
  title: 'CodexBase — Beginner to Mastery Software Engineering',
  description:
    'A practical 3-tier Software Engineering academy (Beginner, Intermediate, Mastery) built so anyone can start from zero and grow to market-ready skills.',
  openGraph: {
    title: 'CodexBase — From Scratch to Skills',
    description:
      'Explore Beginner, Intermediate, and Mastery engineering tracks, core languages, and hands-on practice.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${playfairDisplay.variable}`}
    >
      <body className="min-h-screen bg-[#050608] font-sans text-zinc-100 antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
