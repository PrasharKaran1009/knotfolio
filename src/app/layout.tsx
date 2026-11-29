import type { Metadata } from 'next';
import './globals.css';
import StarfieldCanvas from '@/components/StarfieldCanvas';
import TwoLanesHeader from '@/components/TwoLanesHeader';

export const metadata: Metadata = {
  title: 'Knotfolio — Karan (Knot) | Creative & Systems Engineer',
  description:
    'A universe of ideas, expressed through technology. Cosmic chakra journey and instantaneous engineering portfolio.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cosmic-bg text-cosmic-text min-h-screen relative antialiased selection:bg-chakra-crown/30 selection:text-white font-sans overflow-x-hidden">
        {/* Film grain noise overlay */}
        <div className="film-grain" />

        {/* 2D Canvas Starfield Backdrop */}
        <StarfieldCanvas />

        {/* Persistent Two Navigation Lanes Header */}
        <TwoLanesHeader />

        {/* Main Content Area */}
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
