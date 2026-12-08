import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CHAKRAS, getChakraById } from '@/types/chakra';
import SectionRealmView from '@/components/SectionRealmView';

interface PageProps {
  params: Promise<{ chakra: string }>;
}

export function generateStaticParams() {
  return CHAKRAS.map((chakra) => ({ chakra: chakra.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { chakra: chakraId } = await params;
  const chakra = getChakraById(chakraId);

  if (!chakra) {
    return {
      title: 'Realm Not Found',
    };
  }

  return {
    title: `${chakra.name} — ${chakra.shortLabel}`,
    description: `${chakra.sectionTitle}. ${chakra.tagline}`,
  };
}

export default async function ChakraSectionPage({ params }: PageProps) {
  const { chakra: chakraId } = await params;
  const chakra = getChakraById(chakraId);

  if (!chakra) {
    notFound();
  }

  return <SectionRealmView chakra={chakra} />;
}
