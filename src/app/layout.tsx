import type { Metadata, Viewport } from 'next';
import {
  Caveat,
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

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-hand',
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://codenapkin.com').replace(/\/$/, '');
const SITE_TITLE = 'CodeNapkin — Learn Coding Free: Notes, Practice & Compiler';
const SITE_DESCRIPTION =
  'Learn coding from scratch with structured roadmaps, simple notes, curated videos, practice drills & a free online compiler for Python, Java, C++, SQL & Web.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#040406',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'CodeNapkin',
  title: {
    default: SITE_TITLE,
    template: '%s',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'learn coding',
    'learn programming for beginners',
    'free online compiler',
    'coding notes',
    'coding practice',
    'programming roadmap',
    'Python tutorial',
    'Java tutorial',
    'C++ tutorial',
    'C programming',
    'HTML CSS JavaScript',
    'React tutorial',
    'SQL tutorial',
    'MySQL',
    'Excel',
    'CodeNapkin',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      'Uj0Ue9lXavhx2znmUm-St-eDz9vznv6yMg8fQPTFZig',
  },
  openGraph: {
    siteName: 'CodeNapkin',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/icon-512.png',
        width: 512,
        height: 512,
        alt: 'CodeNapkin logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/icon-512.png'],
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
      style={{ '--font-cherry': "'Cherry Bomb One', system-ui, sans-serif" } as React.CSSProperties}
      className={`dark ${plusJakarta.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${jetBrainsMono.variable} ${playfairDisplay.variable} ${caveat.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cherry+Bomb+One&display=swap"
        />
      </head>
      <body className="m-0 p-0 w-full min-h-[100dvh] overflow-x-clip bg-[#040406] font-sans text-[#F5F6F8] antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
