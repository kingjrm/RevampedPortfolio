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
import SiteIntro from '@/components/SiteIntro';

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Site Entrance Introduction */}
      <SiteIntro />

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
        <div className="mx-auto max-w-[960px] px-3.5 sm:px-6 pt-5 pb-24 md:py-10 space-y-4 sm:space-y-5">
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
