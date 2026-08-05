'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Button from './ui/Button';
import Container from './ui/Container';
import { personalInfo } from '@/data/portfolioData';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Motion values for mouse parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Soft spring config for parallax smoothness
  const springConfig = { damping: 40, stiffness: 300, mass: 0.8 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  // Transforms for layers
  const imageX = useTransform(mouseXSpring, [-300, 300], [-15, 15]);
  const imageY = useTransform(mouseYSpring, [-300, 300], [-15, 15]);
  const badge1X = useTransform(mouseXSpring, [-300, 300], [-25, 25]);
  const badge1Y = useTransform(mouseYSpring, [-300, 300], [-25, 25]);
  const badge2X = useTransform(mouseXSpring, [-300, 300], [20, -20]);
  const badge2Y = useTransform(mouseYSpring, [-300, 300], [20, -20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates from center of the hero section
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;
    
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] flex items-center pt-8 pb-16 overflow-hidden bg-background"
    >
      {/* Background ambient radial gradients */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-400/5 dark:bg-indigo-500/5 blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Left Column: Heading & Text */}
          <div className="lg:col-span-7 flex flex-col text-center lg:text-left space-y-6">
            
            {/* Tag Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto lg:mx-0 inline-flex items-center gap-2 rounded-full border border-indigo-200/50 dark:border-indigo-800/30 bg-indigo-50/50 dark:bg-indigo-900/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300 w-fit select-none"
            >
              <Sparkles size={12} className="text-accent" />
              <span>Available for Internship &amp; Projects</span>
            </motion.div>

            {/* Typography Heading */}
            <h1 className="flex flex-col space-y-2 select-none">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight text-foreground leading-[0.95]"
              >
                King Jerome P.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
                className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight text-accent leading-[0.95]"
              >
                Lacerna
              </motion.span>
            </h1>

            {/* Sub-Headline description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="text-lg sm:text-[20px] text-secondary-text max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              {personalInfo.subTitle}
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              className="text-[17px] text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <Button 
                onClick={() => scrollToSection('projects')}
                variant="primary"
                className="w-full sm:w-auto"
              >
                <span>See My Work</span>
                <ArrowRight size={16} />
              </Button>
              <Button 
                onClick={() => scrollToSection('about')}
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <span>Read Biography</span>
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Parallax Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center items-center relative select-none">
            
            {/* Animated aura container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] aspect-square flex items-center justify-center"
            >
              {/* Floating Profile Image Container */}
              <motion.div
                style={{ x: imageX, y: imageY }}
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut'
                }}
                className="relative w-full h-full rounded-2xl overflow-hidden border border-border bg-card shadow-xl group hover:shadow-2xl transition-shadow duration-500"
              >
                {/* Subtle internal aura grid */}
                <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                {/* Profile Photo */}
                <img
                  src="/assets/images/Formal.png"
                  alt="King Jerome P. Lacerna"
                  className="w-full h-full object-cover object-top filter brightness-[0.96] dark:brightness-[0.92] group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Ambient glow edge */}
                <div className="absolute inset-0 border border-indigo-500/10 pointer-events-none rounded-2xl group-hover:border-indigo-500/30 transition-all duration-500" />
                
                {/* Bottom shading card layout */}
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background/90 to-transparent" />
                
                {/* Badge Overlay */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/90 dark:bg-zinc-900/90 border border-border backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-bold tracking-wider uppercase text-foreground">Available</span>
                </div>
              </motion.div>

              {/* Floating Skill Badge 1 (Top Left) */}
              <motion.div
                style={{ x: badge1X, y: badge1Y }}
                className="absolute -left-6 top-16 z-10 flex items-center gap-2 bg-background dark:bg-zinc-900 border border-border px-3 py-1.5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <span className="w-4 h-4 text-sky-400 font-extrabold text-[10px] flex items-center justify-center bg-sky-400/10 rounded">TS</span>
                <span className="text-xs font-bold text-foreground">TypeScript</span>
              </motion.div>

              {/* Floating Skill Badge 2 (Bottom Right) */}
              <motion.div
                style={{ x: badge2X, y: badge2Y }}
                className="absolute -right-6 bottom-16 z-10 flex items-center gap-2 bg-background dark:bg-zinc-900 border border-border px-3 py-1.5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <span className="w-4 h-4 text-indigo-500 font-extrabold text-[10px] flex items-center justify-center bg-indigo-500/10 rounded">NX</span>
                <span className="text-xs font-bold text-foreground">Next.js 15</span>
              </motion.div>

              {/* Floating Skill Badge 3 (Top Right) */}
              <motion.div
                className="absolute -right-4 top-8 z-10 flex items-center gap-2 bg-background dark:bg-zinc-900 border border-border px-3 py-1.5 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <span className="w-4 h-4 text-yellow-500 font-extrabold text-[10px] flex items-center justify-center bg-yellow-500/10 rounded">JS</span>
                <span className="text-xs font-bold text-foreground">JavaScript</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>

      {/* Down Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" onClick={() => scrollToSection('about')}>
        <span className="text-[10px] uppercase font-bold tracking-widest text-secondary-text">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} className="text-secondary-text" />
        </motion.div>
      </div>
    </section>
  );
}
