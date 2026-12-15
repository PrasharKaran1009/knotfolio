'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { DepthPageId } from '@/config/theme';
import { LazySceneMount } from '@/components/reusable';

const Page001Scene = dynamic(() => import('@/components/page001/Scene'), { ssr: false });
const Page002Scene = dynamic(() => import('@/components/page002/Scene'), { ssr: false });
const Page003Scene = dynamic(() => import('@/components/page003/Scene'), { ssr: false });
const Page004Scene = dynamic(() => import('@/components/page004/Scene'), { ssr: false });
const Page005Scene = dynamic(() => import('@/components/page005/Scene'), { ssr: false });
const Page006Scene = dynamic(() => import('@/components/page006/Scene'), { ssr: false });
const Page007Scene = dynamic(() => import('@/components/page007/Scene'), { ssr: false });

interface LazyDepthSceneProps {
  pageId: DepthPageId;
  color: string;
}

/**
 * Combines JS code-splitting (`next/dynamic`) with viewport-proximity mounting (`LazySceneMount`).
 * Each depth scene's JS chunk is downloaded and mounted only when within 1 viewport of screen.
 */
export default function LazyDepthScene({ pageId, color }: LazyDepthSceneProps) {
  return (
    <LazySceneMount>
      {pageId === 'intro' && <Page001Scene color={color} />}
      {pageId === 'foundations' && <Page002Scene color={color} />}
      {pageId === 'experience' && <Page003Scene color={color} />}
      {pageId === 'projects' && <Page004Scene color={color} />}
      {pageId === 'docs' && <Page005Scene color={color} />}
      {pageId === 'achievements' && <Page006Scene color={color} />}
      {pageId === 'contact' && <Page007Scene color={color} />}
    </LazySceneMount>
  );
}
