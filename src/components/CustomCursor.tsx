'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'text' | 'badge';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [badgeText, setBadgeText] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Instant dot + smooth spring-trailing ring
  const dotX = useSpring(rawX, { stiffness: 1200, damping: 45, mass: 0.2 });
  const dotY = useSpring(rawY, { stiffness: 1200, damping: 45, mass: 0.2 });
  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const updateTargetState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant('default');
        setBadgeText('');
        return;
      }

      const directActionEl = target.closest(
        'a, button, select, label, summary, input[type="checkbox"], input[type="radio"], input[type="range"], input[type="color"]'
      );
      const customBadgeEl = target.closest('[data-cursor]');

      if (customBadgeEl && (!directActionEl || directActionEl.hasAttribute('data-cursor') || customBadgeEl === directActionEl)) {
        const label = customBadgeEl.getAttribute('data-cursor') || '';
        if (label) {
          setVariant('badge');
          setBadgeText(label);
          return;
        }
      }

      const textEl = target.closest(
        'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]), textarea'
      );
      if (textEl) {
        setVariant('text');
        setBadgeText('');
        return;
      }

      if (directActionEl || target.closest('[role="button"]')) {
        setVariant('pointer');
        setBadgeText('');
        return;
      }

      setVariant('default');
      setBadgeText('');
    };

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      updateTargetState(e.target);
    };

    const onDown = (e: MouseEvent) => {
      setIsPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 450);
    };

    const onUp = () => setIsPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const ringSize =
    variant === 'badge' ? 0 : variant === 'pointer' ? 42 : variant === 'text' ? 20 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
    >
      {/* Click Ripple Pulses */}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0.55, scale: 0.35 }}
            animate={{ opacity: 0, scale: 2.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
            style={{ left: r.x, top: r.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-accent bg-accent/15"
          />
        ))}
      </AnimatePresence>

      {/* Subtle Ambient Aura */}
      <motion.div
        style={{ x: ringX, y: ringY, opacity: visible ? 0.35 : 0 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-accent/20 blur-xl transition-opacity duration-200"
      />

      {/* Trailing Interactive Ring / Action Pill */}
      {variant === 'badge' ? (
        <motion.div
          style={{ x: ringX, y: ringY }}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{
            scale: isPressed ? 0.92 : 1,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.16 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-semibold tracking-wide shadow-lg shadow-accent/35 whitespace-nowrap"
        >
          {badgeText} ↗
        </motion.div>
      ) : (
        <motion.div
          style={{ x: ringX, y: ringY }}
          animate={{
            width: variant === 'text' ? 3 : ringSize,
            height: variant === 'text' ? 22 : ringSize,
            borderRadius: variant === 'text' ? 4 : 9999,
            scale: isPressed ? 0.78 : 1,
            opacity: visible ? 1 : 0,
            backgroundColor:
              variant === 'pointer'
                ? 'color-mix(in srgb, var(--accent) 16%, transparent)'
                : variant === 'text'
                ? 'var(--accent)'
                : 'transparent',
            borderWidth: variant === 'text' ? 0 : 1.5,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 border-accent/70"
        />
      )}

      {/* Precision Core Dot */}
      {variant !== 'badge' && variant !== 'text' && (
        <motion.div
          style={{ x: dotX, y: dotY }}
          animate={{
            scale: isPressed ? 1.5 : variant === 'pointer' ? 0.55 : 1,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.12 }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
        />
      )}
    </div>
  );
}
