import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif-display',
});

export const metadata: Metadata = {
  title: 'CodexBase — Beginner to Pro Software Engineering',
  description:
    'A practical 3-tier Software Engineering academy (Beginner, Intermediate, Pro) built so a Class 6 student can start from zero and grow to market-ready skills.',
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
