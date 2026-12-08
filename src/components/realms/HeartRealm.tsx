'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, GraduationCap } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '@/data/portfolio';
import { ChakraRealmProps } from '@/types/chakra';

export default function HeartRealm({ color, glowColor }: ChakraRealmProps) {
  return (
    <div className="space-y-8 text-left">
      {/* Vertical Luminous Experience Timeline */}
      <div className="relative pl-6 sm:pl-8 space-y-8">
        {/* Glowing Vertical Spinal Line */}
        <div
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-px"
          style={{
            background: `linear-gradient(to bottom, ${color}, rgba(255,255,255,0.12))`,
            boxShadow: `0 0 12px ${glowColor}`,
          }}
        />

        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative p-6 sm:p-8 rounded-2xl border bg-white/[0.025] backdrop-blur-xl"
            style={{
              borderColor: `${color}40`,
              boxShadow: `0 0 42px -20px ${glowColor}`,
            }}
          >
            {/* Timeline Node Dot */}
            <span
              className="absolute -left-[22px] sm:-left-[26px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[#040308]"
              style={{ backgroundColor: color, boxShadow: `0 0 14px ${color}` }}
            />

            {/* Role Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono mb-1.5" style={{ color }}>
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{exp.company}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-display font-medium text-white">
                  {exp.role}
                </h2>
              </div>

              <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 md:gap-1 text-xs font-mono text-cosmic-muted shrink-0">
                <span className="inline-flex items-center gap-1.5 text-cosmic-text">
                  <Calendar className="w-3.5 h-3.5" style={{ color }} />
                  {exp.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {exp.location}
                </span>
              </div>
            </div>

            {/* Key Quantitative Outcomes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
              {exp.keyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02]"
                >
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-cosmic-muted">
                    {metric.label}
                  </span>
                  <span className="block text-sm sm:text-base font-display font-medium text-white mt-1">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Outcome-First Bullet Points */}
            <ul className="space-y-3 mb-6">
              {exp.highlights.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm font-sans text-cosmic-text/90 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Stack Tags */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.03] text-[11px] font-mono text-cosmic-text"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}

        {/* Education Milestone Node */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl"
        >
          <span
            className="absolute -left-[22px] sm:-left-[26px] top-7 w-3 h-3 rounded-full border-2 border-[#040308] bg-white/70"
          />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cosmic-muted mb-1">
                <GraduationCap className="w-3.5 h-3.5" style={{ color }} />
                <span>Undergraduate Degree</span>
              </div>
              <h3 className="text-lg font-display font-medium text-white">
                {PROFILE.education.institution}
              </h3>
              <p className="text-xs sm:text-sm font-sans text-cosmic-muted mt-0.5">
                {PROFILE.education.degree}
              </p>
            </div>
            <div className="flex sm:flex-col items-start sm:items-end gap-2 sm:gap-1 font-mono text-xs shrink-0">
              <span className="text-cosmic-text">{PROFILE.education.period}</span>
              <span className="px-2.5 py-0.5 rounded-full border border-white/15 text-cosmic-muted">
                CGPA: {PROFILE.education.cgpa}
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
