'use client';

import React, { useCallback, useEffect, useImperativeHandle, useRef } from 'react';

export interface ElasticThreadHandle {
  /** Imperatively pluck the thread at normalized position u (0..1) with impulse (px/s). */
  pluck: (u: number, impulse: number, initialDisplacement?: number) => void;
  /** Set the scroll-driven progress fraction (0..1) directly without triggering React re-renders. */
  setProgress: (pct: number, style?: { stroke?: string; strokeWidth?: number; opacity?: number }) => void;
}

export interface ElasticThreadProps {
  /** 'horizontal' spans left-to-right; 'vertical' spans top-to-bottom. */
  orientation?: 'horizontal' | 'vertical';
  /** Base hairline stroke color. */
  color?: string;
  /** Base hairline stroke width (px). */
  strokeWidth?: number;
  /** Show an overlaid progress path that bends in exact lockstep with the thread. */
  showProgress?: boolean;
  /** Initial progress color. */
  progressColor?: string;
  /** Initial progress stroke width (px). */
  progressWidth?: number;
  /** Extra classes for the wrapper element (positioning, responsive display, etc.). */
  className?: string;
  /** Maximum elastic deflection in px so threads never collide with text. */
  maxDeflection?: number;
  /** Spring stiffness (higher = snappier twang). */
  stiffness?: number;
  /** Damping coefficient (lower = longer ring/oscillation). */
  damping?: number;
}

const SEGMENTS = 32;
const BLEED = 36; // SVG bleed on each side of the centerline so peaks never clip

function clamp(n: number, min: number, max: number): number {
  return n < min ? min : n > max ? max : n;
}

/**
 * Generates a taut-anchored string SVG path where both ends stay strictly pinned at 0
 * and the belly peaks smoothly near normalized position `u` (0..1) with an optional
 * second-harmonic S-wave component for authentic plucked-rule rebound.
 */
function buildThreadPath(
  length: number,
  orientation: 'horizontal' | 'vertical',
  displacement: number,
  u: number,
  waveAmp: number,
  wavePhase: number
): string {
  const safeLen = Math.max(10, length);
  const peak = clamp(u, 0.1, 0.9);
  const pts: string[] = [];

  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS;
    // Fundamental taut-string envelope biased asymmetrically toward the pluck contact point
    const env =
      Math.sin(Math.PI * t) *
      (0.38 + 0.62 * Math.exp(-Math.pow((t - peak) / 0.3, 2)));
    // Subtle secondary harmonic ripple when rebounding
    const harmonic = waveAmp * Math.sin(2 * Math.PI * t) * Math.sin(wavePhase);
    const offset = displacement * env + harmonic;
    const along = t * safeLen;
    const cross = BLEED + offset;

    if (orientation === 'horizontal') {
      pts.push(`${along.toFixed(1)},${cross.toFixed(2)}`);
    } else {
      pts.push(`${cross.toFixed(2)},${along.toFixed(1)}`);
    }
  }

  return `M${pts[0]} L${pts.slice(1).join(' L')}`;
}

export const ElasticThread = React.forwardRef<ElasticThreadHandle, ElasticThreadProps>(
  function ElasticThread(
    {
      orientation = 'horizontal',
      color = 'rgba(29, 43, 58, 0.18)',
      strokeWidth = 1,
      showProgress = false,
      progressColor = '#344E4C',
      progressWidth = 2,
      className = '',
      maxDeflection = 26,
      stiffness = 195,
      damping = 7.4,
    },
    ref
  ) {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const svgRef = useRef<SVGSVGElement | null>(null);
    const basePathRef = useRef<SVGPathElement | null>(null);
    const progressPathRef = useRef<SVGPathElement | null>(null);

    const stateRef = useRef({
      length: 600,
      y: 0,
      v: 0,
      u: 0.5,
      waveAmp: 0,
      wavePhase: 0,
      waveDecay: 0,
      grabbed: false,
      grabTarget: 0,
      rafId: 0,
      lastTime: 0,
      reducedMotion: false,
      progress: 0,
    });

    const paint = useCallback(() => {
      const s = stateRef.current;
      const basePath = basePathRef.current;
      if (!basePath) return;

      const d = buildThreadPath(
        s.length,
        orientation,
        s.reducedMotion ? 0 : s.y,
        s.u,
        s.reducedMotion ? 0 : s.waveAmp,
        s.wavePhase
      );
      basePath.setAttribute('d', d);

      const progPath = progressPathRef.current;
      if (progPath) {
        progPath.setAttribute('d', d);
        const clamped = clamp(s.progress, 0, 1);
        progPath.setAttribute('stroke-dashoffset', (1 - clamped).toFixed(4));
        progPath.style.opacity = clamped > 0.002 ? '1' : '0';
      }
    }, [orientation]);

    const stepLoop = useCallback(
      (now: number) => {
        const s = stateRef.current;
        const dt = s.lastTime ? Math.min(0.032, (now - s.lastTime) / 1000) : 1 / 60;
        s.lastTime = now;

        if (s.grabbed) {
          // Elastic follow toward pointer while grabbed
          const diff = s.grabTarget - s.y;
          s.y += diff * Math.min(1, dt * 26);
          s.v = 0;
          s.waveAmp *= Math.pow(0.06, dt);
          paint();
          s.rafId = window.requestAnimationFrame(stepLoop);
          return;
        }

        // Damped harmonic spring integration (semi-implicit Euler)
        const force = -stiffness * s.y - damping * s.v;
        s.v += force * dt;
        s.y += s.v * dt;

        // Second-harmonic travelling wave decay
        s.wavePhase += dt * 19;
        s.waveAmp *= Math.exp(-dt * 4.8);

        const isMoving =
          Math.abs(s.y) > 0.06 ||
          Math.abs(s.v) > 0.4 ||
          Math.abs(s.waveAmp) > 0.06;

        if (!isMoving) {
          s.y = 0;
          s.v = 0;
          s.waveAmp = 0;
          s.rafId = 0;
          s.lastTime = 0;
          paint();
          return;
        }

        paint();
        s.rafId = window.requestAnimationFrame(stepLoop);
      },
      [damping, paint, stiffness]
    );

    const ensureLoop = useCallback(() => {
      const s = stateRef.current;
      if (s.reducedMotion || s.rafId !== 0) return;
      s.lastTime = 0;
      s.rafId = window.requestAnimationFrame(stepLoop);
    }, [stepLoop]);

    useImperativeHandle(
      ref,
      () => ({
        pluck(u: number, impulse: number, initialDisplacement = 0) {
          const s = stateRef.current;
          if (s.reducedMotion) return;
          s.u = clamp(u, 0.1, 0.9);
          s.v = clamp(s.v + impulse, -680, 680);
          if (initialDisplacement !== 0) {
            s.y = clamp(s.y + initialDisplacement, -maxDeflection, maxDeflection);
          }
          // Kick a gentle asymmetric ripple proportional to impulse
          const ripple = Math.min(7.5, Math.abs(impulse) * 0.015 + Math.abs(initialDisplacement) * 0.25);
          s.waveAmp = Math.max(s.waveAmp, ripple);
          ensureLoop();
        },
        setProgress(pct, style) {
          const s = stateRef.current;
          s.progress = clamp(pct, 0, 1);
          const progPath = progressPathRef.current;
          if (progPath) {
            progPath.setAttribute('stroke-dashoffset', (1 - s.progress).toFixed(4));
            const targetOpacity =
              style?.opacity !== undefined ? style.opacity : s.progress > 0.002 ? 1 : 0;
            progPath.style.opacity = s.progress > 0.002 ? String(targetOpacity) : '0';
            if (style?.stroke) progPath.setAttribute('stroke', style.stroke);
            if (style?.strokeWidth !== undefined) {
              progPath.setAttribute('stroke-width', String(style.strokeWidth));
            }
          }
        },
      }),
      [ensureLoop, maxDeflection]
    );

    // Measure length with ResizeObserver + track reduced-motion
    useEffect(() => {
      const s = stateRef.current;
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      s.reducedMotion = mq.matches;
      const onMotionChange = (e: MediaQueryListEvent) => {
        s.reducedMotion = e.matches;
        if (e.matches) {
          s.y = 0;
          s.v = 0;
          s.waveAmp = 0;
          if (s.rafId) {
            window.cancelAnimationFrame(s.rafId);
            s.rafId = 0;
          }
          paint();
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onMotionChange);
      }

      const updateSize = () => {
        const el = wrapperRef.current;
        const svg = svgRef.current;
        if (!el || !svg) return;
        const rect = el.getBoundingClientRect();
        const len = Math.max(10, orientation === 'horizontal' ? rect.width : rect.height);
        s.length = len;
        if (orientation === 'horizontal') {
          svg.setAttribute('viewBox', `0 0 ${len.toFixed(1)} ${BLEED * 2}`);
        } else {
          svg.setAttribute('viewBox', `0 0 ${BLEED * 2} ${len.toFixed(1)}`);
        }
        paint();
      };

      updateSize();
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
      if (ro && wrapperRef.current) ro.observe(wrapperRef.current);

      return () => {
        if (typeof mq.removeEventListener === 'function') {
          mq.removeEventListener('change', onMotionChange);
        }
        ro?.disconnect();
        if (s.rafId) {
          window.cancelAnimationFrame(s.rafId);
          s.rafId = 0;
        }
      };
    }, [orientation, paint]);

    // Passive pointer crossing & pull-and-release detection (never blocks buttons/links!)
    // Optimized with IntersectionObserver + cached DOMRect so offscreen threads do ZERO work
    // and mouse moves never trigger forced synchronous layout reflows across all 13 threads.
    useEffect(() => {
      const el = wrapperRef.current;
      if (!el) return;

      let prevX = -9999;
      let prevY = -9999;
      let lastMoveAt = 0;
      let activePointerId: number | null = null;
      let inViewport = typeof IntersectionObserver === 'undefined';
      let cachedRect: DOMRect | null = null;
      let rectDirty = true;

      const getRect = (): DOMRect => {
        if (rectDirty || !cachedRect) {
          cachedRect = el.getBoundingClientRect();
          rectDirty = false;
        }
        return cachedRect;
      };

      const markDirty = () => {
        rectDirty = true;
      };

      const io =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              (entries) => {
                inViewport = entries.some((entry) => entry.isIntersecting);
                if (inViewport) rectDirty = true;
              },
              { rootMargin: '180px 0px' }
            )
          : null;
      io?.observe(el);

      const onPointerMove = (e: PointerEvent) => {
        const s = stateRef.current;
        if (s.reducedMotion) return;
        if (!inViewport && !s.grabbed) return;

        const now = performance.now();
        const dt = Math.max(8, now - (lastMoveAt || now - 16));
        const rect = getRect();

        if (s.grabbed && activePointerId === e.pointerId) {
          if (orientation === 'horizontal') {
            const center = rect.top + rect.height / 2;
            s.u = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0.1, 0.9);
            s.grabTarget = clamp(e.clientY - center, -maxDeflection, maxDeflection);
          } else {
            const center = rect.left + rect.width / 2;
            s.u = clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0.1, 0.9);
            s.grabTarget = clamp(e.clientX - center, -maxDeflection, maxDeflection);
          }
          prevX = e.clientX;
          prevY = e.clientY;
          lastMoveAt = now;
          return;
        }

        // Only detect sweep crossings on visible threads
        if (rect.width < 2 && rect.height < 2) return;

        if (orientation === 'horizontal') {
          const lineY = rect.top + rect.height / 2;
          const withinX = e.clientX >= rect.left - 8 && e.clientX <= rect.right + 8;
          const crossed =
            prevY !== -9999 &&
            ((prevY < lineY && e.clientY >= lineY) ||
              (prevY > lineY && e.clientY <= lineY));

          if (withinX && crossed) {
            const speed = ((e.clientY - prevY) / dt) * 1000;
            const u = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0.1, 0.9);
            const impulse = clamp(speed * 0.42, -520, 520);
            const nudge = Math.sign(speed || 1) * Math.min(11, Math.abs(speed) * 0.012);
            s.u = u;
            s.v = clamp(s.v + impulse, -680, 680);
            s.y = clamp(s.y + nudge, -maxDeflection, maxDeflection);
            s.waveAmp = Math.max(s.waveAmp, Math.min(6.5, Math.abs(impulse) * 0.013));
            ensureLoop();
          }
        } else {
          const lineX = rect.left + rect.width / 2;
          const withinY = e.clientY >= rect.top - 8 && e.clientY <= rect.bottom + 8;
          const crossed =
            prevX !== -9999 &&
            ((prevX < lineX && e.clientX >= lineX) ||
              (prevX > lineX && e.clientX <= lineX));

          if (withinY && crossed) {
            const speed = ((e.clientX - prevX) / dt) * 1000;
            const u = clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0.1, 0.9);
            const impulse = clamp(speed * 0.42, -520, 520);
            const nudge = Math.sign(speed || 1) * Math.min(11, Math.abs(speed) * 0.012);
            s.u = u;
            s.v = clamp(s.v + impulse, -680, 680);
            s.y = clamp(s.y + nudge, -maxDeflection, maxDeflection);
            s.waveAmp = Math.max(s.waveAmp, Math.min(6.5, Math.abs(impulse) * 0.013));
            ensureLoop();
          }
        }

        prevX = e.clientX;
        prevY = e.clientY;
        lastMoveAt = now;
      };

      const onPointerDown = (e: PointerEvent) => {
        const s = stateRef.current;
        if (!inViewport || s.reducedMotion) return;
        const target = e.target as HTMLElement | null;
        if (target && target.closest('button, a, input, select, textarea, [role="radio"]')) {
          return;
        }
        const rect = el.getBoundingClientRect();
        cachedRect = rect;
        rectDirty = false;
        if (rect.width < 2 && rect.height < 2) return;

        if (orientation === 'horizontal') {
          const lineY = rect.top + rect.height / 2;
          if (
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            Math.abs(e.clientY - lineY) <= 14
          ) {
            s.grabbed = true;
            activePointerId = e.pointerId;
            s.u = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0.1, 0.9);
            s.grabTarget = clamp(e.clientY - lineY, -maxDeflection, maxDeflection);
            ensureLoop();
          }
        } else {
          const lineX = rect.left + rect.width / 2;
          if (
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom &&
            Math.abs(e.clientX - lineX) <= 14
          ) {
            s.grabbed = true;
            activePointerId = e.pointerId;
            s.u = clamp((e.clientY - rect.top) / Math.max(1, rect.height), 0.1, 0.9);
            s.grabTarget = clamp(e.clientX - lineX, -maxDeflection, maxDeflection);
            ensureLoop();
          }
        }
      };

      const releaseGrab = () => {
        const s = stateRef.current;
        if (!s.grabbed) return;
        s.grabbed = false;
        activePointerId = null;
        // Release snap imparts an extra lively harmonic wave
        s.waveAmp = Math.max(s.waveAmp, Math.min(7, Math.abs(s.y) * 0.3));
        s.v = -s.y * 2.8;
        ensureLoop();
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', releaseGrab, { passive: true });
      window.addEventListener('pointercancel', releaseGrab, { passive: true });
      window.addEventListener('scroll', markDirty, { passive: true });
      window.addEventListener('resize', markDirty, { passive: true });
      window.addEventListener('blur', releaseGrab);

      return () => {
        io?.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointerup', releaseGrab);
        window.removeEventListener('pointercancel', releaseGrab);
        window.removeEventListener('scroll', markDirty);
        window.removeEventListener('resize', markDirty);
        window.removeEventListener('blur', releaseGrab);
      };
    }, [ensureLoop, maxDeflection, orientation]);

    const isHorizontal = orientation === 'horizontal';

    return (
      <div
        ref={wrapperRef}
        aria-hidden="true"
        className={`pointer-events-none select-none ${
          isHorizontal ? 'relative w-full h-px' : 'relative w-px h-full'
        } ${className}`}
      >
        <svg
          ref={svgRef}
          preserveAspectRatio="none"
          className="absolute overflow-visible pointer-events-none"
          style={
            isHorizontal
              ? { left: 0, top: `${-BLEED}px`, width: '100%', height: `${BLEED * 2}px` }
              : { top: 0, left: `${-BLEED}px`, height: '100%', width: `${BLEED * 2}px` }
          }
        >
          <path
            ref={basePathRef}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {showProgress && (
            <path
              ref={progressPathRef}
              fill="none"
              stroke={progressColor}
              strokeWidth={progressWidth}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              style={{ opacity: 0, transition: 'stroke 240ms ease, stroke-width 240ms ease' }}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      </div>
    );
  }
);
