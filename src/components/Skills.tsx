'use client';

import React from 'react';
import { Code2, Database, Layout, Settings } from 'lucide-react';
import { skillCategories } from '@/data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Code2,
  Database,
  Framer: Layout,
  Settings,
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-8">
      <div className="bento-card p-4 sm:p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-foreground">
            Tools &amp; Technologies
          </h2>
          <p className="text-xs text-secondary-text mt-0.5">
            Core stack across front-end engineering, databases, UI/UX design, and delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <div
                key={category.name}
                className="p-4 rounded-xl bg-muted/35 border border-border/60 hover:border-accent/40 transition-colors space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <Icon size={15} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      {category.name}
                    </h3>
                    <p className="text-[11px] text-secondary-text">{category.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-background border border-border text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
