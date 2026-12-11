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

    // Wait until elements inside viewport actually paint their hidden frame before revealing
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
      triggerSmooth();
      return () => {
        if (rafA) window.cancelAnimationFrame(rafA);
        if (rafB) window.cancelAnimationFrame(rafB);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -64px 0px',
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafA) window.cancelAnimationFrame(rafA);
      if (rafB) window.cancelAnimationFrame(rafB);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-[820ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0) scale(1)'
          : `translate3d(0, ${distancePx}px, 0) scale(0.94)`,
        filter: visible ? 'blur(0px)' : 'blur(4px)',
        transitionDelay: `${visible ? delayMs : 0}ms`,
      }}
    >
      {children}
    </div>
  );
}
