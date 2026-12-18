'use client';

import React, { useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, Sparkles, ShieldCheck } from 'lucide-react';

type HarmonyMode = 'analogous' | 'complementary' | 'triadic' | 'split' | 'monochromatic';
type ExportFormat = 'css' | 'tailwind' | 'json';

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface HSL {
  h: number;
  s: number;
  l: number;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return '#' + cleaned.toUpperCase();
  }
  return null;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (v: number) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

function relativeLuminance({ r, g, b }: RGB): number {
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: RGB, b: RGB): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return (bright + 0.05) / (dark + 0.05);
}

function buildHarmonyPalette(baseHsl: HSL, mode: HarmonyMode): { role: string; hex: string }[] {
  const make = (hOffset: number, sDelta = 0, lDelta = 0) =>
    rgbToHex(
      hslToRgb({
        h: (baseHsl.h + hOffset + 360) % 360,
        s: clamp(baseHsl.s + sDelta, 12, 95),
        l: clamp(baseHsl.l + lDelta, 14, 88),
      })
    );

  switch (mode) {
    case 'analogous':
      return [
        { role: 'Primary', hex: make(0) },
        { role: 'Warm Shift', hex: make(-28, -4, 6) },
        { role: 'Cool Shift', hex: make(28, -4, -6) },
        { role: 'Soft Tint', hex: make(14, -18, 28) },
        { role: 'Deep Anchor', hex: make(-14, 6, -24) },
      ];
    case 'complementary':
      return [
        { role: 'Primary', hex: make(0) },
        { role: 'Complement', hex: make(180) },
        { role: 'Primary Tint', hex: make(0, -14, 26) },
        { role: 'Complement Soft', hex: make(180, -18, 22) },
        { role: 'Deep Ink', hex: make(180, -10, -28) },
      ];
    case 'triadic':
      return [
        { role: 'Primary', hex: make(0) },
        { role: 'Triad A', hex: make(120, -4, 2) },
        { role: 'Triad B', hex: make(240, -4, 2) },
        { role: 'Highlight', hex: make(120, -18, 28) },
        { role: 'Shadow', hex: make(240, 4, -24) },
      ];
    case 'split':
      return [
        { role: 'Primary', hex: make(0) },
        { role: 'Split Left', hex: make(150) },
        { role: 'Split Right', hex: make(210) },
        { role: 'Surface Tint', hex: make(0, -24, 32) },
        { role: 'Contrast Base', hex: make(180, -12, -26) },
      ];
    case 'monochromatic':
      return [
        { role: 'Base', hex: make(0) },
        { role: 'Tint 200', hex: make(0, -12, 28) },
        { role: 'Tint 300', hex: make(0, -6, 14) },
        { role: 'Shade 700', hex: make(0, 4, -14) },
        { role: 'Shade 900', hex: make(0, 8, -28) },
      ];
  }
}

export default function ChromaPrismTool() {
  const [hex, setHex] = useState('#7C3AED');
  const [hexDraft, setHexDraft] = useState('#7C3AED');
  const [harmony, setHarmony] = useState<HarmonyMode>('analogous');
  const [exportFormat, setExportFormat] = useState<ExportFormat>('css');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const rgb = useMemo(() => hexToRgb(hex), [hex]);
  const hsl = useMemo(() => rgbToHsl(rgb), [rgb]);

  const palette = useMemo(() => buildHarmonyPalette(hsl, harmony), [hsl, harmony]);

  const shadeScale = useMemo(() => {
    const steps = [
      { stop: '100', l: 92 },
      { stop: '300', l: 74 },
      { stop: '500', l: 55 },
      { stop: '700', l: 38 },
      { stop: '900', l: 20 },
    ];
    return steps.map((st) => ({
      stop: st.stop,
      hex: rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: st.l })),
    }));
  }, [hsl.h, hsl.s]);

  const contrastOnWhite = useMemo(() => contrastRatio(rgb, { r: 255, g: 255, b: 255 }), [rgb]);
  const contrastOnDark = useMemo(() => contrastRatio(rgb, { r: 9, g: 9, b: 12 }), [rgb]);

  const updateFromHex = (value: string) => {
    setHexDraft(value);
    const norm = normalizeHex(value);
    if (norm) setHex(norm);
  };

  const updateFromRgb = (part: keyof RGB, val: number) => {
    const next = { ...rgb, [part]: clamp(val || 0, 0, 255) };
    const nextHex = rgbToHex(next);
    setHex(nextHex);
    setHexDraft(nextHex);
  };

  const updateFromHsl = (part: keyof HSL, val: number) => {
    const max = part === 'h' ? 360 : 100;
    const next = { ...hsl, [part]: clamp(val || 0, 0, max) };
    const nextHex = rgbToHex(hslToRgb(next));
    setHex(nextHex);
    setHexDraft(nextHex);
  };

  const randomizeBase = () => {
    const randHex = rgbToHex(
      hslToRgb({
        h: Math.floor(Math.random() * 360),
        s: 62 + Math.floor(Math.random() * 24),
        l: 45 + Math.floor(Math.random() * 18),
      })
    );
    setHex(randHex);
    setHexDraft(randHex);
  };

  const exportSnippet = useMemo(() => {
    if (exportFormat === 'css') {
      const lines = palette.map(
        (item, idx) => `  --color-${item.role.toLowerCase().replace(/\s+/g, '-')}: ${item.hex}; /* #${idx + 1} */`
      );
      return `:root {\n${lines.join('\n')}\n}`;
    }
    if (exportFormat === 'tailwind') {
      const lines = palette.map(
        (item) => `  --color-brand-${item.role.toLowerCase().replace(/\s+/g, '-')}: ${item.hex};`
      );
      return `@theme {\n${lines.join('\n')}\n}`;
    }
    return JSON.stringify(
      Object.fromEntries(palette.map((p) => [p.role.toLowerCase().replace(/\s+/g, '_'), p.hex])),
      null,
      2
    );
  }, [palette, exportFormat]);

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard denial
    }
  };

  const textOnPrimary = contrastOnWhite >= 4.5 ? '#FFFFFF' : '#09090B';

  return (
    <div className="space-y-5">
      {/* Top Controls: Color Picker + Converters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Base Color & Picker */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              Base Seed Color
            </span>
            <button
              onClick={randomizeBase}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background border border-border hover:border-accent/50 text-[11px] font-medium text-foreground cursor-pointer transition-colors"
            >
              <RefreshCw size={12} />
              Randomize
            </button>
          </div>

          <div className="flex items-center gap-3">
            <label className="relative w-14 h-14 rounded-xl border border-border overflow-hidden shrink-0 cursor-pointer shadow-inner">
              <input
                type="color"
                value={hex}
                onChange={(e) => updateFromHex(e.target.value)}
                aria-label="Pick seed color"
                className="absolute inset-0 w-[150%] h-[150%] -top-2 -left-2 cursor-pointer"
              />
            </label>
            <div className="flex-1 space-y-1.5">
              <label className="text-[11px] font-medium text-secondary-text block">HEX</label>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={hexDraft}
                  onChange={(e) => updateFromHex(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
                />
                <button
                  onClick={() => copyText(hex, 'hex')}
                  aria-label="Copy HEX"
                  className="p-2 rounded-lg bg-background border border-border hover:bg-muted text-secondary-text hover:text-foreground cursor-pointer"
                >
                  {copiedKey === 'hex' ? <Check size={13} className="text-accent" /> : <Copy size={13} />}
                </button>
              </div>
            </div>
          </div>

          {/* WCAG Contrast Matrix */}
          <div className="pt-2 border-t border-border/60 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-secondary-text">
              <ShieldCheck size={13} className="text-accent" />
              WCAG Contrast Audit
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-lg bg-white text-zinc-900 border border-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-medium text-zinc-500 block">On Light</span>
                  <span className="text-xs font-bold font-mono">{contrastOnWhite.toFixed(2)}:1</span>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-zinc-900 text-white">
                  {contrastOnWhite >= 7 ? 'AAA' : contrastOnWhite >= 4.5 ? 'AA' : 'Large'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#09090C] text-zinc-100 border border-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-medium text-zinc-400 block">On Dark</span>
                  <span className="text-xs font-bold font-mono">{contrastOnDark.toFixed(2)}:1</span>
                </div>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-100 border border-zinc-700">
                  {contrastOnDark >= 7 ? 'AAA' : contrastOnDark >= 4.5 ? 'AA' : 'Large'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RGB & HSL Synchronized Sliders */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              RGB &amp; HSL Channels
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => copyText(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, 'rgb')}
                className="px-2 py-1 rounded-md bg-background border border-border text-[10px] font-mono text-secondary-text hover:text-foreground cursor-pointer"
              >
                {copiedKey === 'rgb' ? 'Copied RGB' : `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}
              </button>
              <button
                onClick={() => copyText(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, 'hsl')}
                className="px-2 py-1 rounded-md bg-background border border-border text-[10px] font-mono text-secondary-text hover:text-foreground cursor-pointer"
              >
                {copiedKey === 'hsl' ? 'Copied HSL' : `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* RGB */}
            <div className="space-y-2">
              {(['r', 'g', 'b'] as const).map((ch) => (
                <div key={ch} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="uppercase text-secondary-text">{ch}</span>
                    <span className="text-foreground font-semibold">{rgb[ch]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={rgb[ch]}
                    onChange={(e) => updateFromRgb(ch, Number(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>
              ))}
            </div>

            {/* HSL */}
            <div className="space-y-2">
              {[
                { key: 'h' as const, label: 'Hue (°)', max: 360 },
                { key: 's' as const, label: 'Saturation (%)', max: 100 },
                { key: 'l' as const, label: 'Lightness (%)', max: 100 },
              ].map((item) => (
                <div key={item.key} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-secondary-text">{item.label}</span>
                    <span className="text-foreground font-semibold">{hsl[item.key]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={item.max}
                    value={hsl[item.key]}
                    onChange={(e) => updateFromHsl(item.key, Number(e.target.value))}
                    className="w-full accent-[var(--accent)] cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Tonal Scale Ramp */}
          <div className="pt-2 border-t border-border/60">
            <span className="text-[11px] font-medium text-secondary-text block mb-1.5">
              Generated Tonal Ramp (Click to copy)
            </span>
            <div className="grid grid-cols-5 gap-1.5">
              {shadeScale.map((s) => (
                <button
                  key={s.stop}
                  onClick={() => copyText(s.hex, `ramp-${s.stop}`)}
                  className="group rounded-lg overflow-hidden border border-border/70 text-left cursor-pointer"
                >
                  <div className="h-7 w-full" style={{ backgroundColor: s.hex }} />
                  <div className="px-1.5 py-1 bg-background text-[10px] font-mono flex items-center justify-between">
                    <span className="text-secondary-text">{s.stop}</span>
                    <span className="text-foreground truncate">
                      {copiedKey === `ramp-${s.stop}` ? '✓' : s.hex}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Harmony Modes + Live UI Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Harmony Swatches */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-foreground">
              Harmony Palette
            </span>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'analogous', label: 'Analogous' },
                  { id: 'complementary', label: 'Complement' },
                  { id: 'triadic', label: 'Triadic' },
                  { id: 'split', label: 'Split' },
                  { id: 'monochromatic', label: 'Mono' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setHarmony(m.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                    harmony === m.id
                      ? 'bg-accent text-white'
                      : 'bg-background border border-border text-secondary-text hover:text-foreground'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {palette.map((swatch) => (
              <button
                key={swatch.role}
                onClick={() => copyText(swatch.hex, `swatch-${swatch.role}`)}
                className="rounded-xl overflow-hidden border border-border bg-background hover:border-accent/60 transition-colors text-left cursor-pointer"
              >
                <div className="h-16 w-full" style={{ backgroundColor: swatch.hex }} />
                <div className="p-2 space-y-0.5">
                  <p className="text-[11px] font-semibold text-foreground truncate">{swatch.role}</p>
                  <p className="text-[10px] font-mono text-secondary-text">
                    {copiedKey === `swatch-${swatch.role}` ? 'Copied!' : swatch.hex}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live UI Component Preview */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-3 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground">
            <Sparkles size={13} className="text-accent" />
            Live UI Preview
          </div>

          <div
            className="rounded-xl p-4 border space-y-3 transition-colors"
            style={{
              backgroundColor: palette[4]?.hex || '#111116',
              borderColor: palette[1]?.hex || '#222226',
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                style={{
                  backgroundColor: palette[3]?.hex || '#EDE9FE',
                  color: '#09090B',
                }}
              >
                Live Preview
              </span>
              <span className="text-[10px] font-mono text-white/75">{hex}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Component Surface</p>
              <p className="text-[11px] text-white/75 mt-0.5">
                Preview your generated harmony tokens on a real card before exporting.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span
                className="px-3 py-1.5 rounded-lg text-[11px] font-semibold"
                style={{ backgroundColor: palette[0]?.hex, color: textOnPrimary }}
              >
                Primary Action
              </span>
              <span
                className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border"
                style={{ borderColor: palette[2]?.hex, color: '#FFFFFF' }}
              >
                Secondary
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Export Bar */}
      <div className="p-4 rounded-xl bg-muted/35 border border-border/70 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'css', label: 'CSS Variables' },
                { id: 'tailwind', label: 'Tailwind @theme' },
                { id: 'json', label: 'JSON Tokens' },
              ] as const
            ).map((fmt) => (
              <button
                key={fmt.id}
                onClick={() => setExportFormat(fmt.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                  exportFormat === fmt.id
                    ? 'bg-accent text-white'
                    : 'bg-background border border-border text-secondary-text hover:text-foreground'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => copyText(exportSnippet, 'export')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-[11px] font-semibold hover:opacity-90 cursor-pointer"
          >
            {copiedKey === 'export' ? <Check size={12} /> : <Copy size={12} />}
            {copiedKey === 'export' ? 'Copied Code' : 'Copy Export'}
          </button>
        </div>

        <pre className="p-3 rounded-lg bg-background border border-border text-[11px] font-mono text-foreground overflow-x-auto">
          {exportSnippet}
        </pre>
      </div>
    </div>
  );
}
