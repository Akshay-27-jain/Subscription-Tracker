'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

// ============================================================
// 1. useScrollReveal — Triggers animation when element enters viewport
// ============================================================
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // Only fire once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ============================================================
// 2. useCountUp — Animated number counter from 0 to target
// ============================================================
export function useCountUp(target: number, duration = 1400, start = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!start || target === 0) return;

    const startTime = performance.now();
    const startVal = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(startVal + (target - startVal) * eased));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, start]);

  return count;
}

// ============================================================
// 3. AnimatedCounter — Drop-in component for counting numbers
// ============================================================
interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({ value, prefix = '', suffix = '', className = '', duration = 1400 }: AnimatedCounterProps) {
  const { ref, visible } = useScrollReveal(0.2);
  const count = useCountUp(value, duration, visible);

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

// ============================================================
// 4. ScrollRevealSection — Wraps children with reveal animation
// ============================================================
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // ms
  direction?: 'up' | 'left' | 'right' | 'fade';
}

export function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }: ScrollRevealProps) {
  const { ref, visible } = useScrollReveal(0.1);

  const initial: Record<string, string> = {
    up:    'opacity-0 translate-y-10',
    left:  'opacity-0 -translate-x-10',
    right: 'opacity-0 translate-x-10',
    fade:  'opacity-0',
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0 translate-x-0' : initial[direction]} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}

// ============================================================
// 5. SkeletonCard — Shimmer loading placeholder
// ============================================================
export function SkeletonCard({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`rounded-3xl border border-zinc-800 overflow-hidden p-6 space-y-3 ${className}`} style={{ background: 'linear-gradient(145deg, #111113, #0a0a0c)' }}>
      <div className="h-4 rounded-xl bg-zinc-800 animate-pulse w-2/3" />
      <div className="h-8 rounded-xl bg-zinc-800 animate-pulse w-1/2" />
      {Array.from({ length: lines - 2 }).map((_, i) => (
        <div key={i} className="h-3 rounded-xl bg-zinc-800/60 animate-pulse" style={{ width: `${70 + i * 5}%` }} />
      ))}
    </div>
  );
}

// ============================================================
// 6. SkeletonText — Inline shimmer text placeholder
// ============================================================
export function SkeletonText({ width = 'w-32', height = 'h-4' }: { width?: string; height?: string }) {
  return <div className={`${width} ${height} rounded-lg bg-zinc-800 animate-pulse`} />;
}

// ============================================================
// 7. DragBucket — Drag & Drop status bucket
// ============================================================
export function useDragDrop<T extends { id: string; status: string }>() {
  const [dragging, setDragging] = useState<string | null>(null);

  const onDragStart = useCallback((id: string) => {
    setDragging(id);
  }, []);

  const onDragEnd = useCallback(() => {
    setDragging(null);
  }, []);

  const onDrop = useCallback((
    e: React.DragEvent,
    newStatus: string,
    items: T[],
    onUpdate: (id: string, status: string) => void
  ) => {
    e.preventDefault();
    if (dragging) {
      onUpdate(dragging, newStatus);
      setDragging(null);
    }
  }, [dragging]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  return { dragging, onDragStart, onDragEnd, onDrop, onDragOver };
}
