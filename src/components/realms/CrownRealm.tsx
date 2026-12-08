'use client';

import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, AlertCircle, Github, Linkedin, Code2, Send, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useClipboard } from '@/hooks/useClipboard';
import { ChakraRealmProps } from '@/types/chakra';

export default function CrownRealm({ color, glowColor }: ChakraRealmProps) {
  const { copy, status, copiedKey } = useClipboard();
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

  const handleComposeMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const finalSubject = subject.trim() || `Hello Karan — Reaching out via Knotfolio`;
    const bodyPrefix = senderName.trim() ? `From: ${senderName.trim()}\n\n` : '';
    const finalBody = `${bodyPrefix}${message.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(finalBody)}`;
    setDraftOpened(true);
    window.location.href = mailtoUrl;
  };

  const renderCopyLabel = (key: 'email' | 'phone') => {
    if (copiedKey === key && status === 'copied') {
      return (
        <>
          <Check className="w-3.5 h-3.5 text-chakra-heart" />
          <span>Copied</span>
        </>
      );
    }
    if (copiedKey === key && status === 'error') {
      return (
        <>
          <AlertCircle className="w-3.5 h-3.5 text-chakra-root" />
          <span className="text-chakra-root">Blocked</span>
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
    <div className="space-y-6 text-left">
      {/* Availability Beacon */}
      <div
        className="p-6 sm:p-8 rounded-2xl border bg-white/[0.025] backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{
          borderColor: `${color}45`,
          boxShadow: `0 0 46px -22px ${glowColor}`,
        }}
      >
        <div>
          <div className="inline-flex items-center gap-2.5 text-xs font-mono text-chakra-heart mb-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-chakra-heart opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-chakra-heart" />
            </span>
            <span className="uppercase tracking-widest">Active Transmission Window</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-medium text-white">
            {PROFILE.availability}
          </h2>
          <p className="text-sm font-sans text-cosmic-muted mt-1">
            Based in {PROFILE.location} · Fast replies via direct email or LinkedIn.
          </p>
        </div>
      </div>

      {/* Two-Column Direct Channels & Mailto Transmission Composer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-4">
          {/* Email Card */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.025] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-cosmic-muted">
                <Mail className="w-3.5 h-3.5" style={{ color }} />
                Direct Email
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-sm font-mono text-white hover:underline truncate mt-1"
              >
                {PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white shrink-0 transition-colors"
            >
              {renderCopyLabel('email')}
            </button>
          </div>

          {/* Phone Card */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.025] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-cosmic-muted">
                <Phone className="w-3.5 h-3.5" style={{ color }} />
                Phone
              </span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="block text-sm font-mono text-white hover:underline mt-1"
              >
                {PROFILE.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={() => copy(PROFILE.phone, 'phone')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-white shrink-0 transition-colors"
            >
              {renderCopyLabel('phone')}
            </button>
          </div>

          {/* Verified Social Network Links */}
          <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-2.5">
            <span className="block text-[10px] font-mono uppercase tracking-widest text-cosmic-muted mb-2">
              Verified Networks
            </span>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.07] text-xs font-mono text-cosmic-text hover:text-white transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="w-4 h-4" style={{ color }} />
                <span>github.com/{PROFILE.handle}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-cosmic-muted" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.07] text-xs font-mono text-cosmic-text hover:text-white transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="w-4 h-4" style={{ color }} />
                <span>LinkedIn · Karan Prashar</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-cosmic-muted" />
            </a>
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-white/10 bg-white/[0.025] hover:bg-white/[0.07] text-xs font-mono text-cosmic-text hover:text-white transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Code2 className="w-4 h-4" style={{ color }} />
                <span>leetcode.com/{PROFILE.leetcodeHandle}</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-cosmic-muted" />
            </a>
          </div>
        </div>

        {/* Direct Email Draft Composer (Real mailto: dispatch, zero fake backend) */}
        <form
          onSubmit={handleComposeMailto}
          className="lg:col-span-7 p-6 sm:p-7 rounded-2xl border border-white/10 bg-white/[0.025] backdrop-blur-xl space-y-4"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-cosmic-muted">
              Quick Transmission
            </span>
            <h3 className="text-xl font-display font-medium text-white mt-0.5">
              Launch Direct Email Draft
            </h3>
            <p className="text-xs font-sans text-cosmic-muted mt-1">
              Opens your default mail client pre-addressed to {PROFILE.email} with zero intermediary servers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="crown-name" className="block text-[11px] font-mono text-cosmic-muted mb-1.5">
                Your Name
              </label>
              <input
                id="crown-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Recruiter / Founder / Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#07060F]/80 text-sm text-white placeholder:text-cosmic-muted/50 focus:outline-none focus:border-chakra-crown/70 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="crown-subject" className="block text-[11px] font-mono text-cosmic-muted mb-1.5">
                Subject
              </label>
              <input
                id="crown-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role / Collaboration / Architecture Chat"
                className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#07060F]/80 text-sm text-white placeholder:text-cosmic-muted/50 focus:outline-none focus:border-chakra-crown/70 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="crown-message" className="block text-[11px] font-mono text-cosmic-muted mb-1.5">
              Message
            </label>
            <textarea
              id="crown-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the team, problem, or project..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/10 bg-[#07060F]/80 text-sm text-white placeholder:text-cosmic-muted/50 focus:outline-none focus:border-chakra-crown/70 transition-colors resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-semibold text-[#040308] transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: color }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open in Mail Client</span>
            </button>
            {draftOpened && (
              <span role="status" className="text-xs font-mono text-cosmic-muted">
                Mail client triggered — if nothing opened, copy {PROFILE.email} directly.
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
