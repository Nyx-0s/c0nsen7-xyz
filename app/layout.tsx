import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const TITLE = 'C0NSEN7 — Aryan Ahlawat';
const DESCRIPTION =
  'Systems fail. I identify where, why, and how to rebuild them. Cybersecurity, systems architecture, automation and research — Aryan Ahlawat.';
const SOCIAL_DESCRIPTION =
  'A classified system. Cybersecurity / Systems / Automation / Research.';

export const metadata: Metadata = {
  metadataBase: new URL('https://nyx.runs-on.dev'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    url: 'https://nyx.runs-on.dev',
    siteName: 'C0NSEN7',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'C0NSEN7 — Aryan Ahlawat. Systems fail. I identify where, why, and how to rebuild them.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [
      {
        url: '/og.png',
        alt: 'C0NSEN7 — Aryan Ahlawat. Systems fail. I identify where, why, and how to rebuild them.',
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
