'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: 'left' | 'center';
}

export default function SectionTitle({ title, subtitle, badge, align = 'center' }: SectionTitleProps) {
  const isCenter = align === 'center';
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 flex flex-col ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/50 dark:border-indigo-800/30 bg-indigo-50/50 dark:bg-indigo-900/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300 mb-4 select-none">
          {badge}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[18px] text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
