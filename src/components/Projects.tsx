'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './ui/Container';
import SectionTitle from './ui/SectionTitle';
import Button from './ui/Button';
import { projectsData, Project } from '@/data/portfolioData';
import { ExternalLink, Star, GitFork, ArrowUpRight } from 'lucide-react';

const GithubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Applications' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'design', label: 'UI/UX Design' }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === 'all') return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-24 border-t border-border bg-background">
      <Container>
        <SectionTitle
          badge="Portfolio"
          title="Featured Projects"
          subtitle="A handpicked collection of applications and user interface blueprints, demonstrating technical range and design clarity."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer outline-none ${
                activeCategory === cat.id
                  ? 'bg-accent text-white shadow-sm'
                  : 'bg-muted hover:bg-zinc-200 dark:hover:bg-zinc-800 text-secondary-text hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid of Projects */}
        <motion.div 
          layout
          className="grid gap-8 md:grid-cols-2 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.5, 
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.05 
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg hover:border-indigo-500/30 dark:hover:border-indigo-500/25 transition-all duration-500 hover:-translate-y-2 cursor-default"
              >
                <div>
                  {/* Image container with zoom */}
                  <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-[1.03] transition-all duration-700 ease-out"
                      loading="lazy"
                    />
                    
                    {/* Top Right Type Tag */}
                    <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold rounded-full bg-background/90 dark:bg-zinc-900/90 text-foreground border border-border/60 shadow-sm backdrop-blur-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <h3 className="text-2xl font-extrabold text-foreground group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-secondary-text leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Features list */}
                    {project.features && project.features.length > 0 && (
                      <ul className="space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {project.features.slice(0, 3).map((feat, fidx) => (
                          <li key={fidx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Tech tag capsule row */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-muted text-secondary-text border border-border/40 uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer details: Stats & Call to actions */}
                <div className="p-6 sm:p-8 pt-0 border-t border-border/30 mt-auto">
                  
                  {/* GitHub Repo stats */}
                  <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500 mb-5">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Star size={12} />
                        {project.repoStats.stars}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork size={12} />
                        {project.repoStats.forks}
                      </span>
                    </div>

                    {/* Languages capsules */}
                    <div className="flex gap-2">
                      {project.repoStats.languages.slice(0, 2).map((lang) => (
                        <span key={lang.name} className="font-semibold text-[10px]">
                          {lang.name} <span className="opacity-60">{lang.percent}%</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-indigo-600 dark:bg-indigo-500 text-white px-4 py-2.5 rounded-full hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-colors duration-300 shadow-sm"
                      >
                        <span>Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {project.url.includes('figma.com') && !project.liveUrl && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-accent text-white px-4 py-2.5 rounded-full hover:bg-accent/90 transition-colors duration-300 shadow-sm"
                      >
                        <span>Figma</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-full border border-border text-foreground hover:bg-muted transition-colors duration-300 ${
                        project.liveUrl || project.url.includes('figma.com') ? 'w-auto' : 'flex-1'
                      }`}
                      aria-label="View source repository"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
