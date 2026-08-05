'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';
import { personalInfo } from '@/data/portfolioData';
import { Award, GraduationCap, Calendar, Download, Sparkles, CheckCircle2, X } from 'lucide-react';

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="about" className="py-24 border-t border-border bg-background relative overflow-hidden">
      
      {/* Background decoration */}
      <div 
        className="absolute top-1/2 left-10 w-72 h-72 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <Container>
        <SectionTitle
          badge="Biography"
          title="From Curiosity to Craft"
          subtitle="How I became a web developer and designer through passion, persistent learning, and pixel-perfect execution."
        />

        <div className="grid gap-12 lg:grid-cols-12 items-start mt-8">
          
          {/* Left Column: Biography & Quick Facts */}
          <div className="lg:col-span-7 space-y-8 text-[17px] leading-relaxed text-secondary-text">
            <div className="space-y-4">
              <p>
                My journey in technology started with a fundamental question: <span className="font-semibold text-foreground">how does the digital world really function?</span> What started as curious experimentation quickly evolved into a passion for crafting software that is functional, aesthetic, and human-first.
              </p>
              <p>
                As a senior IT student specializing in Service Management at <span className="font-semibold text-foreground">Batangas State University</span>, I focus on bridging the gap between development and design. I love creating digital solutions that address actual problems—ranging from system management dashboards to community tools.
              </p>
              <p>
                I prioritize clean structures, accessible styling, semantic markup, and delightful transitions. In every project, I aim to maintain codebases that are highly performant and user interfaces that feel smooth and native.
              </p>
            </div>

            {/* Quick Facts Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex gap-3 p-4 rounded-xl border border-border bg-card shadow-sm">
                <CheckCircle2 className="text-accent flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">UI/UX Mindset</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Creating interfaces with strict alignment and harmonious typography.</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-4 rounded-xl border border-border bg-card shadow-sm">
                <CheckCircle2 className="text-accent flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Technical Alignment</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Structuring clean folders and responsive design logic.</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 rounded-xl border border-border bg-card shadow-sm">
                <CheckCircle2 className="text-accent flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">Product Strategy</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Focusing on target metrics and clean user onboarding flows.</p>
                </div>
              </div>

              <div className="flex gap-3 p-4 rounded-xl border border-border bg-card shadow-sm">
                <CheckCircle2 className="text-accent flex-shrink-0" size={20} />
                <div>
                  <h4 className="font-semibold text-foreground text-sm">IT Service Focus</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Adhering to service level objectives and performance practices.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-wrap gap-4">
              <a href={personalInfo.resumeUrl} download className="inline-block">
                <Button variant="primary">
                  <Download size={15} />
                  <span>Download Resume</span>
                </Button>
              </a>
              <Button variant="outline" onClick={() => setIsModalOpen(true)}>
                <span>View Semestral GWAs</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Academics & Radial Grade Tracker */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* University Card */}
            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm flex flex-col justify-between hover:border-indigo-500/25 transition-all duration-300">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider block mb-1">Undergraduate Program</span>
                  <h3 className="text-xl font-bold text-foreground">BatStateU TNEU - Lipa</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    Bachelor of Science in Information Technology (Service Management)
                  </p>
                </div>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-muted border border-border text-foreground flex-shrink-0">
                  2022 – 2026
                </span>
              </div>

              {/* Radial GWA Tracker */}
              <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-muted/50 border border-border/60 my-2 relative overflow-hidden">
                <div className="absolute -left-6 -top-6 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
                
                {/* SVG circular progress */}
                <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Circle */}
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      className="text-zinc-200 dark:text-zinc-800" 
                      strokeWidth="8" 
                      stroke="currentColor" 
                      fill="transparent" 
                    />
                    {/* Foreground Circle - GWA 1.42 is roughly 88% on our scale */}
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="40" 
                      className="text-accent" 
                      strokeWidth="8" 
                      strokeDasharray="251.2" 
                      strokeDashoffset="30" 
                      strokeLinecap="round" 
                      stroke="currentColor" 
                      fill="transparent" 
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-foreground">{personalInfo.gwa}</span>
                    <span className="text-[8px] uppercase tracking-wider text-accent font-black">GWA</span>
                  </div>
                </div>

                <div className="flex-1 text-center sm:text-left space-y-2">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200/20 dark:border-emerald-800/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Dean's Lister
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {personalInfo.gwaDetails}
                  </p>
                </div>
              </div>
            </div>

            {/* High School Card */}
            <div className="p-6 rounded-2xl border border-border bg-card shadow-sm flex flex-col justify-between hover:border-indigo-500/25 transition-all duration-300">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-wider block mb-1">Secondary Education</span>
                  <h3 className="text-xl font-bold text-foreground">Pansol Integrated HS</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                    Science, Technology, Engineering, and Mathematics (STEM)
                  </p>
                </div>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-muted border border-border text-foreground flex-shrink-0">
                  2020 – 2022
                </span>
              </div>
              <p className="text-xs text-secondary-text leading-relaxed mt-2 pl-1.5 border-l-2 border-indigo-500/35">
                Graduated with <span className="font-semibold text-foreground">High Honors</span>. Built fundamental strengths in quantitative logic, algorithmic thinking, and structural science systems.
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Semestral GWA Modal Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/40 dark:bg-zinc-950/70 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground">Semestral Academic GWAs</h3>
                  <p className="text-xs text-zinc-500">Official grades achieved at BatStateU Lipa Campus</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-foreground hover:bg-muted transition-colors cursor-pointer outline-none"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable list */}
              <div className="p-6 overflow-y-auto space-y-3">
                {personalInfo.semesters.map((sem, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3.5 bg-muted/40 border border-border/50 rounded-xl hover:border-indigo-500/20 transition-colors"
                  >
                    <div>
                      <span className="text-xs font-bold text-zinc-400 block">{sem.name}</span>
                      <span className="text-sm font-semibold text-foreground">BatStateU TNEU Lipa</span>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-bold text-accent block">{sem.gwa}</span>
                      <span className="text-[9px] uppercase tracking-wider font-extrabold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-200/20">
                        {sem.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-muted/20 border-t border-border flex justify-end">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
