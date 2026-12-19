'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Flame,
  Gauge,
  RefreshCw,
  RotateCcw,
  Target,
  Timer,
  Trophy,
  Type,
} from 'lucide-react';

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
/* 2. KeystrokeLab (Redesigned Typing Lab with Live Counters & Motion) */
/* ------------------------------------------------------------------ */
const PASSAGES = {
  short: [
    'Clean interfaces feel effortless because every edge case was thoughtfully resolved.',
    'Great tools stay out of your way and turn complex steps into one calm motion.',
  ],
  medium: [
    'Design systems bridge product vision and front-end engineering by turning spacing, typography, and color tokens into reusable components.',
    'Responsive layouts adapt fluidly across screens when hierarchy, rhythm, and contrast remain intentional at every breakpoint.',
  ],
  long: [
    'Building reliable software in the browser means respecting user privacy, minimizing network overhead, and keeping feedback loops immediate. When every interaction responds cleanly, tools feel like native extensions of thought.',
    'Shipping thoughtful web applications takes more than clean syntax. It requires listening to real users, simplifying workflows, and refining details until every interaction feels fast, clear, and dependable.',
  ],
} as const;

export function KeystrokeLabTool() {
  const [lengthMode, setLengthMode] = useState<keyof typeof PASSAGES>('short');
  const [passageIdx, setPassageIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finishedAt, setFinishedAt] = useState<number | null>(null);
  const [nowTick, setNowTick] = useState<number>(Date.now());
  const [isFocused, setIsFocused] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const target = PASSAGES[lengthMode][passageIdx % PASSAGES[lengthMode].length];
  const isRunning = Boolean(startedAt && !finishedAt);
  const isDone = Boolean(finishedAt);

  // Live 100ms ticker so WPM, CPM, and elapsed clock update smoothly
  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setNowTick(Date.now()), 100);
    return () => clearInterval(id);
  }, [isRunning]);

  const reset = (
    nextMode: keyof typeof PASSAGES = lengthMode,
    cyclePassage = false
  ) => {
    setLengthMode(nextMode);
    if (cyclePassage) {
      setPassageIdx((prev) => (prev + 1) % PASSAGES[nextMode].length);
    } else if (nextMode !== lengthMode) {
      setPassageIdx(0);
    }
    setTyped('');
    setStartedAt(null);
    setFinishedAt(null);
    setNowTick(Date.now());
    setStreak(0);
    setBestStreak(0);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleInput = (val: string) => {
    if (finishedAt) return;
    const clipped = val.slice(0, target.length);
    const now = Date.now();

    if (!startedAt && clipped.length > 0) {
      setStartedAt(now);
      setNowTick(now);
    }

    if (clipped.length > typed.length) {
      const idx = clipped.length - 1;
      if (clipped[idx] === target[idx]) {
        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    } else if (clipped.length < typed.length) {
      // Allow erasing cleanly and recompute trailing correct streak
      let trailing = 0;
      for (let i = clipped.length - 1; i >= 0; i--) {
        if (clipped[i] === target[i]) trailing++;
        else break;
      }
      setStreak(trailing);
    }

    setTyped(clipped);
    if (clipped === target) {
      setFinishedAt(now);
      setNowTick(now);
    }
  };

  const finishEarly = () => {
    if (!startedAt || finishedAt) return;
    const now = Date.now();
    setFinishedAt(now);
    setNowTick(now);
  };

  const stats = useMemo(() => {
    let correct = 0;
    let errors = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === target[i]) {
        correct++;
      } else {
        errors++;
      }
    }
    const accuracy = typed.length > 0 ? Math.round((correct / typed.length) * 100) : 100;
    const end = finishedAt ?? nowTick;
    const elapsedMs = startedAt ? Math.max(0, end - startedAt) : 0;
    const elapsedSec = elapsedMs / 1000;
    const minutes = elapsedMs > 0 ? Math.max(elapsedMs / 60000, 0.5 / 60) : 0;
    const wpm = minutes > 0 ? Math.round(correct / 5 / minutes) : 0;
    const cpm = minutes > 0 ? Math.round(correct / minutes) : 0;
    const progress =
      target.length > 0 ? Math.min(100, Math.round((typed.length / target.length) * 100)) : 0;
    const wordsCompleted = typed.trim() ? typed.trim().split(/\s+/).length : 0;
    const totalWords = target.trim().split(/\s+/).length;

    return {
      correct,
      errors,
      accuracy,
      elapsedSec,
      wpm,
      cpm,
      progress,
      wordsCompleted,
      totalWords,
    };
  }, [typed, target, startedAt, finishedAt, nowTick]);

  const metricCards = [
    {
      label: 'Live WPM',
      value: `${stats.wpm}`,
      sub: `${stats.cpm} CPM`,
      icon: Gauge,
      highlight: isRunning || isDone,
    },
    {
      label: 'Accuracy',
      value: `${stats.accuracy}%`,
      sub: `${stats.errors} typo${stats.errors === 1 ? '' : 's'}`,
      icon: Target,
      highlight: false,
    },
    {
      label: 'Live Timer',
      value: `${stats.elapsedSec.toFixed(1)}s`,
      sub: isRunning ? 'Counting live' : isDone ? 'Final time' : 'Ready',
      icon: Timer,
      highlight: isRunning,
    },
    {
      label: 'Live Count',
      value: `${typed.length}/${target.length}`,
      sub: `${stats.wordsCompleted}/${stats.totalWords} words`,
      icon: Type,
      highlight: false,
    },
  ];

  const ringRadius = 15;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - stats.progress / 100);

  return (
    <div className="space-y-4">
      {/* Mode & Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {(['short', 'medium', 'long'] as const).map((m) => (
            <button
              key={m}
              onClick={() => reset(m, false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                lengthMode === m
                  ? 'bg-accent text-white shadow-sm shadow-accent/25'
                  : 'bg-muted/50 border border-border text-secondary-text hover:text-foreground'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Smooth Combo Streak Pill */}
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono tabular-nums transition-colors duration-200 ${
              streak >= 15
                ? 'bg-accent-soft border-accent/40 text-accent font-bold'
                : 'bg-muted/50 border-border text-secondary-text'
            }`}
          >
            <Flame size={12} className={streak >= 15 ? 'text-accent' : ''} />
            <span>{streak} streak</span>
          </div>

          <button
            onClick={() => reset(lengthMode, true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background hover:bg-muted text-xs font-medium text-secondary-text hover:text-foreground cursor-pointer"
          >
            <RefreshCw size={12} /> Next
          </button>

          <button
            onClick={() => reset(lengthMode, false)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background hover:bg-muted text-xs font-medium text-secondary-text hover:text-foreground cursor-pointer"
          >
            <RotateCcw size={12} /> Reset
          </button>
        </div>
      </div>

      {/* Live Telemetry Bento Strip (steady tabular numbers + smooth SVG ring) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {metricCards.map((card) => {
          const Icon = card.icon;
          const isCountCard = card.label === 'Live Count';
          return (
            <div
              key={card.label}
              className={`p-3 rounded-xl border transition-colors duration-200 ${
                card.highlight
                  ? 'bg-accent-soft/70 border-accent/40'
                  : 'bg-muted/35 border-border/70'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-secondary-text">
                <span>{card.label}</span>
                {isCountCard ? (
                  <svg width="18" height="18" viewBox="0 0 38 38" className="-rotate-90">
                    <circle
                      cx="19"
                      cy="19"
                      r={ringRadius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      className="text-border"
                    />
                    <motion.circle
                      cx="19"
                      cy="19"
                      r={ringRadius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      animate={{ strokeDashoffset: ringOffset }}
                      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                      className="text-accent"
                    />
                  </svg>
                ) : (
                  <Icon size={13} className={card.highlight ? 'text-accent' : ''} />
                )}
              </div>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-foreground mt-1">
                {card.value}
              </p>
              <p className="text-[10px] font-mono tabular-nums text-secondary-text mt-0.5 flex items-center gap-1.5">
                {card.label === 'Live Timer' && isRunning && (
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                )}
                {card.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Passage Stage (never remounts while typing so Backspace always works) */}
      <div
        onClick={() => inputRef.current?.focus()}
        className={`relative p-5 rounded-xl border transition-all duration-200 cursor-text ${
          isFocused
            ? 'bg-muted/45 border-accent shadow-lg shadow-accent/10'
            : 'bg-muted/30 border-border hover:border-accent/40'
        }`}
      >
        <div className="flex items-center justify-between mb-3 text-[10px] font-mono uppercase tracking-wider">
          <span className={isFocused ? 'text-accent font-semibold' : 'text-secondary-text'}>
            {isDone
              ? 'Passage Complete'
              : isFocused
              ? 'Active · Type or Backspace Freely'
              : 'Click Stage & Start Typing'}
          </span>
          <span className="text-secondary-text tabular-nums">{stats.progress}%</span>
        </div>

        <div className="font-mono text-sm sm:text-base leading-relaxed select-none break-words">
          {target.split('').map((ch, idx) => {
            const isTyped = idx < typed.length;
            const isCorrect = isTyped && typed[idx] === ch;
            const isWrong = isTyped && typed[idx] !== ch;
            const isCursor = idx === typed.length && !isDone;

            return (
              <span
                key={idx}
                className={`relative transition-colors duration-100 ${
                  isCorrect
                    ? 'text-foreground'
                    : isWrong
                    ? 'text-red-400 bg-red-500/15 rounded-[2px] underline decoration-red-400'
                    : isCursor
                    ? 'text-accent'
                    : 'text-secondary-text/65'
                }`}
              >
                {isCursor && isFocused && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0.15, 1] }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] bg-accent rounded-full"
                  />
                )}
                {ch}
              </span>
            );
          })}
        </div>

        {typed.length === target.length && !isDone && stats.errors > 0 && (
          <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between gap-2 text-[11px]">
            <span className="text-secondary-text">
              Press <kbd className="px-1.5 py-0.5 rounded bg-background border border-border font-mono">Backspace</kbd> to fix typos, or finish as-is.
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                finishEarly();
              }}
              className="px-2.5 py-1 rounded-lg bg-accent text-white font-semibold cursor-pointer"
            >
              Finish Run
            </button>
          </div>
        )}

        {/* Permanently mounted full-cover input so clicks & Backspace work smoothly */}
        <input
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(e) => handleInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-label="Typing practice input"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="absolute inset-0 w-full h-full opacity-0 cursor-text"
        />
      </div>

      {/* Smooth Spring Progress Track */}
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden border border-border/60">
        <motion.div
          className="h-full bg-accent rounded-full"
          initial={false}
          animate={{ width: `${stats.progress}%` }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        />
      </div>

      {/* Smooth Completion Banner */}
      <AnimatePresence>
        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
            className="p-4 rounded-xl bg-accent-soft border border-accent/35 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center shrink-0">
                <Trophy size={16} />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">
                  Run Complete — {stats.wpm} WPM at {stats.accuracy}% Accuracy
                </p>
                <p className="text-[11px] font-mono tabular-nums text-secondary-text">
                  Finished {target.length} characters in {stats.elapsedSec.toFixed(1)}s · Peak Streak: {bestStreak}
                </p>
              </div>
            </div>

            <button
              onClick={() => reset(lengthMode, true)}
              className="px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
            >
              Next Passage
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
