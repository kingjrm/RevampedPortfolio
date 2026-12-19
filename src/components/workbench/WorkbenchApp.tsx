'use client';

import React, { useMemo, useState } from 'react';
import {
  Palette,
  Blend,
  Sparkles,
  AppWindow,
  Image as ImageIcon,
  Minimize2,
  Scissors,
  QrCode,
  ArrowLeftRight,
  Files,
  FileText,
  Ruler,
  Braces,
  GitCompare,
  Regex,
  KeyRound,
  ShieldCheck,
  Keyboard,
  Search,
  ArrowLeft,
  Terminal,
  Cpu,
  ChevronRight,
  Layers,
} from 'lucide-react';
import {
  workbenchCategories,
  workbenchTools,
  WorkbenchCategoryId,
  WorkbenchToolId,
  WorkbenchToolMeta,
} from '@/data/workbenchData';
import ChromaPrismTool from './tools/ChromaPrismTool';
import { AuraMeshTool, MotionForgeTool, IconMintTool } from './tools/DesignTools';
import {
  RasterBridgeTool,
  PixelSqueezeTool,
  VectorTrimTool,
  MatrixMarkTool,
} from './tools/MediaTools';
import {
  DataMorphTool,
  SheetCraftTool,
  DraftFlowTool,
  ScaleShiftTool,
} from './tools/DocumentTools';
import {
  StructLintTool,
  DeltaViewTool,
  PatternProbeTool,
  TokenLensTool,
} from './tools/DeveloperTools';
import { CipherKeyTool, KeystrokeLabTool } from './tools/ProductivityTools';

const toolIcons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Palette,
  Blend,
  Sparkles,
  AppWindow,
  ImageIcon,
  Minimize2,
  Scissors,
  QrCode,
  ArrowLeftRight,
  Files,
  FileText,
  Ruler,
  Braces,
  GitCompare,
  Regex,
  KeyRound,
  ShieldCheck,
  Keyboard,
};

function renderActiveTool(toolId: WorkbenchToolId) {
  switch (toolId) {
    case 'chromaprism':
      return <ChromaPrismTool />;
    case 'auramesh':
      return <AuraMeshTool />;
    case 'motionforge':
      return <MotionForgeTool />;
    case 'iconmint':
      return <IconMintTool />;
    case 'rasterbridge':
      return <RasterBridgeTool />;
    case 'pixelsqueeze':
      return <PixelSqueezeTool />;
    case 'vectortrim':
      return <VectorTrimTool />;
    case 'matrixmark':
      return <MatrixMarkTool />;
    case 'datamorph':
      return <DataMorphTool />;
    case 'sheetcraft':
      return <SheetCraftTool />;
    case 'draftflow':
      return <DraftFlowTool />;
    case 'scaleshift':
      return <ScaleShiftTool />;
    case 'structlint':
      return <StructLintTool />;
    case 'deltaview':
      return <DeltaViewTool />;
    case 'patternprobe':
      return <PatternProbeTool />;
    case 'tokenlens':
      return <TokenLensTool />;
    case 'cipherkey':
      return <CipherKeyTool />;
    case 'keystrokelab':
      return <KeystrokeLabTool />;
  }
}

export default function WorkbenchApp() {
  const [activeCategory, setActiveCategory] = useState<WorkbenchCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeToolId, setActiveToolId] = useState<WorkbenchToolId | null>(null);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return workbenchTools.filter((tool) => {
      const catMatch = activeCategory === 'all' || tool.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.code.includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const activeTool = useMemo(
    () => workbenchTools.find((t) => t.id === activeToolId) ?? null,
    [activeToolId]
  );

  const groupedSections = useMemo(() => {
    const cats = workbenchCategories.filter((c) => c.id !== 'all');
    if (activeCategory !== 'all') {
      const selected = cats.find((c) => c.id === activeCategory);
      return selected ? [{ category: selected, items: filteredTools }] : [];
    }
    return cats
      .map((cat) => ({
        category: cat,
        items: filteredTools.filter((t) => t.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredTools]);

  const renderToolCard = (tool: WorkbenchToolMeta) => {
    const Icon = toolIcons[tool.iconName] || Cpu;
    const isFeatured = Boolean(tool.featured);
    return (
      <div
        key={tool.id}
        onClick={() => setActiveToolId(tool.id)}
        data-cursor="Launch"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveToolId(tool.id);
          }
        }}
        className={`group rounded-xl border p-4 flex flex-col justify-between gap-3.5 transition-all cursor-pointer ${
          isFeatured
            ? 'bg-accent-soft/60 border-accent/40 hover:border-accent md:col-span-2'
            : 'bg-muted/30 border-border/70 hover:bg-muted/55 hover:border-accent/45'
        }`}
      >
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  isFeatured
                    ? 'bg-accent text-white shadow-md shadow-accent/25'
                    : 'bg-accent-soft text-accent'
                }`}
              >
                <Icon size={17} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-secondary-text">{tool.code}</span>
                  <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                    {tool.name}
                  </h3>
                  {tool.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent text-white">
                      {tool.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] font-medium text-accent">{tool.tagline}</p>
              </div>
            </div>

            <ChevronRight
              size={15}
              className="text-secondary-text group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
            />
          </div>

          <p className="text-xs text-secondary-text leading-relaxed">{tool.description}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
            Client-Side · Zero Upload
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground group-hover:text-accent transition-colors">
            Open Module
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Built-in System Header Shell */}
      <div className="bento-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-accent-soft border border-accent/25 text-accent text-[11px] font-semibold">
              <Terminal size={12} />
              <span>SideLab OS · Built-In Portfolio System</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Browser Utility Suite
            </h1>
            <p className="text-xs text-secondary-text max-w-2xl">
              An integrated suite of {workbenchTools.length} client-side side projects—convert assets,
              inspect tokens, assemble PDFs, or build WCAG-checked palettes right inside the portfolio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            <button
              onClick={() => setActiveToolId('chromaprism')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Palette size={14} />
              Launch ChromaPrism
            </button>
          </div>
        </div>

        {/* System Status & Search Bar */}
        {!activeTool && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-border/70">
            <div className="flex flex-wrap items-center gap-1.5">
              {workbenchCategories.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? workbenchTools.length
                    : workbenchTools.filter((t) => t.category === cat.id).length;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-accent text-white'
                        : 'bg-muted/60 text-secondary-text hover:text-foreground hover:bg-muted border border-border/60'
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

            <div className="relative w-full sm:w-56">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-text pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter modules..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Active Module Workspace View vs Organized Module Directory */}
      {activeTool ? (
        <div className="bento-card overflow-hidden">
          {/* Built-in Window Title Bar */}
          <div className="px-5 py-3.5 border-b border-border bg-muted/35 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveToolId(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-accent/50 text-xs font-medium text-foreground cursor-pointer"
              >
                <ArrowLeft size={13} />
                All Modules
              </button>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-accent font-bold">
                  #{activeTool.code}
                </span>
                <h2 className="text-sm sm:text-base font-bold text-foreground">
                  {activeTool.name}
                </h2>
                <span className="hidden sm:inline text-xs text-secondary-text">
                  · {activeTool.tagline}
                </span>
              </div>
            </div>

            {/* Quick Module Switcher Dropdown */}
            <div className="flex items-center gap-2">
              <Layers size={13} className="text-secondary-text hidden sm:block" />
              <select
                aria-label="Switch active module"
                value={activeTool.id}
                onChange={(e) => setActiveToolId(e.target.value as WorkbenchToolId)}
                className="px-2.5 py-1.5 rounded-lg bg-background border border-border text-xs text-foreground cursor-pointer"
              >
                {workbenchTools.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.code} · {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Module Body */}
          <div className="p-5 sm:p-6 space-y-4">
            <p className="text-xs text-secondary-text">{activeTool.description}</p>
            {renderActiveTool(activeTool.id)}
          </div>
        </div>
      ) : groupedSections.length > 0 ? (
        <div className="space-y-4">
          {groupedSections.map(({ category, items }) => (
            <div key={category.id} className="bento-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-border/60 pb-3">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                    {category.label}
                  </h2>
                  <p className="text-xs text-secondary-text">{category.description}</p>
                </div>
                <span className="text-[11px] font-mono text-secondary-text">
                  {items.length} module{items.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {items.map((tool) => renderToolCard(tool))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bento-card p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-foreground">No matching modules found</p>
          <p className="text-xs text-secondary-text">
            Try clearing your search filter or switching back to All Modules.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-2 px-3.5 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
