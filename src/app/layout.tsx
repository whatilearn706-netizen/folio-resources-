import type { Metadata } from 'next';
import './globals.css';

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
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#050608] text-zinc-100 antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
