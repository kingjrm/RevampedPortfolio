'use client';

import React from 'react';
import {
  Trophy,
  Award,
  BadgeCheck,
  Users,
  Globe,
  Cpu,
  Mail,
  FileDown,
  ArrowUpRight,
} from 'lucide-react';
import { honorsAndEventsData, personalInfo } from '@/data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Trophy,
  Award,
  BadgeCheck,
  Users,
  Globe,
  Cpu,
};

export default function CredentialsAndContact() {
  const awards = honorsAndEventsData.filter((item) => item.category === 'award');
  const events = honorsAndEventsData.filter((item) => item.category === 'event');

  return (
    <>
      <section id="credentials" className="scroll-mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Awards & Certifications */}
          <div className="bento-card p-4 sm:p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Honors &amp; Certifications
              </h2>
              <p className="text-xs text-secondary-text mt-0.5">
                Design competition placements and verified certifications.
              </p>
            </div>

            <div className="space-y-3">
              {awards.map((item) => {
                const Icon = iconMap[item.iconName] || Award;
                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-muted/35 border border-border/60 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                          <Icon size={14} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs font-bold text-foreground">{item.title}</h3>
                          <p className="text-[11px] text-accent font-medium">
                            {item.organization}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] font-mono text-secondary-text bg-background px-2 py-0.5 rounded border border-border">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-text leading-relaxed sm:pl-9">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Events & Community */}
          <div className="bento-card p-4 sm:p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Events &amp; Community
              </h2>
              <p className="text-xs text-secondary-text mt-0.5">
                Student organizations, tech conventions, and expositions.
              </p>
            </div>

            <div className="space-y-3">
              {events.map((item) => {
                const Icon = iconMap[item.iconName] || Globe;
                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-muted/35 border border-border/60 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                          <Icon size={14} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-xs font-bold text-foreground">{item.title}</h3>
                          <p className="text-[11px] text-accent font-medium">
                            {item.organization}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] font-mono text-secondary-text bg-background px-2 py-0.5 rounded border border-border">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-text leading-relaxed sm:pl-9">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Contact & Footer */}
      <section id="contact" className="scroll-mt-8">
        <div className="bento-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-foreground">
              Let&apos;s build something remarkable
            </h2>
            <p className="text-xs text-secondary-text">
              Open to full-stack engineering, UI/UX design, and product collaboration opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Mail size={13} />
              Get in Touch
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/60 hover:bg-muted text-foreground text-xs font-medium transition-colors"
            >
              <FileDown size={13} />
              Resume
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-border hover:bg-muted text-secondary-text hover:text-foreground text-xs font-medium transition-colors"
            >
              LinkedIn <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-4 px-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}</p>
        <p className="font-mono">{personalInfo.location}</p>
      </footer>
    </>
  );
}
