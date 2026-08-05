'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import { experienceData } from '@/data/portfolioData';
import { Briefcase, Trophy, Globe, Users, Cpu, Award } from 'lucide-react';

// Maps icon names to Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Briefcase,
  Trophy,
  Globe,
  Users,
  Cpu,
  Award
};

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-border bg-background relative overflow-hidden">
      
      {/* Background decoration */}
      <div 
        className="absolute top-1/3 right-10 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <Container>
        <SectionTitle
          badge="Timeline"
          title="Activities &amp; Honors"
          subtitle="A track record of internships, creative challenges, and academic community milestones."
        />

        <div className="relative max-w-4xl mx-auto mt-16">
          
          {/* Vertical central timeline line */}
          <div className="absolute left-6 md:left-1/2 top-2 bottom-2 w-[2px] bg-border -translate-x-1/2" aria-hidden="true" />

          {/* Timeline Items */}
          <div className="space-y-12 sm:space-y-16 relative">
            {experienceData.map((exp, idx) => {
              const Icon = iconMap[exp.iconName] || Briefcase;
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-stretch md:justify-between group relative ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Spacing element on opposite side (desktop only) */}
                  <div className="hidden md:block w-[44%]" />

                  {/* Central Node Dot Icon */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 top-2">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ 
                        type: 'spring', 
                        stiffness: 260, 
                        damping: 20, 
                        delay: idx * 0.1 
                      }}
                      className="w-10 h-10 rounded-full bg-card border-2 border-border text-accent flex items-center justify-center shadow-sm group-hover:border-accent group-hover:scale-115 transition-all duration-300"
                    >
                      <Icon size={16} />
                    </motion.div>
                  </div>

                  {/* Timeline Box Card Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-65px' }}
                    transition={{ 
                      duration: 0.6, 
                      ease: [0.22, 1, 0.36, 1],
                      delay: idx * 0.05 
                    }}
                    className="w-full md:w-[44%] pl-16 md:pl-0 flex"
                  >
                    <div className="w-full bg-card border border-border rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-500/25 transition-all duration-500">
                      
                      {/* Date & Organization header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                          {exp.organization}
                        </span>
                        <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-muted border border-border/50 text-secondary-text">
                          {exp.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                        {exp.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-secondary-text leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>
      </Container>
    </section>
  );
}
