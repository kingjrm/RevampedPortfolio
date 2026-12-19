'use client';

import React from 'react';
import { Briefcase, Code2, Kanban, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { experienceData, educationData } from '@/data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Briefcase,
  Code2,
  Kanban,
  BookOpen,
};

export default function ExperienceAndEducation() {
  return (
    <section id="experience" className="scroll-mt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Experience Column */}
        <div className="lg:col-span-7 bento-card p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Experience
              </h2>
              <p className="text-xs text-secondary-text mt-0.5">
                Industry internship, product leadership, and full-stack delivery.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {experienceData.map((exp) => {
              const Icon = iconMap[exp.iconName] || Briefcase;
              return (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl bg-muted/35 border border-border/60 hover:border-accent/40 transition-colors space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-foreground">{exp.title}</h3>
                        <p className="text-xs font-medium text-accent">{exp.organization}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-background border border-border text-secondary-text">
                      {exp.date}
                    </span>
                  </div>

                  <p className="text-xs text-secondary-text leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.tags && exp.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-background border border-border/70 text-secondary-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Education Column */}
        <div className="lg:col-span-5 bento-card p-4 sm:p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Education
              </h2>
              <p className="text-xs text-secondary-text mt-0.5">
                Academic background and standing.
              </p>
            </div>

            <div className="space-y-3">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl bg-muted/35 border border-border/60 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <GraduationCap size={15} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-foreground leading-snug">
                          {edu.school}
                        </h3>
                        <p className="text-xs text-secondary-text mt-0.5">{edu.degree}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-secondary-text pt-1">
                    <span className="font-mono bg-background px-2 py-0.5 rounded-md border border-border">
                      {edu.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} className="text-accent" />
                      {edu.location}
                    </span>
                  </div>

                  <div className="inline-block px-2.5 py-1 rounded-lg bg-accent-soft border border-accent/25 text-accent text-[11px] font-semibold">
                    {edu.highlight}
                  </div>

                  <p className="text-xs text-secondary-text leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
