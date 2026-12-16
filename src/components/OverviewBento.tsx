'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Mail,
  Check,
  Copy,
  FileDown,
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Sparkles,
  X,
  ChevronRight,
} from 'lucide-react';
import { personalInfo, experienceData } from '@/data/portfolioData';

export default function OverviewBento() {
  const [copied, setCopied] = useState(false);
  const [isGwaModalOpen, setIsGwaModalOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = window.innerWidth < 768 ? -76 : -24;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY + yOffset,
        behavior: 'smooth',
      });
    }
  };

  const quickStats = [
    { label: 'Shipped Projects', value: '11+', sub: 'Web, Mobile & UI/UX' },
    { label: 'Cumulative GWA', value: personalInfo.gwa, sub: "Dean's Lister (1st–4th Yr)" },
    { label: 'UI/UX Challenge', value: '2nd Place', sub: 'CICS Creative Clicks' },
    { label: 'Graduating Class', value: '2026', sub: 'BSIT Service Mgmt' },
  ];

  return (
    <section id="overview" className="scroll-mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Profile Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 bento-card p-6 flex flex-col justify-between gap-5"
        >
          <div className="space-y-4">
            {/* Identity Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-border bg-muted shrink-0">
                <Image
                  src="/assets/images/Formal.png"
                  alt={personalInfo.name}
                  width={80}
                  height={80}
                  priority
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available for Roles &amp; Collaborations
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                  {personalInfo.name}
                </h1>
                <p className="text-sm font-medium text-accent">
                  {personalInfo.title}
                </p>
              </div>
            </div>

            {/* Meta Badges */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-secondary-text">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-accent" />
                {personalInfo.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={13} className="text-accent" />
                Next.js · TypeScript · Figma · Node.js
              </span>
            </div>

            {/* Concise Bio */}
            <p className="text-sm text-secondary-text leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border/70">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Mail size={14} />
              Email Me
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/60 hover:bg-muted text-foreground text-xs font-medium transition-colors cursor-pointer"
            >
              {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
              {copied ? 'Email Copied' : 'Copy Email'}
            </button>

            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border hover:bg-muted text-foreground text-xs font-medium transition-colors"
            >
              <FileDown size={14} />
              Resume PDF
            </a>

            <div className="flex items-center gap-1.5 ml-auto">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
              >
                LinkedIn <ArrowUpRight size={12} />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
              >
                GitHub <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Compact Experience + Education Summary Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Experience Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="bento-card p-5 flex-1 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Briefcase size={15} className="text-accent" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Recent Roles
                </h2>
              </div>
              <button
                onClick={() => scrollToSection('experience')}
                className="inline-flex items-center gap-0.5 text-[11px] font-medium text-secondary-text hover:text-accent transition-colors cursor-pointer"
              >
                Details <ChevronRight size={12} />
              </button>
            </div>

            <div className="space-y-2.5">
              {experienceData.map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-muted/40 border border-border/50"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {exp.title}
                    </p>
                    <p className="text-[11px] text-secondary-text truncate">
                      {exp.organization}
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] font-mono text-secondary-text bg-background px-2 py-0.5 rounded-md border border-border/60">
                    {exp.date}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="bento-card p-5 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap size={15} className="text-accent" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Education
                </h2>
              </div>
              <button
                onClick={() => setIsGwaModalOpen(true)}
                className="text-[11px] font-semibold text-accent hover:underline cursor-pointer"
              >
                View Semestral GWAs
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-muted/40 border border-border/50">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-foreground truncate">
                  Batangas State University TNEU – Lipa
                </p>
                <p className="text-[11px] text-secondary-text truncate">
                  BSIT · Major in Service Management
                </p>
                <p className="text-[11px] text-emerald-500 font-medium mt-0.5">
                  {personalInfo.gwaDetails}
                </p>
              </div>
              <div className="shrink-0 text-right px-2.5 py-1.5 rounded-lg bg-accent-soft border border-accent/25">
                <span className="block text-sm font-bold font-mono text-foreground leading-none">
                  {personalInfo.gwa}
                </span>
                <span className="block text-[9px] font-bold uppercase tracking-wider text-accent mt-1">
                  GWA
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Tile Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="bento-card px-4 py-3 flex items-center justify-between gap-3"
          >
            <div>
              <p className="text-[11px] font-medium text-secondary-text">{stat.label}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stat.sub}</p>
            </div>
            <span className="text-base sm:text-lg font-bold font-mono text-foreground shrink-0">
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {/* Semestral GWA Modal */}
      <AnimatePresence>
        {isGwaModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsGwaModalOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-md bento-card bg-card shadow-2xl overflow-hidden z-10 flex flex-col max-h-[82vh]"
            >
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Semestral Academic Record
                  </h3>
                  <p className="text-xs text-secondary-text">
                    BatStateU TNEU – Lipa Campus (Cumulative GWA: {personalInfo.gwa})
                  </p>
                </div>
                <button
                  onClick={() => setIsGwaModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-secondary-text hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 overflow-y-auto space-y-2.5">
                {personalInfo.semesters.map((sem) => (
                  <div
                    key={sem.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/60"
                  >
                    <div>
                      <p className="text-xs font-semibold text-foreground">{sem.name}</p>
                      <p className="text-[11px] text-secondary-text">BSIT Service Management</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold font-mono text-accent block">
                        {sem.gwa}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-500">
                        {sem.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
