'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  User,
  FolderGit2,
  Briefcase,
  Cpu,
  Award,
  Sun,
  Moon,
  Mail,
  FileDown,
  TerminalSquare,
} from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'credentials', label: 'Honors', icon: Award },
];

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const isWorkbench = pathname?.startsWith('/workbench');

  const [activeSection, setActiveSection] = useState('overview');
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const shouldBeDark = savedTheme ? savedTheme === 'dark' : true;

    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isWorkbench) return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isWorkbench]);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const scrollToSection = (id: string) => {
    if (isWorkbench) {
      router.push(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const yOffset = window.innerWidth < 768 ? -76 : -24;
      const top = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <>
      {/* Desktop Fixed Left Icon-Rail */}
      <aside
        aria-label="Primary navigation"
        className="hidden md:flex fixed left-0 top-0 bottom-0 w-16 z-40 flex-col items-center justify-between py-5 border-r border-border bg-card/90 backdrop-blur-md"
      >
        {/* Top Monogram / Avatar */}
        <button
          onClick={() => scrollToSection('overview')}
          title={personalInfo.name}
          className="group relative w-10 h-10 rounded-xl overflow-hidden border border-border hover:border-accent transition-colors cursor-pointer"
        >
          <Image
            src="/assets/images/Formal.png"
            alt={personalInfo.name}
            width={40}
            height={40}
            className="w-full h-full object-cover object-top"
          />
          <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-card-elevated border border-border text-xs font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
            {personalInfo.shortName}
          </span>
        </button>

        {/* Center Section Navigation Icons + Built-In SideLab System Tab */}
        <nav className="flex flex-col items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !isWorkbench && activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white shadow-md shadow-accent/25'
                    : 'text-secondary-text hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon size={18} />
                <span className="pointer-events-none absolute left-14 px-2.5 py-1 rounded-md bg-card-elevated border border-border text-xs font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  {item.label}
                </span>
              </button>
            );
          })}

          <div className="w-6 h-px bg-border my-1" />

          {/* Dedicated Side Tab for Built-In Side Projects System */}
          <Link
            href="/workbench"
            aria-label="SideLab System (Built-in Tools)"
            className={`group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 border ${
              isWorkbench
                ? 'bg-accent text-white border-accent shadow-md shadow-accent/25'
                : 'bg-accent-soft/70 text-accent border-accent/30 hover:bg-accent hover:text-white'
            }`}
          >
            <TerminalSquare size={18} />
            <span className="pointer-events-none absolute left-14 px-2.5 py-1 rounded-md bg-card-elevated border border-border text-xs font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
              SideLab · Built-in Tools
            </span>
          </Link>
        </nav>

        {/* Bottom Utility & Social Links */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-secondary-text hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <div className="w-6 h-px bg-border my-0.5" />

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
          >
            <LinkedinIcon size={15} />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
          >
            <GithubIcon size={15} />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            title="Send Email"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
          >
            <Mail size={15} />
          </a>
        </div>
      </aside>

      {/* Mobile Compact Top Header */}
      <header className="md:hidden sticky top-0 z-40 w-full border-b border-border bg-card/90 backdrop-blur-md">
        <div className="px-3.5 h-13 flex items-center justify-between gap-2">
          <button
            onClick={() => scrollToSection('overview')}
            className="flex items-center gap-2 text-left cursor-pointer shrink-0"
          >
            <Image
              src="/assets/images/Formal.png"
              alt={personalInfo.name}
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg object-cover object-top border border-border"
            />
            <span className="text-sm font-bold tracking-tight text-foreground">
              {personalInfo.shortName}
              <span className="text-accent">.</span>
            </span>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href="/workbench"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                isWorkbench
                  ? 'bg-accent text-white'
                  : 'bg-accent-soft text-accent border border-accent/30'
              }`}
            >
              <TerminalSquare size={13} />
              <span>SideLab</span>
            </Link>
            <a
              href={personalInfo.resumeUrl}
              download
              aria-label="Download Resume"
              className="p-2 rounded-lg text-secondary-text hover:text-foreground hover:bg-muted transition-colors"
            >
              <FileDown size={16} />
            </a>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg text-secondary-text hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom App Dock (thumb-friendly across 320px+ screens) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-border bg-card/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-6 h-14 px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = !isWorkbench && activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-accent'
                    : 'text-secondary-text hover:text-foreground'
                }`}
              >
                <Icon size={16} />
                <span className="truncate max-w-full px-0.5">{item.label}</span>
              </button>
            );
          })}

          <Link
            href="/workbench"
            className={`flex flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-semibold transition-colors ${
              isWorkbench
                ? 'text-accent'
                : 'text-secondary-text hover:text-foreground'
            }`}
          >
            <TerminalSquare size={16} />
            <span className="truncate max-w-full px-0.5">SideLab</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
