'use client';

import React from 'react';
import { personalInfo } from '@/data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400 dark:text-zinc-500">
        <div>
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-6">
          <a 
            href={personalInfo.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-300"
          >
            LinkedIn
          </a>
          <a 
            href={personalInfo.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-300"
          >
            GitHub
          </a>
          <a 
            href={`mailto:${personalInfo.email}`}
            className="hover:text-foreground transition-colors duration-300"
          >
            Email
          </a>
        </div>
        <div>
          <p className="font-semibold tracking-wider text-accent uppercase select-none">
            Handcrafted with precision
          </p>
        </div>
      </div>
    </footer>
  );
}
