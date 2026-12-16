'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import OverviewBento from '@/components/OverviewBento';
import Projects from '@/components/Projects';
import ExperienceAndEducation from '@/components/ExperienceAndEducation';
import Skills from '@/components/Skills';
import CredentialsAndContact from '@/components/CredentialsAndContact';
import GrainEffect from '@/components/GrainEffect';

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Subtle Top Scroll Progress */}
      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Tactile Grain Texture */}
      <GrainEffect />

      {/* Left Fixed Icon Rail (Desktop) + Compact Top Header (Mobile) */}
      <Navbar />

      {/* Centered Single-Page Bento Workspace */}
      <main className="md:pl-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-6 md:py-10 space-y-5">
          <OverviewBento />
          <Projects />
          <ExperienceAndEducation />
          <Skills />
          <CredentialsAndContact />
        </div>
      </main>
    </div>
  );
}
