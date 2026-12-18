'use client';

import React, { useMemo, useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  FilePlus2,
  Trash2,
} from 'lucide-react';
import { downloadBlob, markdownToHtml } from './shared';

/* ------------------------------------------------------------------ */
/* 1. DataMorph (CSV ↔ JSON & Markdown → HTML)                        */
/* ------------------------------------------------------------------ */
function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  row.push(field.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);

  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map((cols) =>
    Object.fromEntries(headers.map((h, idx) => [h || `col_${idx + 1}`, cols[idx] ?? '']))
  );
}

function jsonToCsv(jsonStr: string): string {
  const parsed = JSON.parse(jsonStr);
  const arr: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : [parsed];
  if (arr.length === 0) return '';
  const keys = Array.from(new Set(arr.flatMap((item) => Object.keys(item))));
  const escapeCsv = (val: unknown) => {
    const s = String(val ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [
    keys.map(escapeCsv).join(','),
    ...arr.map((obj) => keys.map((k) => escapeCsv(obj[k])).join(',')),
  ].join('\n');
}

const SAMPLE_INPUTS = {
  csv2json: 'name,role,year\nPlotoryx,Streaming App,2026\nGiftly,Secret Santa,2026\nBookside,Marketplace,2025',
  json2csv: '[\n  { "name": "Plotoryx", "category": "web", "year": 2026 },\n  { "name": "Giftly", "category": "web", "year": 2026 }\n]',
  md2html: '# Release Notes\n\n- Built **DataMorph** pipeline\n- Added *client-side* transforms\n\n> Zero server round-trips.',
};

export function DataMorphTool() {
  const [mode, setMode] = useState<'csv2json' | 'json2csv' | 'md2html'>('csv2json');
  const [input, setInput] = useState(SAMPLE_INPUTS.csv2json);
  const [copied, setCopied] = useState(false);

  const switchMode = (next: typeof mode) => {
    setMode(next);
    setInput(SAMPLE_INPUTS[next]);
  };

  const { output, error } = useMemo(() => {
    try {
      if (mode === 'csv2json') {
        return { output: JSON.stringify(parseCsv(input), null, 2), error: null };
      }
      if (mode === 'json2csv') {
        return { output: jsonToCsv(input), error: null };
      }
      return { output: markdownToHtml(input), error: null };
    } catch (err) {
      return { output: '', error: err instanceof Error ? err.message : 'Conversion failed' };
    }
  }, [mode, input]);

  const ext = mode === 'csv2json' ? 'json' : mode === 'json2csv' ? 'csv' : 'html';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'csv2json', label: 'CSV → JSON' },
            { id: 'json2csv', label: 'JSON → CSV' },
            { id: 'md2html', label: 'Markdown → HTML' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => switchMode(m.id as typeof mode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                mode === m.id
                  ? 'bg-accent text-white'
                  : 'bg-muted/50 border border-border text-secondary-text hover:text-foreground'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(output);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            disabled={!output}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground cursor-pointer disabled:opacity-40"
          >
            {copied ? <Check size={12} className="text-accent" /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={() => downloadBlob(new Blob([output], { type: 'text/plain' }), `converted.${ext}`)}
            disabled={!output}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold cursor-pointer disabled:opacity-40"
          >
            <Download size={12} />
            .{ext}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <textarea
          rows={10}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
        />
        <div className="space-y-1.5">
          {error ? (
            <div className="p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-xs text-red-400 font-mono">
              {error}
            </div>
          ) : (
            <textarea
              readOnly
              rows={10}
              value={output}
              className="w-full p-3 rounded-xl bg-muted/35 border border-border text-xs font-mono text-foreground"
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. SheetCraft (PDF Organizer)                                      */
/* ------------------------------------------------------------------ */
interface PdfPageItem {
  uid: string;
  fileName: string;
  pageNumber: number;
  sourceIndex: number;
  bytes: ArrayBuffer;
}

export function SheetCraftTool() {
  const [pages, setPages] = useState<PdfPageItem[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setBusy(true);
    setStatus(null);
    try {
      const incoming: PdfPageItem[] = [];
      for (const file of Array.from(fileList)) {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const count = doc.getPageCount();
        for (let i = 0; i < count; i++) {
          incoming.push({
            uid: `${file.name}-${i}-${Math.random().toString(36).slice(2, 7)}`,
            fileName: file.name,
            pageNumber: i + 1,
            sourceIndex: i,
            bytes,
          });
        }
      }
      setPages((prev) => [...prev, ...incoming]);
    } catch {
      setStatus('Could not parse one of the selected PDFs. Ensure it is not password-protected.');
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const movePage = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= pages.length) return;
    setPages((prev) => {
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const exportPdf = async () => {
    if (pages.length === 0) return;
    setBusy(true);
    setStatus(null);
    try {
      const merged = await PDFDocument.create();
      const cache = new Map<ArrayBuffer, PDFDocument>();
      for (const p of pages) {
        let srcDoc = cache.get(p.bytes);
        if (!srcDoc) {
          srcDoc = await PDFDocument.load(p.bytes);
          cache.set(p.bytes, srcDoc);
        }
        const [copied] = await merged.copyPages(srcDoc, [p.sourceIndex]);
        merged.addPage(copied);
      }
      const outBytes = await merged.save();
      downloadBlob(
        new Blob([new Uint8Array(outBytes)], { type: 'application/pdf' }),
        'sheetcraft-assembled.pdf'
      );
      setStatus(`Exported ${pages.length} page${pages.length === 1 ? '' : 's'} successfully.`);
    } catch {
      setStatus('Failed to assemble PDF document.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-muted/35 border border-border/70">
        <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer hover:opacity-90">
          <FilePlus2 size={14} />
          Add PDF Files
          <input type="file" accept="application/pdf" multiple onChange={handleFiles} className="hidden" />
        </label>

        <div className="flex items-center gap-2">
          {pages.length > 0 && (
            <button
              onClick={() => setPages([])}
              className="px-3 py-1.5 rounded-lg border border-border text-xs text-secondary-text hover:text-foreground cursor-pointer"
            >
              Clear ({pages.length})
            </button>
          )}
          <button
            onClick={exportPdf}
            disabled={pages.length === 0 || busy}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer disabled:opacity-40"
          >
            <Download size={13} />
            {busy ? 'Processing...' : 'Download Combined PDF'}
          </button>
        </div>
      </div>

      {status && (
        <p className="text-xs text-accent font-medium px-1">{status}</p>
      )}

      {pages.length > 0 ? (
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {pages.map((page, idx) => (
            <div
              key={page.uid}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-muted/30 border border-border"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-accent-soft text-accent text-xs font-bold font-mono flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foreground truncate">{page.fileName}</p>
                  <p className="text-[11px] font-mono text-secondary-text">
                    Source Page {page.pageNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => movePage(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move page up"
                  className="p-1.5 rounded-lg border border-border bg-background text-secondary-text hover:text-foreground disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  onClick={() => movePage(idx, 1)}
                  disabled={idx === pages.length - 1}
                  aria-label="Move page down"
                  className="p-1.5 rounded-lg border border-border bg-background text-secondary-text hover:text-foreground disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  onClick={() => setPages((prev) => prev.filter((item) => item.uid !== page.uid))}
                  aria-label="Remove page"
                  className="p-1.5 rounded-lg border border-border bg-background text-secondary-text hover:text-red-400 cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-secondary-text text-center py-10 border border-dashed border-border rounded-xl">
          Upload one or more PDF files to reorder, trim individual pages, and download the merged result.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. DraftFlow (Markdown Editor)                                     */
/* ------------------------------------------------------------------ */
const INITIAL_MD = `# Project Architecture Notes

Draft clean documentation in **DraftFlow** with instant preview.

## Key Highlights
- Zero-dependency client-side rendering
- Export cleanly as \`.md\` or \`.html\`
- Live word count & reading estimate

> Built directly inside King Jerome's Workbench.`;

export function DraftFlowTool() {
  const [markdown, setMarkdown] = useState(INITIAL_MD);
  const html = useMemo(() => markdownToHtml(markdown), [markdown]);

  const words = useMemo(() => {
    const trimmed = markdown.trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  }, [markdown]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-[11px] font-mono text-secondary-text">
          <span>{words} words</span>
          <span>{markdown.length} chars</span>
          <span>~{Math.max(1, Math.ceil(words / 200))} min read</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadBlob(new Blob([markdown], { type: 'text/markdown' }), 'document.md')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground cursor-pointer"
          >
            <Download size={12} /> .md
          </button>
          <button
            onClick={() => downloadBlob(new Blob([html], { type: 'text/html' }), 'document.html')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold cursor-pointer"
          >
            <Download size={12} /> .html
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <textarea
          rows={11}
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
          className="w-full p-3.5 rounded-xl bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
        />
        <div
          className="p-4 rounded-xl bg-muted/35 border border-border text-xs text-foreground space-y-2 overflow-y-auto max-h-[280px] [&_h1]:text-base [&_h1]:font-bold [&_h2]:text-sm [&_h2]:font-bold [&_h2]:pt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-3 [&_blockquote]:text-secondary-text [&_code]:bg-background [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:font-mono"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. ScaleShift (Unit Converter)                                     */
/* ------------------------------------------------------------------ */
const unitTables = {
  css: {
    label: 'CSS Units (16px base)',
    units: { px: 1, rem: 16, em: 16, pt: 1.333333 },
  },
  data: {
    label: 'Data Storage',
    units: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824 },
  },
  length: {
    label: 'Length',
    units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048 },
  },
  weight: {
    label: 'Mass / Weight',
    units: { g: 1, kg: 1000, oz: 28.3495, lb: 453.592 },
  },
} as const;

export function ScaleShiftTool() {
  const [group, setGroup] = useState<keyof typeof unitTables | 'temp'>('css');
  const [value, setValue] = useState('16');
  const [fromUnit, setFromUnit] = useState('px');
  const [toUnit, setToUnit] = useState('rem');

  const handleGroupChange = (next: typeof group) => {
    setGroup(next);
    if (next === 'temp') {
      setFromUnit('C');
      setToUnit('F');
      setValue('25');
      return;
    }
    const keys = Object.keys(unitTables[next].units);
    setFromUnit(keys[0]);
    setToUnit(keys[1] || keys[0]);
    setValue('1');
  };

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (Number.isNaN(num)) return '—';
    if (group === 'temp') {
      let celsius = num;
      if (fromUnit === 'F') celsius = ((num - 32) * 5) / 9;
      if (fromUnit === 'K') celsius = num - 273.15;
      const out =
        toUnit === 'F' ? (celsius * 9) / 5 + 32 : toUnit === 'K' ? celsius + 273.15 : celsius;
      return Number(out.toFixed(4)).toString();
    }
    const table = unitTables[group].units as Record<string, number>;
    const base = num * (table[fromUnit] ?? 1);
    const out = base / (table[toUnit] ?? 1);
    return Number(out.toFixed(6)).toString();
  }, [group, value, fromUnit, toUnit]);

  const unitOptions =
    group === 'temp' ? ['C', 'F', 'K'] : Object.keys(unitTables[group].units);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'css', label: 'CSS (px/rem)' },
          { id: 'data', label: 'Data Size' },
          { id: 'length', label: 'Length' },
          { id: 'weight', label: 'Weight' },
          { id: 'temp', label: 'Temperature' },
        ].map((g) => (
          <button
            key={g.id}
            onClick={() => handleGroupChange(g.id as typeof group)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              group === g.id
                ? 'bg-accent text-white'
                : 'bg-muted/50 border border-border text-secondary-text hover:text-foreground'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-muted/35 border border-border/70">
        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-secondary-text block">From</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg bg-background border border-border text-sm font-mono text-foreground"
            />
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="px-3 py-2 rounded-lg bg-background border border-border text-xs font-mono text-foreground"
            >
              {unitOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-secondary-text block">Converted Result</label>
          <div className="flex gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg bg-background border border-accent/40 text-sm font-mono font-bold text-accent">
              {result}
            </div>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="px-3 py-2 rounded-lg bg-background border border-border text-xs font-mono text-foreground"
            >
              {unitOptions.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
