import { notFound, redirect } from 'next/navigation';
import { DEPTH_PAGES, getDepthPageById } from '@/config/theme';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DEPTH_PAGES.map((page) => ({ slug: page.id }));
}

/**
 * Redirects /section/[slug] bookmarks directly to their corresponding single-page anchor.
 */
export default async function SectionRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getDepthPageById(slug);

  if (!page) {
    notFound();
  }

  redirect(`/${page.anchor}`);
}
