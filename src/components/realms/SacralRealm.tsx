'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILLS, PROJECTS, SkillNode } from '@/data/portfolio';
import { ChakraRealmProps } from '@/types/chakra';

const CATEGORIES: Array<'All' | SkillNode['category']> = [
  'All',
  'Languages',
  'Backend & Cloud',
  'AI & Evaluation',
  'Frontend & Tools',
  'CS Fundamentals',
];

const EXTRA_PROOF_LABELS: Record<string, { title: string; route: string }> = {
  'appy-pie': { title: 'Appy Pie LLP (AI Research Intern)', route: '/section/heart' },
  knotfolio: { title: 'Knotfolio v2.0 (This Portfolio)', route: '/' },
};

export default function SacralRealm({ color, glowColor }: ChakraRealmProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillNode['category']>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS[0]);

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const resolveProofLink = (slug: string) => {
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return { title: `${project.title} — ${project.category}`, route: `/section/solar?project=${project.slug}` };
    }
    return EXTRA_PROOF_LABELS[slug] || { title: slug, route: '/section/solar' };
  };

  return (
    <div className="space-y-6 text-left">
      {/* Domain Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                isActive
                  ? 'text-[#040308] font-semibold'
                  : 'border-white/10 bg-white/[0.03] text-cosmic-muted hover:text-white hover:border-white/25'
              }`}
              style={
                isActive
                  ? { backgroundColor: color, borderColor: color, boxShadow: `0 0 18px -4px ${glowColor}` }
                  : undefined
              }
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Interactive Constellation + Proof Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Skill Nodes */}
        <div className="lg:col-span-7 p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-mono uppercase tracking-widest text-cosmic-muted">
              Select a Skill Node ({filteredSkills.length})
            </span>
            <span className="text-[10px] font-mono text-cosmic-muted/70">
              Click to trace proof-of-work
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  className={`group relative px-3.5 py-2 rounded-xl border text-xs font-mono transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'text-white scale-[1.03]'
                      : 'border-white/10 bg-white/[0.025] text-cosmic-text/85 hover:border-white/30 hover:bg-white/[0.06]'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: color,
                          backgroundColor: `${color}22`,
                          boxShadow: `0 0 22px -6px ${glowColor}`,
                        }
                      : undefined
                  }
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-transform ${
                      isSelected ? 'scale-125' : 'opacity-60 group-hover:opacity-100'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Proof-of-Work Inspector */}
        <motion.aside
          key={selectedSkill.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-5 p-6 rounded-2xl border bg-white/[0.03] backdrop-blur-xl"
          style={{
            borderColor: `${color}45`,
            boxShadow: `0 0 38px -18px ${glowColor}`,
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <span
              className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border"
              style={{ borderColor: `${color}50`, color }}
            >
              {selectedSkill.category}
            </span>
            <Sparkles className="w-4 h-4 opacity-80" style={{ color }} />
          </div>

          <h3 className="text-2xl font-display font-medium text-white mb-2">
            {selectedSkill.name}
          </h3>

          <p className="text-sm font-sans text-cosmic-text/85 leading-relaxed mb-5">
            {selectedSkill.proofNote}
          </p>

          <div className="border-t border-white/10 pt-4">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-cosmic-muted mb-3">
              Battle-Tested In
            </span>
            <div className="space-y-2">
              {selectedSkill.projects.map((slug) => {
                const target = resolveProofLink(slug);
                return (
                  <Link
                    key={slug}
                    href={target.route}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.07] transition-colors group"
                  >
                    <span className="flex items-center gap-2 text-xs font-mono text-cosmic-text group-hover:text-white">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color }} />
                      <span>{target.title}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-cosmic-muted group-hover:text-white shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
