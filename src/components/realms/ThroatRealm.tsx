'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Cpu, Code2, ExternalLink, Award } from 'lucide-react';
import { ACHIEVEMENTS, PROFILE, PROJECTS } from '@/data/portfolio';
import { ChakraRealmProps } from '@/types/chakra';

export default function ThroatRealm({ color, glowColor }: ChakraRealmProps) {
  const hackathons = ACHIEVEMENTS.filter((a) => a.category === 'Hackathon');
  const hardware = ACHIEVEMENTS.filter((a) => a.category === 'Hardware');
  const secondPlaceCount = ACHIEVEMENTS.filter((a) => a.placement.startsWith('2nd')).length;
  const thirdPlaceCount = ACHIEVEMENTS.filter((a) => a.placement.startsWith('3rd')).length;
  const ksquareRepoUrl =
    PROJECTS.find((project) => project.slug === 'ksquare')?.githubUrl ?? PROFILE.links.github;

  return (
    <div className="space-y-8 text-left">
      {/* Podium Summary Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="p-6 sm:p-8 rounded-2xl border bg-white/[0.025] backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={{
          borderColor: `${color}45`,
          boxShadow: `0 0 42px -20px ${glowColor}`,
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2" style={{ color }}>
            <Trophy className="w-4 h-4" />
            <span>Competitive Engineering Track Record</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-medium text-white">
            Five-Time Hackathon Podium Finisher
          </h2>
          <p className="text-sm font-sans text-cosmic-muted mt-1.5 max-w-2xl">
            Consistent podium execution across five Delhi NCR engineering hackathons between February and April 2026, paired with discrete digital-logic hardware competition leadership.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-5 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] text-center">
            <span className="block text-2xl font-display font-semibold" style={{ color }}>
              {secondPlaceCount}×
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-cosmic-muted">
              2nd Place
            </span>
          </div>
          <div className="px-5 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] text-center">
            <span className="block text-2xl font-display font-semibold text-white">
              {thirdPlaceCount}×
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-cosmic-muted">
              3rd Place
            </span>
          </div>
        </div>
      </motion.section>

      {/* 5x Hackathon Podium Wall */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-mono uppercase tracking-widest text-cosmic-muted">
            Hackathon Podium Wall (Feb – Apr 2026)
          </h3>
          <span className="text-[11px] font-mono text-cosmic-muted/70">5 Verified Finishes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hackathons.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.045] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border"
                    style={{ borderColor: `${color}55`, color, backgroundColor: `${color}15` }}
                  >
                    <Award className="w-3 h-3" />
                    {item.placement}
                  </span>
                  <span className="text-[10px] font-mono text-cosmic-muted">{item.date}</span>
                </div>
                <h4 className="text-lg font-display font-medium text-white">{item.title}</h4>
                <p className="text-xs font-mono text-cosmic-muted mt-0.5">{item.venue}</p>
                <p className="text-xs sm:text-sm font-sans text-cosmic-text/80 mt-3 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hardware Engineering & Competitive Profiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hardware.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl border border-white/10 bg-white/[0.025] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border"
                  style={{ borderColor: `${color}55`, color }}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  {item.placement}
                </span>
                <span className="text-[11px] font-mono text-cosmic-muted">{item.date}</span>
              </div>
              <h4 className="text-lg font-display font-medium text-white">{item.title}</h4>
              <p className="text-xs font-mono text-cosmic-muted mt-0.5">{item.venue}</p>
              <p className="text-sm font-sans text-cosmic-text/85 mt-3 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}

        {/* Competitive Coding & Open-Source Voice */}
        <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.025] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-3" style={{ color }}>
              <Code2 className="w-4 h-4" />
              <span>Public Engineering Signal</span>
            </div>
            <h4 className="text-lg font-display font-medium text-white">
              Open-Source Tooling & Problem Solving
            </h4>
            <p className="text-sm font-sans text-cosmic-text/85 mt-2 leading-relaxed">
              Authored the portable KSquare V2 AI agent engineering framework and actively practice algorithmic problem solving on LeetCode under handle <span className="font-mono text-white">{PROFILE.leetcodeHandle}</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 mt-5">
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white transition-colors"
            >
              <span>LeetCode ({PROFILE.leetcodeHandle})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={ksquareRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white transition-colors"
            >
              <span>KSquare Framework</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
