'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import { skillCategories } from '@/data/portfolioData';
import { Code2, Database, Layout, Settings } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Code2,
  Database,
  Framer: Layout,
  Settings
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
} as const;

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  }
} as const;

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border bg-background relative overflow-hidden">
      
      {/* Background decoration */}
      <div 
        className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      <Container>
        <SectionTitle
          badge="Expertise"
          title="Skills &amp; Technologies"
          subtitle="A structured overview of the tools, frameworks, and engineering practices I utilize."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skillCategories.map((category) => {
            const Icon = iconMap[category.iconName] || Code2;

            return (
              <motion.div
                key={category.name}
                variants={cardVariants}
                className="group relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:border-indigo-500/25 hover:-translate-y-1.5 transition-all duration-500"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3.5 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-muted text-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/20 transition-all duration-300">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-extrabold text-foreground text-sm uppercase tracking-wider">
                      {category.name}
                    </h3>
                  </div>

                  {/* Category Description */}
                  <p className="text-xs text-secondary-text mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* List of Skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill, sidx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: sidx * 0.04 }}
                        className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-muted text-secondary-text border border-border/40 uppercase tracking-widest hover:border-indigo-500/20 hover:text-foreground cursor-default transition-all duration-300"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
