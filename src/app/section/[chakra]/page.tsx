import { notFound, redirect } from 'next/navigation';
import { CHAKRAS, getChakraById } from '@/types/chakra';

interface PageProps {
  params: Promise<{ chakra: string }>;
}

export function generateStaticParams() {
  return CHAKRAS.map((chakra) => ({ chakra: chakra.id }));
}

/**
 * Preserves backward compatibility for legacy /section/[chakra] bookmarks by
 * redirecting valid slugs directly to their corresponding single-page anchor.
 */
export default async function ChakraSectionRedirectPage({ params }: PageProps) {
  const { chakra: chakraId } = await params;
  const chakra = getChakraById(chakraId);

  if (!chakra) {
    notFound();
  }

  redirect(`/${chakra.anchor}`);
}
