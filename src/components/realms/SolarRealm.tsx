'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Layers, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { ChakraRealmProps } from '@/types/chakra';

export default function SolarRealm({ color, glowColor }: ChakraRealmProps) {
  const searchParams = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slug = searchParams.get('project');
    if (slug) {
      const idx = PROJECTS.findIndex((p) => p.slug === slug);
      if (idx >= 0) setActiveIndex(idx);
    }
  }, [searchParams]);

  useEffect(() => {
    const handleArrows = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, []);

  const activeProject = PROJECTS[activeIndex];

  return (
    <div className="space-y-6 text-left">
      {/* 4 Project Pillar Selector Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PROJECTS.map((project, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'bg-white/[0.06] scale-[1.01]'
                  : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/20'
              }`}
              style={
                isSelected
                  ? {
                      borderColor: color,
                      boxShadow: `0 0 28px -10px ${glowColor}`,
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: isSelected ? color : '#A39FB8' }}>
                  Pillar 0{idx + 1}
                </span>
                <span className="text-[10px] font-mono text-cosmic-muted">{project.year}</span>
              </div>
              <div>
                <h3 className="text-base font-display font-medium text-white">
                  {project.title}
                </h3>
                <p className="text-[11px] font-mono text-cosmic-muted mt-1 line-clamp-1">
                  {project.category}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Flagship Pillar Deep-Dive Card */}
      <AnimatePresence mode="wait">
        <motion.article
          key={activeProject.slug}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
          className="relative p-6 sm:p-9 rounded-2xl border bg-white/[0.025] backdrop-blur-xl"
          style={{
            borderColor: `${color}45`,
            boxShadow: `0 0 50px -22px ${glowColor}`,
          }}
        >
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span
                  className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
                  style={{ borderColor: `${color}55`, color }}
                >
                  {activeProject.category}
                </span>
                <span className="text-xs font-mono text-cosmic-muted">· {activeProject.year}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-white">
                {activeProject.title}
              </h2>
              <p className="text-sm font-mono text-cosmic-muted mt-1">
                {activeProject.subtitle}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold text-[#040308] transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: color }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Deployment</span>
                </a>
              )}
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Source</span>
              </a>
            </div>
          </div>

          {/* 60-Second At-a-Glance Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
            {activeProject.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-xl border border-white/10 bg-white/[0.02]"
              >
                <span className="block text-[10px] font-mono uppercase tracking-widest text-cosmic-muted">
                  {metric.label}
                </span>
                <span className="block text-base sm:text-lg font-display font-medium text-white mt-1">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Summary */}
          <p className="text-sm sm:text-base font-sans text-cosmic-text/90 leading-relaxed mb-6">
            {activeProject.summary}
          </p>

          {/* Engineering & Architecture Breakdown */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cosmic-muted">
              <Layers className="w-3.5 h-3.5" style={{ color }} />
              <span>Architecture & Engineering Highlights</span>
            </div>
            <ul className="space-y-2.5">
              {activeProject.architectureHighlights.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm font-sans text-cosmic-text/85 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack + Prev/Next Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/10">
            <div className="flex flex-wrap gap-2">
              {activeProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-[11px] font-mono text-cosmic-text"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)}
                aria-label="Previous project"
                className="p-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-cosmic-muted px-2">
                {activeIndex + 1} / {PROJECTS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % PROJECTS.length)}
                aria-label="Next project"
                className="p-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
