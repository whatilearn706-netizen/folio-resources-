import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodexBase — Built by Kollabrix',
  description: 'Structured CS roadmaps, interactive study planners, boilerplate starter kits, and verified student developer perks.',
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
