'use client';

import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* 1. StructLint (JSON Formatter & Validator)                         */
/* ------------------------------------------------------------------ */
const SAMPLE_JSON = `{"project":"ChromaPrism","version":2,"clientSide":true,"features":["WCAG Audit","Harmony Engine","CSS Export"]}`;

export function StructLintTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => {
    try {
      const obj = JSON.parse(input);
      const formatted = JSON.stringify(obj, null, indent);
      const minified = JSON.stringify(obj);
      const keyCount = typeof obj === 'object' && obj !== null ? Object.keys(obj).length : 0;
      return { valid: true as const, formatted, minified, keyCount, error: null };
    } catch (err) {
      return {
        valid: false as const,
        formatted: '',
        minified: '',
        keyCount: 0,
        error: err instanceof Error ? err.message : 'Invalid JSON',
      };
    }
  }, [input, indent]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
              parsed.valid
                ? 'bg-accent-soft border-accent/25 text-accent'
                : 'bg-red-500/10 border-red-500/30 text-red-400'
            }`}
          >
            {parsed.valid ? `Valid JSON (${parsed.keyCount} root keys)` : 'Syntax Error'}
          </span>

          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            className="px-2.5 py-1 rounded-lg bg-background border border-border text-xs text-foreground"
          >
            <option value={2}>2 spaces</option>
            <option value={4}>4 spaces</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => parsed.valid && setInput(parsed.formatted)}
            disabled={!parsed.valid}
            className="px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground cursor-pointer disabled:opacity-40"
          >
            Prettify
          </button>
          <button
            onClick={() => parsed.valid && setInput(parsed.minified)}
            disabled={!parsed.valid}
            className="px-3 py-1.5 rounded-lg border border-border bg-background text-xs font-medium text-foreground cursor-pointer disabled:opacity-40"
          >
            Minify
          </button>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(parsed.valid ? parsed.formatted : input);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold cursor-pointer"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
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
        {parsed.valid ? (
          <pre className="p-3 rounded-xl bg-muted/35 border border-border text-xs font-mono text-foreground overflow-auto max-h-[250px]">
            {parsed.formatted}
          </pre>
        ) : (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
            {parsed.error}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. DeltaView (Side-by-Side & Unified Diff Checker)                 */
/* ------------------------------------------------------------------ */
interface DiffRow {
  type: 'same' | 'added' | 'removed';
  left?: string;
  right?: string;
  leftLine?: number;
  rightLine?: number;
}

function computeLineDiff(aText: string, bText: string): DiffRow[] {
  const a = aText.split('\n');
  const b = bText.split('\n');
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] =
        a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      rows.push({ type: 'same', left: a[i], right: b[j], leftLine: i + 1, rightLine: j + 1 });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: 'removed', left: a[i], leftLine: i + 1 });
      i++;
    } else {
      rows.push({ type: 'added', right: b[j], rightLine: j + 1 });
      j++;
    }
  }
  while (i < m) {
    rows.push({ type: 'removed', left: a[i], leftLine: i + 1 });
    i++;
  }
  while (j < n) {
    rows.push({ type: 'added', right: b[j], rightLine: j + 1 });
    j++;
  }
  return rows;
}

export function DeltaViewTool() {
  const [left, setLeft] = useState(
    'const theme = "emerald";\nconst port = 3000;\nconsole.log("Ready");'
  );
  const [right, setRight] = useState(
    'const theme = "violet";\nconst port = 3000;\nconst clientOnly = true;\nconsole.log("Ready");'
  );
  const [view, setView] = useState<'split' | 'unified'>('split');

  const diff = useMemo(() => computeLineDiff(left, right), [left, right]);
  const addedCount = diff.filter((d) => d.type === 'added').length;
  const removedCount = diff.filter((d) => d.type === 'removed').length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-accent-soft text-accent border border-accent/25">
            +{addedCount} added
          </span>
          <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/25">
            -{removedCount} removed
          </span>
        </div>

        <div className="flex gap-1">
          {(['split', 'unified'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded-lg text-[11px] font-medium capitalize cursor-pointer ${
                view === v
                  ? 'bg-accent text-white'
                  : 'bg-background border border-border text-secondary-text'
              }`}
            >
              {v} view
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <textarea
          rows={5}
          value={left}
          onChange={(e) => setLeft(e.target.value)}
          placeholder="Original revision..."
          className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
        />
        <textarea
          rows={5}
          value={right}
          onChange={(e) => setRight(e.target.value)}
          placeholder="Updated revision..."
          className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground"
        />
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-background font-mono text-[11px]">
        {view === 'split' ? (
          <div className="divide-y divide-border/50">
            {diff.map((row, idx) => (
              <div key={idx} className="grid grid-cols-2 divide-x divide-border/50">
                <div
                  className={`px-3 py-1 whitespace-pre-wrap break-all ${
                    row.type === 'removed' ? 'bg-red-500/12 text-red-300' : 'text-secondary-text'
                  }`}
                >
                  {row.leftLine ? `${row.leftLine}  ${row.left}` : ''}
                </div>
                <div
                  className={`px-3 py-1 whitespace-pre-wrap break-all ${
                    row.type === 'added' ? 'bg-accent-soft text-foreground' : 'text-secondary-text'
                  }`}
                >
                  {row.rightLine ? `${row.rightLine}  ${row.right}` : ''}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {diff.map((row, idx) => (
              <div
                key={idx}
                className={`px-3 py-1 whitespace-pre-wrap break-all ${
                  row.type === 'added'
                    ? 'bg-accent-soft text-foreground'
                    : row.type === 'removed'
                    ? 'bg-red-500/12 text-red-300'
                    : 'text-secondary-text'
                }`}
              >
                {row.type === 'added' ? '+ ' : row.type === 'removed' ? '- ' : '  '}
                {row.type === 'removed' ? row.left : row.right ?? row.left}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. PatternProbe (Regex Tester)                                     */
/* ------------------------------------------------------------------ */
export function PatternProbeTool() {
  const [pattern, setPattern] = useState('\\b[A-Z][a-z]+\\b');
  const [flags, setFlags] = useState('g');
  const [sample, setSample] = useState(
    'King Jerome built Plotoryx, Giftly, and ChromaPrism in NextJS.'
  );

  const result = useMemo(() => {
    try {
      const safeFlags = flags.includes('g') ? flags : `${flags}g`;
      const regex = new RegExp(pattern, safeFlags);
      const matches = Array.from(sample.matchAll(regex));
      return { error: null, matches };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Invalid pattern',
        matches: [] as RegExpMatchArray[],
      };
    }
  }, [pattern, flags, sample]);

  const toggleFlag = (f: string) => {
    setFlags((prev) => (prev.includes(f) ? prev.replace(f, '') : `${prev}${f}`));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 min-w-[200px] flex items-center rounded-xl bg-background border border-border px-3 py-2">
          <span className="text-secondary-text font-mono text-xs mr-1">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            className="flex-1 bg-transparent text-xs font-mono text-foreground focus:outline-none"
          />
          <span className="text-secondary-text font-mono text-xs ml-1">/{flags}</span>
        </div>

        <div className="flex gap-1">
          {['g', 'i', 'm'].map((f) => (
            <button
              key={f}
              onClick={() => toggleFlag(f)}
              className={`w-8 h-8 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                flags.includes(f)
                  ? 'bg-accent text-white'
                  : 'bg-background border border-border text-secondary-text'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <textarea
        rows={4}
        value={sample}
        onChange={(e) => setSample(e.target.value)}
        className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
      />

      {result.error ? (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
          {result.error}
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-muted/35 border border-border space-y-2">
          <span className="text-xs font-semibold text-foreground block">
            Matches Found: <strong className="text-accent">{result.matches.length}</strong>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {result.matches.slice(0, 30).map((m, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md bg-accent-soft border border-accent/25 text-accent text-xs font-mono"
              >
                {m[0]}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. TokenLens (JWT Decoder)                                         */
/* ------------------------------------------------------------------ */
const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJraW5namVyb21lIiwicm9sZSI6ImZ1bGxfc3RhY2tfZGV2IiwiaWF0IjoxNzY1MDAwMDAwLCJleHAiOjE4OTM0NTYwMDB9.signature_placeholder';

function decodeBase64Url(segment: string): unknown {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const raw = atob(padded);
  const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export function TokenLensTool() {
  const [token, setToken] = useState(SAMPLE_JWT);

  const decoded = useMemo(() => {
    const parts = token.trim().split('.');
    if (parts.length < 2) return { error: 'JWT must contain at least header and payload segments.' };
    try {
      const header = decodeBase64Url(parts[0]);
      const payload = decodeBase64Url(parts[1]) as Record<string, unknown>;
      const exp = typeof payload.exp === 'number' ? new Date(payload.exp * 1000) : null;
      return { error: null, header, payload, exp };
    } catch {
      return { error: 'Invalid Base64URL or JSON inside token.' };
    }
  }, [token]);

  return (
    <div className="space-y-3">
      <textarea
        rows={3}
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Paste JWT (header.payload.signature)..."
        className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground break-all focus:outline-none focus:border-accent"
      />

      {decoded.error ? (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
          {decoded.error}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-muted/35 border border-border space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent block">
              Header
            </span>
            <pre className="text-xs font-mono text-foreground overflow-x-auto">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </div>
          <div className="p-3.5 rounded-xl bg-muted/35 border border-border space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                Payload Claims
              </span>
              {decoded.exp && (
                <span className="text-[10px] font-mono text-secondary-text">
                  Exp: {decoded.exp.toISOString().slice(0, 10)}
                </span>
              )}
            </div>
            <pre className="text-xs font-mono text-foreground overflow-x-auto">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
