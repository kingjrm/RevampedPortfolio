'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import GrainEffect from '@/components/GrainEffect';

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="scroll-progress-bar" 
        style={{ scaleX: scrollYProgress }} 
      />

      {/* Grain / Noise Tactile Overlay */}
      <GrainEffect />

      {/* Dynamic Spring-Physics Blend-Mode Cursor */}
      <CustomCursor />

      {/* Sticky glass Header */}
      <Navbar />

      <main className="flex-grow">
        {/* Hero split layout landing */}
        <Hero />

        {/* Biography & Academic highlights */}
        <About />

        {/* Projects filter grids */}
        <Projects />

        {/* Vertical timelines */}
        <Experience />

        {/* Categorized skills */}
        <Skills />

        {/* Contact actions */}
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
