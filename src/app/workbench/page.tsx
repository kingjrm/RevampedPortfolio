'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import GrainEffect from '@/components/GrainEffect';
import WorkbenchApp from '@/components/workbench/WorkbenchApp';

export default function WorkbenchPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Tactile Grain Texture */}
      <GrainEffect />

      {/* Left Fixed Icon Rail (Desktop) + Compact Top Header (Mobile) */}
      <Navbar />

      {/* Centered Built-In SideLab System */}
      <main className="md:pl-16">
        <div className="mx-auto max-w-[960px] px-3.5 sm:px-6 pt-5 pb-24 md:py-10">
          <WorkbenchApp />
        </div>
      </main>
    </div>
  );
}
