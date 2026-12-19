'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  LayoutGrid,
  GalleryHorizontalEnd,
  X,
  CheckCircle2,
  Star,
  GitFork,
} from 'lucide-react';
import { projectsData, Project } from '@/data/portfolioData';

const GithubIcon = ({ size = 14 }: { size?: number }) => (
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

const categories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'design', label: 'UI/UX' },
  { id: 'mobile', label: 'Mobile' },
] as const;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'design' | 'mobile'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = projectsData.filter((p) =>
    activeCategory === 'all' ? true : p.category === activeCategory
  );

  const total = filteredProjects.length;
  const safeIndex = total > 0 ? Math.min(currentIndex, total - 1) : 0;

  // Show 2 adjacent projects in carousel on desktop, or 1 if only 1 matches
  const visibleProjects =
    viewMode === 'grid'
      ? filteredProjects
      : total <= 2
      ? filteredProjects
      : [
          filteredProjects[safeIndex],
          filteredProjects[(safeIndex + 1) % total],
        ];

  const handleCategoryChange = (id: 'all' | 'web' | 'design' | 'mobile') => {
    setActiveCategory(id);
    setCurrentIndex(0);
  };

  const handlePrev = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const formatCounter = (n: number) => String(n).padStart(2, '0');

  return (
    <section id="projects" className="scroll-mt-8">
      <div className="bento-card p-4 sm:p-6 space-y-4 sm:space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Projects
              </h2>
              <span className="text-xs font-mono text-secondary-text bg-muted px-2 py-0.5 rounded-md border border-border/60">
                {formatCounter(safeIndex + 1)} / {formatCounter(total)}
              </span>
            </div>
            <p className="text-xs text-secondary-text mt-0.5">
              Web applications, mobile systems, and UI/UX blueprints. Click any card for details.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Carousel / Grid View Toggle */}
            <button
              onClick={() => setViewMode(viewMode === 'carousel' ? 'grid' : 'carousel')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-muted/50 hover:bg-muted text-xs font-medium text-foreground transition-colors cursor-pointer"
              title={viewMode === 'carousel' ? 'Show all projects in grid' : 'Compact carousel view'}
            >
              {viewMode === 'carousel' ? (
                <>
                  <LayoutGrid size={13} />
                  <span>View All</span>
                </>
              ) : (
                <>
                  <GalleryHorizontalEnd size={13} />
                  <span>Carousel</span>
                </>
              )}
            </button>

            {viewMode === 'carousel' && total > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-8 h-8 rounded-xl border border-border bg-muted/50 hover:bg-muted flex items-center justify-center text-foreground transition-colors cursor-pointer"
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-8 h-8 rounded-xl border border-border bg-muted/50 hover:bg-muted flex items-center justify-center text-foreground transition-colors cursor-pointer"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white'
                    : 'bg-muted/60 text-secondary-text hover:text-foreground hover:bg-muted border border-border/50'
                }`}
              >
                {cat.label}{' '}
                <span className={`font-mono text-[10px] ${isActive ? 'opacity-80' : 'opacity-60'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid / Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleProjects.map((project) => (
            <motion.article
              key={`${project.title}-${viewMode}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedProject(project)}
              data-cursor="Inspect"
              className="group rounded-xl border border-border bg-muted/25 hover:bg-muted/50 hover:border-accent/50 overflow-hidden flex flex-col justify-between transition-all duration-200 cursor-pointer"
            >
              <div>
                {/* Preview Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-black/75 text-white backdrop-blur-sm border border-white/10">
                      {project.category}
                    </span>
                    {project.year && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-black/75 text-zinc-200 backdrop-blur-sm border border-white/10">
                        {project.year}
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="p-4 space-y-2.5">
                  <div>
                    <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-xs font-medium text-secondary-text">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-secondary-text leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-background border border-border/70 text-secondary-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                className="px-4 py-3 border-t border-border/60 flex items-center justify-between gap-2 bg-card/40"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent text-white text-[11px] font-semibold hover:opacity-90 transition-opacity"
                    >
                      Live <ArrowUpRight size={12} />
                    </a>
                  )}
                  {!project.liveUrl && project.url.includes('figma.com') && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent text-white text-[11px] font-semibold hover:opacity-90 transition-opacity"
                    >
                      Figma <ExternalLink size={11} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background text-[11px] font-medium text-foreground hover:bg-muted transition-colors"
                    >
                      <GithubIcon size={12} />
                      Code
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-[11px] font-medium text-secondary-text group-hover:text-accent transition-colors cursor-pointer"
                >
                  Details →
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        {viewMode === 'carousel' && total > 1 && (
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {filteredProjects.map((project, idx) => (
              <button
                key={project.title}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to ${project.title}`}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === safeIndex
                    ? 'w-5 bg-accent'
                    : 'w-1.5 bg-border hover:bg-secondary-text'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bento-card bg-card shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90dvh]"
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-border flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-foreground">
                      {selectedProject.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-accent-soft text-accent">
                      {selectedProject.category}
                    </span>
                  </div>
                  {selectedProject.subtitle && (
                    <p className="text-xs text-secondary-text">{selectedProject.subtitle}</p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded-lg text-secondary-text hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Content (clean hidden scrollbar) */}
              <div className="p-4 sm:p-5 overflow-y-auto no-scrollbar space-y-4 sm:space-y-5">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-border bg-muted">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover"
                  />
                </div>

                <p className="text-sm text-secondary-text leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-muted border border-border text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                {selectedProject.features.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-secondary-text p-2.5 rounded-xl bg-muted/40 border border-border/50"
                        >
                          <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Workflow Steps */}
                {selectedProject.guideSteps.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
                      How It Works
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedProject.guideSteps.map((step, idx) => (
                        <div
                          key={step.title}
                          className="p-3 rounded-xl bg-muted/30 border border-border/50 space-y-1"
                        >
                          <span className="text-[10px] font-mono font-bold text-accent">
                            0{idx + 1} · {step.title}
                          </span>
                          <p className="text-xs text-secondary-text leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Repo Stats if present */}
                {selectedProject.repoStats && (
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-muted/40 border border-border/60 text-xs text-secondary-text">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1">
                        <Star size={13} className="text-amber-400" />
                        {selectedProject.repoStats.stars} stars
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={13} />
                        {selectedProject.repoStats.forks} forks
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.repoStats.languages.map((lang) => (
                        <span key={lang.name} className="font-mono text-[11px]">
                          {lang.name} {lang.percent}%
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Links */}
              <div className="px-4 sm:px-5 py-3 sm:py-3.5 border-t border-border bg-muted/20 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      Open Live App <ArrowUpRight size={14} />
                    </a>
                  )}
                  {selectedProject.url.includes('figma.com') && (
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors"
                    >
                      Figma Blueprint <ExternalLink size={13} />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:bg-muted transition-colors"
                    >
                      <GithubIcon size={14} />
                      Source Code
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-secondary-text hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
