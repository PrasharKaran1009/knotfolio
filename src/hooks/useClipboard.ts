'use client';

import { useState, useRef, useEffect, useCallback } from 'react';

export type ClipboardStatus = 'idle' | 'copied' | 'error';

/**
 * Reusable clipboard copy hook with legacy fallback, unmount timer cleanup,
 * and explicit error state so blocked clipboard permissions never fail silently.
 */
export function useClipboard(resetMs = 2000) {
  const [status, setStatus] = useState<ClipboardStatus>('idle');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const copy = useCallback(
    async (text: string, key = 'default'): Promise<boolean> => {
      clearTimer();
      let succeeded = false;

      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          succeeded = true;
        } catch {
          succeeded = false;
        }
      }

      if (!succeeded && typeof document !== 'undefined') {
        try {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          succeeded = document.execCommand('copy');
          document.body.removeChild(textarea);
        } catch {
          succeeded = false;
        }
      }

      setCopiedKey(key);
      setStatus(succeeded ? 'copied' : 'error');

      timerRef.current = setTimeout(() => {
        setStatus('idle');
        setCopiedKey(null);
        timerRef.current = null;
      }, resetMs);

      return succeeded;
    },
    [clearTimer, resetMs]
  );

  return { copy, copiedKey, status };
}
