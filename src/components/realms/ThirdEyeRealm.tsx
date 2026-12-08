'use client';

import React from 'react';
import { Download, ExternalLink, Copy, Check, AlertCircle, FileText, GraduationCap, Briefcase } from 'lucide-react';
import { PROFILE, EXPERIENCES } from '@/data/portfolio';
import { useClipboard } from '@/hooks/useClipboard';
import { ChakraRealmProps } from '@/types/chakra';

export default function ThirdEyeRealm({ color, glowColor }: ChakraRealmProps) {
  const { copy, status } = useClipboard();

  return (
    <div className="space-y-6 text-left">
      {/* Recruiter Fast-Action Bar */}
      <div
        className="p-6 rounded-2xl border bg-white/[0.03] backdrop-blur-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        style={{
          borderColor: `${color}45`,
          boxShadow: `0 0 42px -20px ${glowColor}`,
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-1.5" style={{ color }}>
            <FileText className="w-3.5 h-3.5" />
            <span>Official Curriculum Vitae · 2026</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-medium text-white">
            {PROFILE.name} — {PROFILE.headline}
          </h2>
          <p className="text-xs sm:text-sm font-mono text-cosmic-muted mt-1">
            {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.resumePath}
            download="Karan_Prashar_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-semibold text-[#040308] transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: color }}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Full Tab</span>
          </a>

          <button
            type="button"
            onClick={() => copy(PROFILE.email, 'email')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-cosmic-text hover:text-white transition-colors"
          >
            {status === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-chakra-heart" />
                <span>Email Copied</span>
              </>
            ) : status === 'error' ? (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-chakra-root" />
                <span className="text-chakra-root">Copy Blocked</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Scannable Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cosmic-muted mb-2">
            <Briefcase className="w-3.5 h-3.5" style={{ color }} />
            <span>Latest Experience</span>
          </div>
          <p className="text-base font-display font-medium text-white">
            {EXPERIENCES[0].role}
          </p>
          <p className="text-xs font-mono text-cosmic-muted mt-0.5">
            {EXPERIENCES[0].company} · {EXPERIENCES[0].period} ({EXPERIENCES[0].location})
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cosmic-muted mb-2">
            <GraduationCap className="w-3.5 h-3.5" style={{ color }} />
            <span>Education</span>
          </div>
          <p className="text-base font-display font-medium text-white">
            {PROFILE.education.institution}
          </p>
          <p className="text-xs font-mono text-cosmic-muted mt-0.5">
            B.Tech ECE ({PROFILE.education.period}) · CGPA {PROFILE.education.cgpa}
          </p>
        </div>
      </div>

      {/* Inline Responsive PDF Viewer */}
      <div className="rounded-2xl border border-white/15 bg-[#0b0a14] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/[0.03] text-xs font-mono text-cosmic-muted">
          <span>resume.pdf · Inline Preview</span>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            style={{ color }}
          >
            View raw PDF →
          </a>
        </div>
        <div className="w-full h-[78vh] min-h-[540px] max-h-[960px] bg-[#141320]">
          <iframe
            src={`${PROFILE.resumePath}#view=FitH`}
            title="Karan Prashar Resume PDF"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
