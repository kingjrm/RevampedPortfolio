'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';
import { personalInfo } from '@/data/portfolioData';
import { Mail, FileText, Send, ArrowRight } from 'lucide-react';

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const socialLinks = [
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:${personalInfo.email}`,
      value: personalInfo.email,
      color: 'hover:text-red-500 hover:border-red-500/20'
    },
    {
      name: 'LinkedIn',
      icon: LinkedinIcon,
      url: personalInfo.linkedin,
      value: 'king-jerome-lacerna',
      color: 'hover:text-sky-500 hover:border-sky-500/20'
    },
    {
      name: 'GitHub',
      icon: GithubIcon,
      url: personalInfo.github,
      value: 'kingjrm',
      color: 'hover:text-purple-500 hover:border-purple-500/20'
    }
  ];

  return (
    <section id="contact" className="py-24 border-t border-border bg-background relative overflow-hidden">
      
      {/* Background gradients */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />

      <Container>
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          
          <SectionTitle
            badge="Get in Touch"
            title="Let's build something remarkable"
            subtitle="I'm currently seeking internship opportunities, development roles, and project collaborations. Feel free to reach out!"
          />

          {/* Social Channels List */}
          <div className="grid gap-4 w-full max-w-md my-8">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target={social.name !== 'Email' ? '_blank' : undefined}
                  rel={social.name !== 'Email' ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border border-border bg-card shadow-sm transition-all duration-300 ${social.color} group`}
                >
                  <div className="w-10 h-10 rounded-lg bg-muted text-secondary-text flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 group-hover:text-accent transition-all duration-300">
                    <Icon size={18} />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">
                      {social.name}
                    </span>
                    <span className="text-sm font-semibold text-foreground">
                      {social.value}
                    </span>
                  </div>
                  <ArrowRight size={14} className="ml-auto text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              );
            })}
          </div>

          {/* Call to action resume */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <a href={`mailto:${personalInfo.email}`} className="w-full sm:w-auto">
              <Button variant="primary" className="w-full">
                <span>Start Conversation</span>
                <Send size={14} />
              </Button>
            </a>
            <a href={personalInfo.resumeUrl} download className="w-full sm:w-auto">
              <Button variant="outline" className="w-full">
                <FileText size={14} />
                <span>Get PDF Resume</span>
              </Button>
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
}
