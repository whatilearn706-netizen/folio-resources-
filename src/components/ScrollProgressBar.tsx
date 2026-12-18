'use client';

import React, { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress((prev) => (prev === 0 ? prev : 0));
        return;
      }
      const next = Math.round(Math.min(1, Math.max(0, window.scrollY / maxScroll)) * 500) / 500;
      setProgress((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 h-[2px] z-50 bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#7E8590] via-[#D4D8DF] to-[#FFFFFF] transition-opacity duration-300"
        style={{
          transform: `scaleX(${progress})`,
          opacity: progress > 0.01 ? 0.9 : 0,
        }}
      />
    </div>
  );
}
