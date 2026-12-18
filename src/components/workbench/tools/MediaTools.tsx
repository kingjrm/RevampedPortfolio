'use client';

import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Upload } from 'lucide-react';
import { downloadBlob, formatBytes } from './shared';

/* ------------------------------------------------------------------ */
/* Shared Canvas Processor for RasterBridge & PixelSqueeze            */
/* ------------------------------------------------------------------ */
function useCanvasImageProcessor(
  file: File | null,
  mime: 'image/png' | 'image/jpeg' | 'image/webp',
  quality: number,
  targetWidth: number
) {
  const [sourceDims, setSourceDims] = useState<{ w: number; h: number } | null>(null);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setSourceDims(null);
      setOutputBlob(null);
      setPreviewUrl(null);
      return;
    }

    let cancelled = false;
    const readerUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      setSourceDims({ w: img.naturalWidth, h: img.naturalHeight });
      const scaleW = targetWidth > 0 ? Math.min(targetWidth, img.naturalWidth) : img.naturalWidth;
      const scaleH = Math.round((img.naturalHeight / img.naturalWidth) * scaleW);

      const canvas = document.createElement('canvas');
      canvas.width = scaleW;
      canvas.height = scaleH;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, scaleW, scaleH);
      }
      ctx.drawImage(img, 0, 0, scaleW, scaleH);
      canvas.toBlob(
        (blob) => {
          if (cancelled || !blob) return;
          setOutputBlob(blob);
          const url = URL.createObjectURL(blob);
          setPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
        },
        mime,
        quality
      );
    };
    img.src = readerUrl;

    return () => {
      cancelled = true;
      URL.revokeObjectURL(readerUrl);
    };
  }, [file, mime, quality, targetWidth]);

  return { sourceDims, outputBlob, previewUrl };
}

/* ------------------------------------------------------------------ */
/* 1. RasterBridge (Image Converter)                                  */
/* ------------------------------------------------------------------ */
export function RasterBridgeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/webp');
  const [maxWidth, setMaxWidth] = useState(1200);
  const [quality, setQuality] = useState(0.9);

  const { sourceDims, outputBlob, previewUrl } = useCanvasImageProcessor(
    file,
    format,
    quality,
    maxWidth
  );

  const ext = format.split('/')[1];
  const savings =
    file && outputBlob ? Math.round(((file.size - outputBlob.size) / file.size) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-muted/35 border border-border/70">
        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer hover:opacity-90">
          <Upload size={14} />
          {file ? file.name : 'Choose PNG / JPEG / WebP'}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              const f = e.target.files?.[0] || null;
              setFile(f);
            }}
            className="hidden"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as typeof format)}
            className="px-3 py-1.5 rounded-lg bg-background border border-border text-xs text-foreground"
          >
            <option value="image/webp">Convert to WebP</option>
            <option value="image/png">Convert to PNG</option>
            <option value="image/jpeg">Convert to JPEG</option>
          </select>

          <label className="flex items-center gap-2 text-xs text-secondary-text">
            Max Width (px)
            <input
              type="number"
              min={64}
              max={4096}
              value={maxWidth}
              onChange={(e) => setMaxWidth(Number(e.target.value) || 1200)}
              className="w-20 px-2 py-1 rounded-lg bg-background border border-border text-xs font-mono text-foreground"
            />
          </label>

          {format !== 'image/png' && (
            <label className="flex items-center gap-2 text-xs text-secondary-text">
              Quality {Math.round(quality * 100)}%
              <input
                type="range"
                min={0.2}
                max={1}
                step={0.05}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-24 accent-[var(--accent)] cursor-pointer"
              />
            </label>
          )}
        </div>
      </div>

      {file && outputBlob ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 p-3 rounded-xl bg-muted/30 border border-border flex items-center justify-center min-h-[220px]">
            {previewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="Converted preview" className="max-h-60 rounded-lg object-contain" />
            )}
          </div>
          <div className="md:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 flex flex-col justify-between space-y-3">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-secondary-text">Original Size</span>
                <span className="font-mono text-foreground">{formatBytes(file.size)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-text">Converted ({ext.toUpperCase()})</span>
                <span className="font-mono font-bold text-accent">{formatBytes(outputBlob.size)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-text">Size Delta</span>
                <span className="font-mono text-foreground">
                  {savings >= 0 ? `${savings}% smaller` : `${Math.abs(savings)}% larger`}
                </span>
              </div>
              {sourceDims && (
                <div className="flex justify-between">
                  <span className="text-secondary-text">Output Dimensions</span>
                  <span className="font-mono text-foreground">
                    {Math.min(maxWidth, sourceDims.w)}×
                    {Math.round((sourceDims.h / sourceDims.w) * Math.min(maxWidth, sourceDims.w))}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => downloadBlob(outputBlob, `converted.${ext}`)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer"
            >
              <Download size={14} />
              Download .{ext}
            </button>
          </div>
        </div>
      ) : (
        <p className="text-xs text-secondary-text text-center py-10 border border-dashed border-border rounded-xl">
          Upload an image to convert formats, resize proportionally, and inspect exact byte changes.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. PixelSqueeze (Image Compressor)                                 */
/* ------------------------------------------------------------------ */
export function PixelSqueezeTool() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(0.72);
  const [maxWidth, setMaxWidth] = useState(1600);

  const mime: 'image/webp' | 'image/jpeg' =
    file?.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
  const { outputBlob, previewUrl } = useCanvasImageProcessor(file, mime, quality, maxWidth);

  const savedBytes = file && outputBlob ? file.size - outputBlob.size : 0;
  const savedPct = file && outputBlob ? Math.max(0, Math.round((savedBytes / file.size) * 100)) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-muted/35 border border-border/70">
        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer">
          <Upload size={14} />
          {file ? file.name : 'Select Image to Compress'}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden"
          />
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-secondary-text">
            Compression Quality: <strong className="text-foreground">{Math.round(quality * 100)}%</strong>
            <input
              type="range"
              min={0.15}
              max={0.95}
              step={0.05}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-28 accent-[var(--accent)] cursor-pointer"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-secondary-text">
            Max Width
            <input
              type="number"
              min={320}
              max={4096}
              value={maxWidth}
              onChange={(e) => setMaxWidth(Number(e.target.value) || 1600)}
              className="w-20 px-2 py-1 rounded-lg bg-background border border-border text-xs font-mono text-foreground"
            />
          </label>
        </div>
      </div>

      {file && outputBlob ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 p-3 rounded-xl bg-muted/30 border border-border flex items-center justify-center min-h-[200px]">
            {previewUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="Compressed preview" className="max-h-56 rounded-lg object-contain" />
            )}
          </div>
          <div className="md:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 flex flex-col justify-between space-y-3">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-secondary-text">Before</span>
                <span className="font-mono text-foreground">{formatBytes(file.size)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-text">After</span>
                <span className="font-mono font-bold text-accent">{formatBytes(outputBlob.size)}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-accent-soft border border-accent/25 text-center">
                <span className="text-sm font-bold font-mono text-accent">-{savedPct}%</span>
                <span className="text-[11px] text-foreground block">
                  Saved {formatBytes(Math.max(0, savedBytes))}
                </span>
              </div>
            </div>
            <button
              onClick={() =>
                downloadBlob(outputBlob, `compressed.${mime === 'image/jpeg' ? 'jpg' : 'webp'}`)
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer"
            >
              <Download size={14} />
              Download Compressed Asset
            </button>
          </div>
        </div>
      ) : (
        <p className="text-xs text-secondary-text text-center py-10 border border-dashed border-border rounded-xl">
          Drop or upload an image asset to compress it locally for web performance.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. VectorTrim (SVG Optimizer)                                      */
/* ------------------------------------------------------------------ */
const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <!-- Generator: Demo SVG Editor -->
  <metadata>Created by Vector Studio</metadata>
  <rect x="10.000" y="10.000" width="100.000" height="100.000" rx="24.000" fill="#7C3AED" />
  <circle cx="60.000" cy="60.000" r="26.000" fill="#FFFFFF" />
</svg>`;

export function VectorTrimTool() {
  const [input, setInput] = useState(SAMPLE_SVG);
  const [stripDimensions, setStripDimensions] = useState(false);
  const [copied, setCopied] = useState(false);

  const optimized = useMemo(() => {
    let out = input
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\?xml[\s\S]*?\?>/gi, '')
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
      .replace(/\s+(id|data-name)="[^"]*"/g, '')
      .replace(/(\d+)\.0+\b/g, '$1')
      .replace(/(\d+\.\d{2})\d+/g, '$1')
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (stripDimensions) {
      out = out.replace(/\s+(width|height)="[^"]*"/g, '');
    }
    return out;
  }, [input, stripDimensions]);

  const origBytes = new Blob([input]).size;
  const optBytes = new Blob([optimized]).size;
  const savedPct = origBytes > 0 ? Math.max(0, Math.round(((origBytes - optBytes) / origBytes) * 100)) : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex items-center gap-2 text-xs text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={stripDimensions}
            onChange={(e) => setStripDimensions(e.target.checked)}
            className="accent-[var(--accent)]"
          />
          Strip explicit width &amp; height attributes
        </label>

        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="text-secondary-text">{formatBytes(origBytes)} →</span>
          <span className="font-bold text-accent">{formatBytes(optBytes)} (-{savedPct}%)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <span className="text-[11px] font-semibold text-secondary-text">Raw SVG Markup</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={9}
            className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-secondary-text">Minified Output</span>
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(optimized);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent hover:underline cursor-pointer"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy SVG'}
            </button>
          </div>
          <textarea
            readOnly
            value={optimized}
            rows={9}
            className="w-full p-3 rounded-xl bg-muted/35 border border-border text-xs font-mono text-foreground"
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. MatrixMark (QR Code Generator)                                  */
/* ------------------------------------------------------------------ */
export function MatrixMarkTool() {
  const [text, setText] = useState('https://kingjeromelacerna.onrender.com');
  const [darkColor, setDarkColor] = useState('#7C3AED');
  const [lightColor, setLightColor] = useState('#FFFFFF');
  const [svgMarkup, setSvgMarkup] = useState('');
  const [pngUrl, setPngUrl] = useState('');

  useEffect(() => {
    let active = true;
    const payload = text.trim() || 'https://github.com/kingjrm';
    QRCode.toString(payload, {
      type: 'svg',
      margin: 2,
      width: 240,
      color: { dark: darkColor, light: lightColor },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {});

    QRCode.toDataURL(payload, {
      margin: 2,
      width: 512,
      color: { dark: darkColor, light: lightColor },
    })
      .then((url) => {
        if (active) setPngUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [text, darkColor, lightColor]);

  const downloadPng = () => {
    if (!pngUrl) return;
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = 'matrixmark-qr.png';
    a.click();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <div className="lg:col-span-7 p-4 rounded-xl bg-muted/35 border border-border/70 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground block">
            URL or Text Payload
          </label>
          <textarea
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter URL, Wi-Fi string, or message..."
            className="w-full p-3 rounded-xl bg-background border border-border text-xs text-foreground focus:outline-none focus:border-accent"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Module Color</label>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border">
              <input
                type="color"
                value={darkColor}
                onChange={(e) => setDarkColor(e.target.value)}
                className="w-7 h-7 rounded cursor-pointer"
              />
              <span className="text-xs font-mono text-foreground">{darkColor}</span>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] text-secondary-text block">Background</label>
            <div className="flex items-center gap-2 p-2 rounded-lg bg-background border border-border">
              <input
                type="color"
                value={lightColor}
                onChange={(e) => setLightColor(e.target.value)}
                className="w-7 h-7 rounded cursor-pointer"
              />
              <span className="text-xs font-mono text-foreground">{lightColor}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={downloadPng}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer"
          >
            <Download size={13} />
            Export PNG (512px)
          </button>
          <button
            onClick={() =>
              downloadBlob(new Blob([svgMarkup], { type: 'image/svg+xml' }), 'matrixmark-qr.svg')
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-xs font-medium cursor-pointer"
          >
            <Download size={13} />
            Export SVG
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 p-4 rounded-xl bg-muted/35 border border-border/70 flex flex-col items-center justify-center gap-3">
        {pngUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={pngUrl}
            alt="Generated QR code"
            className="w-48 h-48 rounded-xl border border-border shadow-md"
          />
        ) : null}
        <span className="text-[11px] font-mono text-secondary-text">Live Scannable Matrix</span>
      </div>
    </div>
  );
}
