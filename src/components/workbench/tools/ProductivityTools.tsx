'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, RotateCcw } from 'lucide-react';

/* ------------------------------------------------------------------ */
/* 1. CipherKey (Password Generator)                                  */
/* ------------------------------------------------------------------ */
export function CipherKeyTool() {
  const [length, setLength] = useState(18);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    let charset = '';
    if (upper) charset += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    if (lower) charset += 'abcdefghijkmnopqrstuvwxyz';
    if (numbers) charset += '23456789';
    if (symbols) charset += '!@#$%^&*-_+=?';
    if (!charset) charset = 'abcdefghijkmnopqrstuvwxyz23456789';

    const buf = new Uint32Array(length);
    crypto.getRandomValues(buf);
    let out = '';
    for (let i = 0; i < length; i++) {
      out += charset[buf[i] % charset.length];
    }
    setPassword(out);
  }, [length, upper, lower, numbers, symbols]);

  useEffect(() => {
    generate();
  }, [generate]);

  const entropyBits = useMemo(() => {
    const pool =
      (upper ? 24 : 0) + (lower ? 25 : 0) + (numbers ? 8 : 0) + (symbols ? 12 : 0) || 33;
    return Math.round(length * Math.log2(pool));
  }, [length, upper, lower, numbers, symbols]);

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-muted/40 border border-border flex flex-wrap items-center justify-between gap-3">
        <code className="text-base sm:text-lg font-mono font-bold text-foreground break-all">
          {password}
        </code>
        <div className="flex items-center gap-2">
          <button
            onClick={generate}
            aria-label="Regenerate password"
            className="p-2 rounded-xl border border-border bg-background hover:bg-muted text-foreground cursor-pointer"
          >
            <RefreshCw size={15} />
          </button>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(password);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold cursor-pointer"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/35 border border-border/70 space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-secondary-text">
              Length: <strong className="text-foreground font-mono">{length} chars</strong>
            </span>
            <span className="font-mono text-accent font-semibold">~{entropyBits} bits entropy</span>
          </div>
          <input
            type="range"
            min={8}
            max={48}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[var(--accent)] cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { label: 'Uppercase (A-Z)', state: upper, set: setUpper },
            { label: 'Lowercase (a-z)', state: lower, set: setLower },
            { label: 'Numbers (0-9)', state: numbers, set: setNumbers },
            { label: 'Symbols (!@#)', state: symbols, set: setSymbols },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-background border border-border text-xs text-foreground cursor-pointer"
            >
              <input
                type="checkbox"
                checked={opt.state}
                onChange={(e) => opt.set(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. KeystrokeLab (Typing Test)                                      */
/* ------------------------------------------------------------------ */
const PASSAGES = {
  short: 'Clean interfaces feel effortless because every edge case was thoughtfully resolved.',
  medium:
    'Design systems bridge product vision and front-end engineering by turning spacing, typography, and color tokens into reusable components.',
  long:
    'Building reliable software in the browser means respecting user privacy, minimizing network overhead, and keeping feedback loops immediate. When every interaction responds cleanly, tools feel like native extensions of thought.',
} as const;

export function KeystrokeLabTool() {
  const [lengthMode, setLengthMode] = useState<keyof typeof PASSAGES>('short');
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);

  const target = PASSAGES[lengthMode];

  const reset = (nextMode: keyof typeof PASSAGES = lengthMode) => {
    setLengthMode(nextMode);
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
  };

  const handleInput = (val: string) => {
    if (finishedAt) return;
    const now = Date.now();
    if (!startedAt && val.length > 0) setStartedAt(now);
    setTyped(val);
    if (val.length >= target.length) setFinishedAt(now);
  };

  const stats = useMemo(() => {
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) correct++;
    }
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const end = finishedAt ?? Date.now();
    const minutes = startedAt ? Math.max((end - startedAt) / 60000, 1 / 60) : 0;
    const wpm = minutes > 0 ? Math.round(correct / 5 / minutes) : 0;
    return { accuracy, wpm, progress: Math.min(100, Math.round((typed.length / target.length) * 100)) };
  }, [typed, target, startedAt, finishedAt]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['short', 'medium', 'long'] as const).map((m) => (
            <button
              key={m}
              onClick={() => reset(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize cursor-pointer ${
                lengthMode === m
                  ? 'bg-accent text-white'
                  : 'bg-muted/50 border border-border text-secondary-text hover:text-foreground'
              }`}
            >
              {m} passage
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-lg bg-accent-soft text-accent font-bold">
            {stats.wpm} WPM
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-muted border border-border text-foreground">
            {stats.accuracy}% Accuracy
          </span>
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border hover:bg-muted text-secondary-text hover:text-foreground cursor-pointer"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/35 border border-border font-mono text-sm leading-relaxed select-none">
        {target.split('').map((ch, idx) => {
          let cls = 'text-secondary-text';
          if (idx < typed.length) {
            cls = typed[idx] === ch ? 'text-foreground' : 'text-red-400 underline';
          } else if (idx === typed.length) {
            cls = 'text-accent bg-accent-soft rounded-xs';
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      <textarea
        rows={3}
        value={typed}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="Start typing the passage above..."
        className="w-full p-3 rounded-xl bg-background border border-border text-xs font-mono text-foreground focus:outline-none focus:border-accent"
      />

      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-150"
          style={{ width: `${stats.progress}%` }}
        />
      </div>
    </div>
  );
}
