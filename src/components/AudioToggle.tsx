'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);

  const startAudio = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.5); // Very soft, peaceful volume
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // 432Hz harmonic cosmic chord (A = 432Hz, fundamental)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(216, ctx.currentTime); // Low harmonic
      osc1.connect(masterGain);
      osc1.start();
      osc1Ref.current = osc1;

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(432, ctx.currentTime); // 432Hz healing tone
      osc2.connect(masterGain);
      osc2.start();
      osc2Ref.current = osc2;

      setIsPlaying(true);
    } catch {
      // AudioContext blocked or not supported
    }
  };

  const stopAudio = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => {
        osc1Ref.current?.stop();
        osc2Ref.current?.stop();
        ctx.close();
        audioCtxRef.current = null;
        setIsPlaying(false);
      }, 800);
    } else {
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-cosmic-muted hover:text-cosmic-text transition-all duration-200 backdrop-blur-md"
      title={isPlaying ? 'Mute cosmic soundscape' : 'Listen to 432Hz ambient soundscape'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-chakra-heart animate-pulse" />
          <span>432Hz Ambient [On]</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-cosmic-muted" />
          <span>Ambient Audio [Off]</span>
        </>
      )}
    </button>
  );
}
