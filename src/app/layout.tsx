import type { Metadata } from 'next';
import './globals.css';
import StarfieldBackdrop from '@/components/StarfieldBackdrop';
import SiteHeader from '@/components/SiteHeader';
import RightChakraTabs from '@/components/RightChakraTabs';
import { SITE_CONFIG, getSiteUrl } from '@/config/site';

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
    <html lang="en">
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cosmic-bg text-cosmic-text min-h-screen relative antialiased selection:bg-chakra-crown/30 selection:text-white font-sans overflow-x-hidden">
        {/* Lightweight Pure CSS Starfield Backdrop */}
        <StarfieldBackdrop />

        {/* Minimal Top Header (Brand + Ambient Audio) */}
        <SiteHeader />

        {/* Persistent Right-Side Vertical 7-Chakra Shortcut Tab Bar */}
        <RightChakraTabs />

        {/* Main Content Area */}
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
