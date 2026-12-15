'use client';

import { useActiveThemeContext } from '@/context/ActiveThemeContext';

/**
 * Thin consumer hook backed by the single shared ActiveThemeProvider context.
 */
export function useActiveSectionTheme() {
  return useActiveThemeContext();
}
