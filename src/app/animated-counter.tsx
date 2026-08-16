"use client";

import { useEffect, useState, useRef } from "react";

interface AnimatedCounterProps {
  end: number;
  isDecimal?: boolean;
  duration?: number;
}

export function AnimatedCounter({ end, isDecimal = false, duration = 2000 }: AnimatedCounterProps) {
  const [count, setCount] = useState(isDecimal ? end / 10 : end);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || hasAnimated) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          // Animate from 0 to end as a purely decorative effect
          setCount(0);
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * end * 10) / 10;
            setCount(isDecimal ? current / 10 : Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(isDecimal ? end / 10 : end);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration, isDecimal, hasAnimated]);

  return <span ref={ref}>{isDecimal ? count.toFixed(1) : count.toLocaleString()}</span>;
}
