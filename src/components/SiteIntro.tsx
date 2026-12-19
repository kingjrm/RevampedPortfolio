'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

export default function SiteIntro() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('kj_intro_seen') === '1') {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 2100;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('kj_intro_seen', '1');
        setTimeout(() => setVisible(false), 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const dismiss = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('kj_intro_seen', '1');
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-background px-6 select-none overflow-hidden"
        >
          {/* Ambient Violet Glow & Orbital Rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.35 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-accent/25 blur-[90px]"
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-border/50 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full border border-accent/15"
            />
          </div>

          {/* Center Identity Card */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-md space-y-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.82, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-20 h-20 rounded-2xl overflow-hidden border border-accent/40 bg-card shadow-2xl shadow-accent/20"
            >
              <Image
                src="/assets/images/logoPortfolio.png"
                alt={personalInfo.name}
                fill
                priority
                sizes="80px"
                className="object-cover p-2"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-1.5"
            >
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent font-semibold">
                Welcome to Portfolio
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {personalInfo.name}
              </h2>
              <p className="text-xs sm:text-sm text-secondary-text">
                {personalInfo.title}
              </p>
            </motion.div>

            {/* Animated Progress Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="w-56 sm:w-64 space-y-2"
            >
              <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden border border-border/60">
                <div
                  className="h-full bg-accent rounded-full transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-secondary-text">
                <span>Initializing Workspace</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              onClick={dismiss}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border bg-card/80 hover:border-accent/50 text-[11px] font-medium text-secondary-text hover:text-foreground transition-colors cursor-pointer"
            >
              Enter Site <ArrowRight size={12} />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
