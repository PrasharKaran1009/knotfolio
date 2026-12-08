'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, AlertCircle } from 'lucide-react';

type AudioStatus = 'off' | 'on' | 'unsupported';

export default function AudioToggle() {
  const [status, setStatus] = useState<AudioStatus>('off');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearStopTimer = () => {
    if (stopTimerRef.current) {
      clearTimeout(stopTimerRef.current);
      stopTimerRef.current = null;
    }
  };

  const startAudio = () => {
    clearStopTimer();
    try {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => undefined);
        audioCtxRef.current = null;
      }

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtx) {
        setStatus('unsupported');
        return;
      }

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {
          if (audioCtxRef.current === ctx) {
            ctx.close().catch(() => undefined);
            audioCtxRef.current = null;
            gainNodeRef.current = null;
            osc1Ref.current = null;
            osc2Ref.current = null;
            setStatus('unsupported');
          }
        });
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.5);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(216, ctx.currentTime);
      osc1.connect(masterGain);
      osc1.start();
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(432, ctx.currentTime);
      osc2.connect(masterGain);
      osc2.start();
      osc2Ref.current = osc2;

      setStatus('on');
    } catch {
      setStatus('unsupported');
    }
  };

  const stopAudio = () => {
    clearStopTimer();
    setStatus('off');
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const osc1 = osc1Ref.current;
      const osc2 = osc2Ref.current;
      try {
        gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      } catch {
        // Ignore ramp errors if AudioContext is already closing
      }
      stopTimerRef.current = setTimeout(() => {
        try {
          osc1?.stop();
          osc2?.stop();
          ctx.close().catch(() => undefined);
        } catch {
          // Oscillators already stopped during rapid toggle
        }
        if (audioCtxRef.current === ctx) {
          audioCtxRef.current = null;
          gainNodeRef.current = null;
          osc1Ref.current = null;
          osc2Ref.current = null;
        }
        stopTimerRef.current = null;
      }, 800);
    }
  };

  const toggle = () => {
    if (status === 'on') {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    return () => {
      clearStopTimer();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => undefined);
        audioCtxRef.current = null;
      }
    };
  }, []);

  const label =
    status === 'on'
      ? 'Mute 432Hz ambient soundscape'
      : status === 'unsupported'
        ? 'Browser blocked or does not support Web Audio'
        : 'Play 432Hz ambient soundscape';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={status === 'on'}
      aria-label={label}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-cosmic-muted hover:text-cosmic-text transition-all duration-200"
      title={label}
    >
      {status === 'on' ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-chakra-heart animate-pulse" />
          <span className="hidden sm:inline">432Hz Ambient [On]</span>
        </>
      ) : status === 'unsupported' ? (
        <>
          <AlertCircle className="w-3.5 h-3.5 text-chakra-solar" />
          <span className="hidden sm:inline">Audio Unavailable</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-cosmic-muted" />
          <span className="hidden sm:inline">Ambient Audio [Off]</span>
        </>
      )}
    </button>
  );
}
