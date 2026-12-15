'use client';

import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Download,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
  FileText,
  Github,
  Layers,
  CheckCircle2,
  Briefcase,
  Calendar,
  Trophy,
  Award,
  Cpu,
  Code2,
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Send,
  Eye,
  EyeOff,
  ArrowDownRight,
} from 'lucide-react';
import type { PortfolioContent, SkillNode } from '@/types/portfolio';
import type { DepthPageId } from '@/config/theme';
import { useClipboard } from '@/hooks/useClipboard';

interface SectionBodyProps {
  color: string;
  textAccent: string;
  glowColor: string;
  content: PortfolioContent;
}

/* -------------------------------------------------------------------------- */
/* 01. INTRODUCTION & RESUME (#intro · Violet #B85CFF)                        */
/* -------------------------------------------------------------------------- */
function IntroResumeBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { profile: PROFILE } = content;
  const { copy, status } = useClipboard();
  const [showPdf, setShowPdf] = useState(false);

  return (
    <div className="space-y-4">
      {/* Identity + Resume Fast-Action Card */}
      <div
        className="p-5 sm:p-6 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
        style={{ borderColor: `${color}40`, boxShadow: `0 0 42px -24px ${glowColor}` }}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-secondary mb-3.5">
          <span
            className="px-3 py-1 rounded-full border bg-obsidian-elevated font-semibold"
            style={{ borderColor: `${color}55`, color: textAccent }}
          >
            {PROFILE.name} · aka {PROFILE.alias}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-obsidian-border bg-obsidian-elevated">
            <MapPin className="w-3.5 h-3.5" style={{ color }} />
            {PROFILE.location}
          </span>
          <span className="px-3 py-1 rounded-full border border-obsidian-border bg-obsidian-elevated">
            {PROFILE.headline}
          </span>
        </div>

        <p className="text-[15px] sm:text-[17px] leading-[1.7] text-ivory/90 max-w-3xl">
          {PROFILE.originStory}
        </p>

        {/* Recruiter Resume Controls */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download="Karan_Prashar_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-mono font-semibold text-obsidian-bg transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: color }}
          >
            <Download className="w-4 h-4" />
            <span>Download Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setShowPdf((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs sm:text-sm font-mono text-ivory transition-colors"
          >
            {showPdf ? <EyeOff className="w-4 h-4" style={{ color }} /> : <Eye className="w-4 h-4" style={{ color }} />}
            <span>{showPdf ? 'Hide Inline Preview' : 'Preview Resume Inline'}</span>
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs sm:text-sm font-mono text-ink-soft hover:text-ivory transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Tab</span>
          </a>

          <button
            type="button"
            onClick={() => copy(PROFILE.email, 'email')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs sm:text-sm font-mono text-ink-soft hover:text-ivory transition-colors"
          >
            {status === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5" style={{ color }} />
                <span>Email Copied</span>
              </>
            ) : status === 'error' ? (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-depth-contact" />
                <span>Copy Blocked</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Collapsible Inline PDF Viewer (prevents scroll-wheel trap) */}
        {showPdf && (
          <div className="mt-6 rounded-2xl border border-obsidian-border bg-obsidian-bg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-obsidian-border bg-obsidian-elevated text-xs font-mono text-ink-secondary">
              <span className="inline-flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" style={{ color }} />
                resume.pdf · Official Curriculum Vitae
              </span>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color }}
                className="hover:underline"
              >
                Raw PDF →
              </a>
            </div>
            <div className="w-full h-[58vh] sm:h-[74vh] min-h-[380px] max-h-[880px]">
              <iframe
                src={`${PROFILE.resumePath}#view=FitH`}
                title="Karan Prashar Resume PDF"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3 Core Engineering Tenets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {PROFILE.principles.map((tenet) => (
          <div
            key={tenet.number}
            className="p-4 sm:p-5 rounded-[18px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md hover:bg-obsidian-elevated/80 transition-colors"
          >
            <span className="block text-xs font-mono font-bold mb-2" style={{ color }}>
              {tenet.number}
            </span>
            <h3 className="text-base font-display font-semibold text-ivory mb-1.5">
              {tenet.title}
            </h3>
            <p className="text-xs sm:text-sm font-sans text-ink-secondary leading-relaxed">
              {tenet.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. PROJECT SHOWCASE (#projects · Green #31D879)                           */
/* -------------------------------------------------------------------------- */
function ProjectShowcaseBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { projects: PROJECTS } = content;
  const openProjectDocs = (slug: string) => {
    window.dispatchEvent(new CustomEvent('knotfolio:select-doc', { detail: slug }));
    const el = document.getElementById('docs');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      {PROJECTS.map((project, idx) => (
        <article
          key={project.slug}
          className="p-4 sm:p-5 rounded-[18px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md hover:border-ivory/25 transition-all flex flex-col justify-between shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          style={{ boxShadow: `0 12px 36px -22px ${glowColor}` }}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-lg border"
                style={{ borderColor: `${color}55`, color: textAccent }}
              >
                0{idx + 1} · {project.category}
              </span>
              <span className="text-xs font-mono text-ink-muted">{project.year}</span>
            </div>

            <h3 className="text-xl font-display font-bold text-ivory">{project.title}</h3>
            <p className="text-xs font-mono text-ink-secondary mt-0.5">
              {project.subtitle}
            </p>

            <p className="text-xs sm:text-sm font-sans text-ink-soft leading-relaxed mt-2.5">
              {project.summary}
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-2.5 rounded-xl border border-obsidian-border bg-obsidian-elevated/70"
                >
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-ink-muted truncate">
                    {m.label}
                  </span>
                  <span className="block text-xs font-display font-semibold text-ivory mt-0.5 truncate">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded-lg border border-obsidian-border bg-obsidian-bg text-[10px] font-mono text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-obsidian-border/80">
            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold text-obsidian-bg transition-transform hover:scale-[1.03]"
                  style={{ backgroundColor: color }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs font-mono text-ivory transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => openProjectDocs(project.slug)}
              className="inline-flex items-center gap-1 text-xs font-mono hover:underline"
              style={{ color }}
            >
              <span>Architecture Spec</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. PROJECT DOCUMENTATION (#docs · Yellow #FFD52A)                         */
/* -------------------------------------------------------------------------- */
function ProjectDocsBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { projects: PROJECTS } = content;
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0]?.slug ?? '');

  useEffect(() => {
    const handler = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      if (PROJECTS.some((p) => p.slug === slug)) {
        setActiveSlug(slug);
      }
    };
    window.addEventListener('knotfolio:select-doc', handler);
    return () => window.removeEventListener('knotfolio:select-doc', handler);
  }, [PROJECTS]);

  const active = PROJECTS.find((p) => p.slug === activeSlug) ?? PROJECTS[0];
  if (!active) return null;

  return (
    <div className="space-y-5">
      {/* Tabbed Project Selector */}
      <div className="flex flex-wrap items-center gap-2.5">
        {PROJECTS.map((project, idx) => {
          const isSelected = project.slug === active.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => setActiveSlug(project.slug)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all border ${
                isSelected
                  ? 'text-obsidian-bg font-semibold'
                  : 'border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md text-ink-secondary hover:text-ivory hover:border-ivory/30'
              }`}
              style={
                isSelected
                  ? {
                      backgroundColor: color,
                      borderColor: color,
                      boxShadow: `0 0 20px -6px ${glowColor}`,
                    }
                  : undefined
              }
            >
              0{idx + 1} · {project.title}
            </button>
          );
        })}
      </div>

      {/* Active Architecture Deep-Dive Panel */}
      <article
        className="p-6 sm:p-8 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
        style={{ borderColor: `${color}45` }}
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-obsidian-border">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest" style={{ color: textAccent }}>
              {active.category} · {active.year}
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-ivory mt-1">
              {active.title}
            </h3>
            <p className="text-sm font-mono text-ink-secondary mt-1">{active.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {active.liveUrl && (
              <a
                href={active.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono font-semibold text-obsidian-bg"
                style={{ backgroundColor: color }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Deployment</span>
              </a>
            )}
            <a
              href={active.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-obsidian-border bg-obsidian-elevated text-xs font-mono text-ivory hover:border-ivory/40"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Inspect Source</span>
            </a>
          </div>
        </div>

        <p className="text-[15px] sm:text-base text-ivory/90 leading-relaxed my-6">
          {active.summary}
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-ink-secondary">
            <Layers className="w-4 h-4" style={{ color }} />
            <span>Engineering Architecture &amp; Outcomes</span>
          </div>
          <ul className="space-y-3">
            {active.architectureHighlights.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-soft leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color }} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 pt-5 border-t border-obsidian-border">
          {active.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-lg border border-obsidian-border bg-obsidian-elevated text-xs font-mono text-ivory"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. EXPERIENCE (#experience · Cyan #27B9FF)                                */
/* -------------------------------------------------------------------------- */
function ExperienceBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { experiences: EXPERIENCES } = content;
  return (
    <div className="space-y-6">
      {EXPERIENCES.map((exp) => (
        <article
          key={exp.id}
          className="p-6 sm:p-8 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
          style={{ borderColor: `${color}40`, boxShadow: `0 0 42px -24px ${glowColor}` }}
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pb-5 border-b border-obsidian-border">
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-1.5"
                style={{ color: textAccent }}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>{exp.company}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-ivory">
                {exp.role}
              </h3>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 md:gap-1 text-xs font-mono text-ink-secondary shrink-0">
              <span className="inline-flex items-center gap-1.5 text-ivory">
                <Calendar className="w-3.5 h-3.5" style={{ color }} />
                {exp.period}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {exp.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6">
            {exp.keyMetrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3.5 rounded-xl border border-obsidian-border bg-obsidian-elevated/75"
              >
                <span className="block text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                  {metric.label}
                </span>
                <span className="block text-sm sm:text-base font-display font-semibold text-ivory mt-1">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          <ul className="space-y-3 mb-6">
            {exp.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-soft leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-obsidian-border">
            {exp.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg border border-obsidian-border bg-obsidian-bg text-[11px] font-mono text-ivory"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. ACHIEVEMENTS (#achievements · Orange #FF8C24)                          */
/* -------------------------------------------------------------------------- */
function AchievementsBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { achievements: ACHIEVEMENTS, profile: PROFILE } = content;
  const hackathons = ACHIEVEMENTS.filter((a) => a.category === 'Hackathon');
  const hardware = ACHIEVEMENTS.filter((a) => a.category === 'Hardware');
  const secondPlaceCount = ACHIEVEMENTS.filter((a) => a.placement.startsWith('2nd')).length;
  const thirdPlaceCount = ACHIEVEMENTS.filter((a) => a.placement.startsWith('3rd')).length;

  return (
    <div className="space-y-6">
      {/* Podium Summary Banner */}
      <div
        className="p-6 sm:p-7 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{ borderColor: `${color}45`, boxShadow: `0 0 42px -24px ${glowColor}` }}
      >
        <div>
          <div
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-1.5"
            style={{ color }}
          >
            <Trophy className="w-4 h-4" />
            <span>Competitive Engineering Track Record</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-ivory">
            Five-Time Hackathon Podium Finisher + Hardware Lead
          </h3>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-5 py-3 rounded-xl border border-obsidian-border bg-obsidian-elevated text-center">
            <span className="block text-2xl font-display font-bold" style={{ color }}>
              {secondPlaceCount}×
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-ink-secondary">
              2nd Place
            </span>
          </div>
          <div className="px-5 py-3 rounded-xl border border-obsidian-border bg-obsidian-elevated text-center">
            <span className="block text-2xl font-display font-bold text-ivory">
              {thirdPlaceCount}×
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-ink-secondary">
              3rd Place
            </span>
          </div>
        </div>
      </div>

      {/* 5x Hackathon Podium Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hackathons.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md flex flex-col justify-between"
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
                <span className="text-[10px] font-mono text-ink-muted">{item.date}</span>
              </div>
              <h4 className="text-lg font-display font-semibold text-ivory">{item.title}</h4>
              <p className="text-xs font-mono text-ink-secondary mt-0.5">{item.venue}</p>
              <p className="text-xs sm:text-sm font-sans text-ink-soft mt-3 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Hardware Award + LeetCode Signal */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hardware.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono border"
                style={{ borderColor: `${color}55`, color: textAccent }}
              >
                <Cpu className="w-3.5 h-3.5" />
                {item.placement}
              </span>
              <span className="text-xs font-mono text-ink-muted">{item.date}</span>
            </div>
            <h4 className="text-lg font-display font-semibold text-ivory">{item.title}</h4>
            <p className="text-xs font-mono text-ink-secondary mt-0.5">{item.venue}</p>
            <p className="text-sm font-sans text-ink-soft mt-3 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}

        <div className="p-6 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md flex flex-col justify-between">
          <div>
            <div
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2"
              style={{ color }}
            >
              <Code2 className="w-4 h-4" />
              <span>Competitive Coding &amp; Open Source</span>
            </div>
            <p className="text-sm font-sans text-ink-soft leading-relaxed">
              Active algorithmic problem solving on LeetCode under{' '}
              <span className="font-mono text-ivory">{PROFILE.leetcodeHandle}</span> and creator of
              the portable KSquare engineering governance framework.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 mt-5">
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs font-mono text-ivory"
            >
              <span>LeetCode ({PROFILE.leetcodeHandle})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-obsidian-border bg-obsidian-elevated hover:border-ivory/40 text-xs font-mono text-ivory"
            >
              <span>GitHub (@{PROFILE.handle})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. FOUNDATIONS & EDUCATION (#foundations · Indigo #625BFF)                */
/* -------------------------------------------------------------------------- */
const SKILL_CATEGORIES: Array<'All' | SkillNode['category']> = [
  'All',
  'Languages',
  'Backend & Cloud',
  'AI & Evaluation',
  'Frontend & Tools',
  'CS Fundamentals',
];

function FoundationsBody({ color, textAccent, glowColor, content }: SectionBodyProps) {
  const { skills: SKILLS, profile: PROFILE } = content;
  const [activeCategory, setActiveCategory] = useState<'All' | SkillNode['category']>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILLS[0]);

  const filtered =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-4">
      {/* Education Card */}
      <div
        className="p-5 rounded-[18px] border bg-[#0c0c10]/76 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        style={{ borderColor: `${color}45`, boxShadow: `0 0 42px -24px ${glowColor}` }}
      >
        <div className="flex items-start gap-4">
          <div
            className="p-3 rounded-xl border border-obsidian-border bg-obsidian-elevated shrink-0"
            style={{ color }}
          >
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-ink-muted">
              Undergraduate Engineering Degree
            </span>
            <h3 className="text-lg sm:text-xl font-display font-bold text-ivory mt-0.5">
              {PROFILE.education.institution}
            </h3>
            <p className="text-sm font-sans text-ink-secondary mt-0.5">
              {PROFILE.education.degree}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 font-mono text-xs shrink-0">
          <span className="text-ivory">{PROFILE.education.period}</span>
          <span
            className="px-3 py-0.5 rounded-full border text-xs font-semibold"
            style={{ borderColor: `${color}55`, color: textAccent }}
          >
            CGPA {PROFILE.education.cgpa}
          </span>
        </div>
      </div>

      {/* Interactive Skills & CS Fundamentals Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                  active
                    ? 'text-obsidian-bg font-semibold'
                    : 'border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md text-ink-secondary hover:text-ivory'
                }`}
                style={active ? { backgroundColor: color, borderColor: color } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 p-6 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md">
            <div className="flex flex-wrap gap-2">
              {filtered.map((skill) => {
                const isSelected = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-mono transition-all flex items-center gap-2 ${
                      isSelected
                        ? 'text-ivory'
                        : 'border-obsidian-border bg-obsidian-elevated/70 text-ink-soft hover:border-ivory/30'
                    }`}
                    style={
                      isSelected
                        ? { borderColor: color, backgroundColor: `${color}20` }
                        : undefined
                    }
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside
            className="lg:col-span-5 p-6 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md"
            style={{ borderColor: `${color}45` }}
          >
            <span
              className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border mb-3"
              style={{ borderColor: `${color}55`, color: textAccent }}
            >
              {selectedSkill.category}
            </span>
            <h4 className="text-xl font-display font-bold text-ivory mb-2">
              {selectedSkill.name}
            </h4>
            <p className="text-sm font-sans text-ink-soft leading-relaxed">
              {selectedSkill.proofNote}
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. CONTACT (#contact · Red #FF3030)                                       */
/* -------------------------------------------------------------------------- */
function ContactBody({ color, glowColor, content }: SectionBodyProps) {
  const { profile: PROFILE } = content;
  const { copy, status, copiedKey } = useClipboard();
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || 'Hello Karan — Reaching out via Knotfolio';
    const bodyPrefix = senderName.trim() ? `From: ${senderName.trim()}\n\n` : '';
    const finalBody = `${bodyPrefix}${message.trim()}`;
    setDraftOpened(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(finalBody)}`;
  };

  const renderCopyLabel = (key: 'email' | 'phone') => {
    if (copiedKey === key && status === 'copied') {
      return (
        <>
          <Check className="w-3.5 h-3.5" style={{ color }} />
          <span>Copied</span>
        </>
      );
    }
    if (copiedKey === key && status === 'error') {
      return (
        <>
          <AlertCircle className="w-3.5 h-3.5 text-chakra-root" />
          <span>Blocked</span>
        </>
      );
    }
    return (
      <>
        <Copy className="w-3.5 h-3.5" />
        <span>Copy</span>
      </>
    );
  };

  return (
    <div className="space-y-6">
      {/* Availability Banner */}
      <div
        className="p-6 rounded-[20px] border bg-[#0c0c10]/76 backdrop-blur-md"
        style={{ borderColor: `${color}45`, boxShadow: `0 0 42px -24px ${glowColor}` }}
      >
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2" style={{ color }}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
          <span>Available for Opportunities</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-display font-bold text-ivory">
          {PROFILE.availability}
        </h3>
        <p className="text-sm font-sans text-ink-secondary mt-1">
          Based in {PROFILE.location} · Direct replies via email or LinkedIn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-ink-muted">
                <Mail className="w-3.5 h-3.5" style={{ color }} />
                Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-sm font-mono text-ivory hover:underline truncate mt-1"
              >
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated text-xs font-mono text-ivory shrink-0"
            >
              {renderCopyLabel('email')}
            </button>
          </div>

          <div className="p-5 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-ink-muted">
                <Phone className="w-3.5 h-3.5" style={{ color }} />
                Phone
              </span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="block text-sm font-mono text-ivory hover:underline mt-1"
              >
                {PROFILE.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copy(PROFILE.phone, 'phone')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-obsidian-border bg-obsidian-elevated text-xs font-mono text-ivory shrink-0"
            >
              {renderCopyLabel('phone')}
            </button>
          </div>

          <div className="p-5 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md space-y-2.5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-elevated/70 hover:border-ivory/30 text-xs font-mono text-ivory"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="w-4 h-4" style={{ color }} />
                <span>github.com/{PROFILE.handle}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-elevated/70 hover:border-ivory/30 text-xs font-mono text-ivory"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="w-4 h-4" style={{ color }} />
                <span>LinkedIn · Karan Prashar</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-elevated/70 hover:border-ivory/30 text-xs font-mono text-ivory"
            >
              <span className="inline-flex items-center gap-2.5">
                <Code2 className="w-4 h-4" style={{ color }} />
                <span>leetcode.com/{PROFILE.leetcodeHandle}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-ink-muted" />
            </a>
          </div>
        </div>

        {/* Direct Email Draft Composer */}
        <form
          onSubmit={handleComposeMailto}
          className="lg:col-span-7 p-6 sm:p-7 rounded-[20px] border border-obsidian-border bg-[#0c0c10]/76 backdrop-blur-md space-y-4"
        >
          <div>
            <h4 className="text-xl font-display font-bold text-ivory">
              Send a Direct Message
            </h4>
            <p className="text-xs font-sans text-ink-secondary mt-1">
              Opens your mail client addressed to {PROFILE.email}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="contact-name" className="block text-[11px] font-mono text-ink-secondary mb-1.5">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter / Founder / Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-bg text-sm text-ivory placeholder:text-ink-muted focus:outline-none focus:border-ivory/60"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-[11px] font-mono text-ink-secondary mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role / Collaboration / Project"
                className="w-full px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-bg text-sm text-ivory placeholder:text-ink-muted focus:outline-none focus:border-ivory/60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[11px] font-mono text-ink-secondary mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the team, problem, or opportunity..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-obsidian-border bg-obsidian-bg text-sm text-ivory placeholder:text-ink-muted focus:outline-none focus:border-ivory/60 resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-mono font-semibold text-obsidian-bg transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: color }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open in Mail Client</span>
            </button>
            {draftOpened && (
              <span role="status" className="text-xs font-mono text-ink-secondary">
                Mail client triggered — or copy {PROFILE.email} directly.
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Dispatcher for all 7 Obsidian depth pages                                  */
/* -------------------------------------------------------------------------- */
export default function PortfolioSectionBody({
  sectionId,
  color,
  textAccent,
  glowColor,
  content,
}: {
  sectionId: DepthPageId;
  color: string;
  textAccent: string;
  glowColor: string;
  content: PortfolioContent;
}) {
  const props = { color, textAccent, glowColor, content };
  switch (sectionId) {
    case 'intro':
      return <IntroResumeBody {...props} />;
    case 'foundations':
      return <FoundationsBody {...props} />;
    case 'experience':
      return <ExperienceBody {...props} />;
    case 'projects':
      return <ProjectShowcaseBody {...props} />;
    case 'docs':
      return <ProjectDocsBody {...props} />;
    case 'achievements':
      return <AchievementsBody {...props} />;
    case 'contact':
      return <ContactBody {...props} />;
  }
}
