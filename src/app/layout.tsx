import type { Metadata } from 'next';
import './globals.css';
import { SITE_CONFIG, getSiteUrl } from '@/config/site';
import CursorOrangeTrail from '@/components/CursorOrangeTrail';

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.author }],
  openGraph: {
    type: 'website',
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#080808]">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Runtime stylesheet preserves offline/sandboxed builds (see docs/DESIGN_DECISIONS.md DD-06) */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian-bg text-ivory min-h-screen relative antialiased selection:bg-accent/30 selection:text-ivory font-sans">
        <CursorOrangeTrail />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
