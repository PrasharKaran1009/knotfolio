import type { Metadata } from 'next';
import './globals.css';
import { SITE_CONFIG, getSiteUrl } from '@/config/site';
import { ActiveThemeProvider } from '@/context/ActiveThemeContext';
import CursorOrangeTrail from '@/components/shared/CursorOrangeTrail';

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

const HERO_THEME_BOOT_SCRIPT = `(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}if(window.location.hash){history.replaceState(null,'',window.location.pathname+window.location.search);}window.scrollTo(0,0);var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());var hr=Number((p.find(function(x){return x.type==='hour';})||{}).value||10)%24;var mn=Number((p.find(function(x){return x.type==='minute';})||{}).value||0);var h=hr+mn/60;document.documentElement.dataset.heroMode=(h<5.5||h>=19.0)?'night':'day';}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#080808]" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HERO_THEME_BOOT_SCRIPT }} />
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
        <ActiveThemeProvider>
          <CursorOrangeTrail />
          <main className="relative z-10">{children}</main>
        </ActiveThemeProvider>
      </body>
    </html>
  );
}
