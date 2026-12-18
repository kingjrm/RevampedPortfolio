'use client';

import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Plus, Trash2, Upload } from 'lucide-react';
import { downloadBlob } from './shared';

/* ------------------------------------------------------------------ */
/* 1. AuraMesh (Gradient Generator)                                   */
/* ------------------------------------------------------------------ */
export function AuraMeshTool() {
  const [kind, setKind] = useState<'linear' | 'radial' | 'conic'>('linear');
  const [angle, setAngle] = useState(135);
  const [stops, setStops] = useState([
    { color: '#7C3AED', pos: 0 },
    { color: '#EC4899', pos: 52 },
    { color: '#38BDF8', pos: 100 },
  ]);
  const [copied, setCopied] = useState(false);

  const cssValue = useMemo(() => {
    const sorted = [...stops]
      .sort((a, b) => a.pos - b.pos)
      .map((s) => `${s.color} ${s.pos}%`)
      .join(', ');
    if (kind === 'linear') return `linear-gradient(${angle}deg, ${sorted})`;
    if (kind === 'radial') return `radial-gradient(circle at center, ${sorted})`;
    return `conic-gradient(from ${angle}deg at center, ${sorted})`;
  }, [kind, angle, stops]);

  const updateStop = (idx: number, patch: Partial<{ color: string; pos: number }>) => {
    setStops((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const copyCss = async () => {
    await navigator.clipboard.writeText(`background: ${cssValue};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-6 space-y-3">
        <div
          className="h-56 rounded-xl border border-border shadow-inner"
          style={{ background: cssValue }}
        />
        <div className="p-3 rounded-xl bg-muted/40 border border-border flex items-center justify-between gap-2">
          <code className="text-[11px] font-mono text-foreground break-all">
            background: {cssValue};
          </code>
          <button
            onClick={copyCss}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-[11px] font-semibold cursor-pointer"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy CSS'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-foreground">
            Gradient Controls
          </span>
          <div className="flex gap-1">
            {(['linear', 'radial', 'conic'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setKind(t)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer ${
                  kind === t
                    ? 'bg-accent text-white'
                    : 'bg-background border border-border text-secondary-text'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {kind !== 'radial' && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-secondary-text">Angle</span>
              <span className="text-foreground font-semibold">{angle}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-secondary-text">Color Stops</span>
            {stops.length < 5 && (
              <button
                onClick={() =>
                  setStops((prev) => [...prev, { color: '#A855F7', pos: 75 }])
                }
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
              >
                <Plus size={12} /> Add Stop
              </button>
            )}
          </div>

          {stops.map((stop, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 p-2 rounded-lg bg-background border border-border"
            >
              <input
                type="color"
                value={stop.color}
                onChange={(e) => updateStop(idx, { color: e.target.value })}
                className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
              />
              <span className="text-[11px] font-mono text-foreground w-16">{stop.color}</span>
              <input
                type="range"
                min={0}
                max={100}
                value={stop.pos}
                onChange={(e) => updateStop(idx, { pos: Number(e.target.value) })}
                className="flex-1 accent-[var(--accent)] cursor-pointer"
              />
              <span className="text-[11px] font-mono text-secondary-text w-9 text-right">
                {stop.pos}%
              </span>
              {stops.length > 2 && (
                <button
                  onClick={() => setStops((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-1 text-secondary-text hover:text-foreground cursor-pointer"
                  aria-label="Remove stop"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. MotionForge (CSS Animation Generator)                           */
/* ------------------------------------------------------------------ */
const animationPresets = {
  float: {
    label: 'Float',
    keyframes: `0%, 100% { transform: translateY(0px); }\n  50% { transform: translateY(-14px); }`,
  },
  pulseScale: {
    label: 'Pulse Scale',
    keyframes: `0%, 100% { transform: scale(1); opacity: 1; }\n  50% { transform: scale(1.12); opacity: 0.78; }`,
  },
  spinSlow: {
    label: 'Orbit Spin',
    keyframes: `from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }`,
  },
  shimmerSlide: {
    label: 'Slide Tilt',
    keyframes: `0%, 100% { transform: translateX(-18px) rotate(-4deg); }\n  50% { transform: translateX(18px) rotate(4deg); }`,
  },
} as const;

export function MotionForgeTool() {
  const [preset, setPreset] = useState<keyof typeof animationPresets>('float');
  const [duration, setDuration] = useState(1.8);
  const [timing, setTiming] = useState<'ease-in-out' | 'linear' | 'ease-out' | 'cubic-bezier(0.22, 1, 0.36, 1)'>('ease-in-out');
  const [infinite, setInfinite] = useState(true);
  const [copied, setCopied] = useState(false);

  const animName = `mf-${preset}`;
  const cssCode = useMemo(() => {
    const iter = infinite ? 'infinite' : '1 forwards';
    return `@keyframes ${animName} {\n  ${animationPresets[preset].keyframes}\n}\n\n.animate-custom {\n  animation: ${animName} ${duration}s ${timing} ${iter};\n}`;
  }, [animName, preset, duration, timing, infinite]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <style>{`@keyframes ${animName} { ${animationPresets[preset].keyframes} }`}</style>

      <div className="lg:col-span-5 space-y-3">
        <div className="h-56 rounded-xl bg-muted/40 border border-border flex items-center justify-center overflow-hidden">
          <div
            key={`${preset}-${duration}-${timing}-${infinite}`}
            className="w-20 h-20 rounded-2xl bg-accent text-white font-bold text-xs flex items-center justify-center shadow-lg shadow-accent/30"
            style={{
              animation: `${animName} ${duration}s ${timing} ${infinite ? 'infinite' : '1 forwards'}`,
            }}
          >
            Preview
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(animationPresets) as Array<keyof typeof animationPresets>).map((k) => (
            <button
              key={k}
              onClick={() => setPreset(k)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer ${
                preset === k
                  ? 'bg-accent text-white'
                  : 'bg-muted/50 border border-border text-secondary-text hover:text-foreground'
              }`}
            >
              {animationPresets[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-secondary-text">Duration</span>
              <span className="text-foreground font-semibold">{duration.toFixed(1)}s</span>
            </div>
            <input
              type="range"
              min={0.3}
              max={5}
              step={0.1}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-[var(--accent)] cursor-pointer"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Easing Curve</label>
            <select
              value={timing}
              onChange={(e) => setTiming(e.target.value as typeof timing)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border text-xs text-foreground"
            >
              <option value="ease-in-out">ease-in-out</option>
              <option value="linear">linear</option>
              <option value="ease-out">ease-out</option>
              <option value="cubic-bezier(0.22, 1, 0.36, 1)">spring cubic-bezier</option>
            </select>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={infinite}
            onChange={(e) => setInfinite(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Loop infinitely
        </label>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-text">
              Generated CSS
            </span>
            <button
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-accent text-white text-[11px] font-semibold cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy CSS'}
            </button>
          </div>
          <pre className="p-3 rounded-lg bg-background border border-border text-[11px] font-mono text-foreground overflow-x-auto">
            {cssCode}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. IconMint (Favicon Generator)                                    */
/* ------------------------------------------------------------------ */
export function IconMintTool() {
  const [initials, setInitials] = useState('KJ');
  const [bgColor, setBgColor] = useState('#7C3AED');
  const [fgColor, setFgColor] = useState('#FFFFFF');
  const [radius, setRadius] = useState(24);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  const renderPng = (size: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const r = (radius / 100) * (size / 2);
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, r);
    ctx.clip();

    if (uploadedUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, size, size);
        canvas.toBlob((blob) => {
          if (blob) downloadBlob(blob, `favicon-${size}x${size}.png`);
        }, 'image/png');
      };
      img.src = uploadedUrl;
    } else {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = fgColor;
      ctx.font = `700 ${Math.round(size * 0.44)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials.slice(0, 3) || 'KJ', size / 2, size / 2 + size * 0.03);
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, `favicon-${size}x${size}.png`);
      }, 'image/png');
    }
  };

  const downloadSvg = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="${Math.round((radius / 100) * 64)}" fill="${bgColor}"/><text x="64" y="68" text-anchor="middle" dominant-baseline="central" font-family="system-ui,sans-serif" font-weight="700" font-size="56" fill="${fgColor}">${initials.slice(0, 3)}</text></svg>`;
    downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'favicon.svg');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-foreground">
            Icon Preview
          </span>
          <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background border border-border text-[11px] font-medium cursor-pointer hover:border-accent/50">
            <Upload size={12} />
            Upload Image
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
        </div>

        <div className="flex items-end gap-4 justify-center py-4 bg-background rounded-xl border border-border">
          {[64, 48, 32, 16].map((sz) => (
            <div key={sz} className="flex flex-col items-center gap-1.5">
              <div
                className="flex items-center justify-center font-bold overflow-hidden shadow-sm"
                style={{
                  width: sz,
                  height: sz,
                  borderRadius: `${radius / 2}%`,
                  backgroundColor: uploadedUrl ? 'transparent' : bgColor,
                  color: fgColor,
                  fontSize: Math.max(8, Math.round(sz * 0.42)),
                }}
              >
                {uploadedUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={uploadedUrl} alt="Favicon preview" className="w-full h-full object-cover" />
                ) : (
                  initials.slice(0, 3)
                )}
              </div>
              <span className="text-[10px] font-mono text-secondary-text">{sz}px</span>
            </div>
          ))}
        </div>

        {uploadedUrl && (
          <button
            onClick={() => setUploadedUrl(null)}
            className="text-[11px] text-accent hover:underline cursor-pointer"
          >
            Reset to monogram mode
          </button>
        )}
      </div>

      <div className="lg:col-span-7 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Monogram</label>
            <input
              type="text"
              maxLength={3}
              value={initials}
              onChange={(e) => setInitials(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-background border border-border text-xs font-bold text-foreground"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Background</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="w-full h-8 rounded-lg bg-background border border-border cursor-pointer"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Text Color</label>
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="w-full h-8 rounded-lg bg-background border border-border cursor-pointer"
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-mono">
            <span className="text-secondary-text">Corner Radius</span>
            <span className="text-foreground">{radius}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-text block">
            Export Favicons
          </span>
          <div className="flex flex-wrap gap-2">
            {[16, 32, 48, 180].map((sz) => (
              <button
                key={sz}
                onClick={() => renderPng(sz)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background border border-border hover:border-accent/50 text-xs font-medium text-foreground cursor-pointer"
              >
                <Download size={12} className="text-accent" />
                {sz}×{sz} PNG
              </button>
            ))}
            {!uploadedUrl && (
              <button
                onClick={downloadSvg}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold cursor-pointer"
              >
                <Download size={12} />
                favicon.svg
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
