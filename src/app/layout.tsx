import type { Metadata, Viewport } from 'next';
import {
  IBM_Plex_Mono,
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-space',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-code-minimal',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mono',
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
  themeColor: '#040406',
};

export const metadata: Metadata = {
  title: 'CodeNapkin — From Scratch to Skills | Built by Kollabrix',
  description:
    'A calm, distraction-free software engineering academy (Beginner, Intermediate, Mastery) built so anyone can start from zero and grow to market-ready skills.',
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      'Nip0S24l9-HxIGHXhqpB3rERUxLZfqt13oilx1UjlHY',
  },
  openGraph: {
    title: 'CodeNapkin — From Scratch to Skills | Built by Kollabrix',
    description:
      'Replace hundreds of scattered playlists with one calm digital notebook: chapters, videos, notes, practice, and a built-in compiler.',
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
      className={`dark ${plusJakarta.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${jetBrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <body className="m-0 p-0 w-full min-h-[100dvh] overflow-x-clip bg-[#040406] font-sans text-[#F5F6F8] antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
