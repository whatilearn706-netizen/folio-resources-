'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  distancePx?: number;
  className?: string;
}

/**
 * Scroll-driven staggered reveal matching an effortless cascading wave:
 * cards enter smoothly from below (translateY + scale + opacity + subtle blur)
 * right as they cross into the visible viewport, allowing left-to-right
 * row-by-row staggering without flashing blank on scroll back.
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  distancePx = 44,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let rafA = 0;
    let rafB = 0;

    const triggerSmooth = () => {
      rafA = window.requestAnimationFrame(() => {
        rafB = window.requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    };

    const rect = el.getBoundingClientRect();
    if (
      rect.height > window.innerHeight * 0.65 ||
      (rect.top < window.innerHeight + 60 && rect.bottom > -40)
    ) {
      triggerSmooth();
      return () => {
        if (rafA) window.cancelAnimationFrame(rafA);
        if (rafB) window.cancelAnimationFrame(rafB);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.height > window.innerHeight * 0.65
          ) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '80px 0px 80px 0px',
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafA) window.cancelAnimationFrame(rafA);
      if (rafB) window.cancelAnimationFrame(rafB);
    };
  }, []);

  const cappedDistance = Math.min(distancePx, 16);
  const cappedDelay = Math.min(delayMs, 120);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-300 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0)'
          : `translate3d(0, ${cappedDistance}px, 0)`,
        transitionDelay: `${visible ? cappedDelay : 0}ms`,
      }}
    >
      {children}
    </div>
  );
}
