'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { TechLogo, type TechLogoId } from '@/components/TechLogos';

interface OwlStop {
  id: string;
  label: string;
  logo: TechLogoId;
  caption: string;
  side: 'left' | 'right';
  vbX: number;
  vbY: number;
  xPct: number;
  yPct: number;
  /** S-curve arc-length progress (0..1) where the owl arrives at this language */
  threshold: number;
}

const VB_W = 1400;
const LEFT_X = 76;
const RIGHT_X = 1324;
const STOP_Y0 = 225;
const STOP_DY = 225;
const VB_H = STOP_Y0 + 10 * STOP_DY + 120; // 2595 — tighter 225px S-curve rhythm + Option 2 tail below 'C'

const STOP_META: Array<{ id: string; label: string; logo: TechLogoId; caption: string }> = [
  { id: 'java', label: 'Java', logo: 'java', caption: 'Print your first line.' },
  { id: 'python', label: 'Python', logo: 'python', caption: 'Draw a spiral.' },
  { id: 'html', label: 'HTML', logo: 'html', caption: 'Build a page.' },
  { id: 'css', label: 'CSS', logo: 'css', caption: 'Add some color.' },
  { id: 'javascript', label: 'JavaScript', logo: 'javascript', caption: 'Make it come alive.' },
  { id: 'react', label: 'React', logo: 'react', caption: 'Build reusable UI.' },
  { id: 'sql', label: 'SQL', logo: 'sql', caption: 'Find the top score.' },
  { id: 'mysql', label: 'MySQL', logo: 'mysql', caption: 'Save a score.' },
  { id: 'excel', label: 'Excel', logo: 'excel', caption: 'Spot the pattern.' },
  { id: 'cpp', label: 'C++', logo: 'cpp', caption: 'Solve it faster.' },
  { id: 'c', label: 'C', logo: 'c', caption: 'Touch the memory.' },
];

const OWL_STOPS: OwlStop[] = STOP_META.map((meta, i) => {
  const isLeft = i % 2 === 0;
  const vbX = isLeft ? LEFT_X : RIGHT_X;
  const vbY = STOP_Y0 + i * STOP_DY;
  return {
    ...meta,
    side: isLeft ? 'left' : 'right',
    vbX,
    vbY,
    xPct: (vbX / VB_W) * 100,
    yPct: (vbY / VB_H) * 100,
    threshold: (i + 1) / STOP_META.length,
  };
});

// Continuous unbroken ribbon S-curve flowing smoothly behind every logo (1400 × 2595 viewBox)
const PATH_NODES: Array<{ x: number; y: number }> = [
  { x: RIGHT_X, y: STOP_Y0 - STOP_DY },
  ...OWL_STOPS.map((s) => ({ x: s.vbX, y: s.vbY })),
];

const FLIGHT_PATH_D = PATH_NODES.map((pt, i) => {
  if (i === 0) return `M ${pt.x} ${pt.y}`;
  const prev = PATH_NODES[i - 1];
  const dx = pt.x - prev.x;
  const dy = pt.y - prev.y;
  const c1x = Math.round(prev.x + dx * 0.08);
  const c1y = Math.round(prev.y + dy * 0.82);
  const c2x = Math.round(pt.x - dx * 0.08);
  const c2y = Math.round(pt.y - dy * 0.82);
  return `C ${c1x} ${c1y}, ${c2x} ${c2y}, ${pt.x} ${pt.y}`;
}).join(' ');

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function quadBezier(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  t: number
) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

interface OrganicLeaf {
  /** Uneven progress along path (0..1) so leaves cluster naturally with no repeating pattern */
  t: number;
  side: 1 | -1;
  angleOffset: number;
  scale: number;
  variant: 0 | 1 | 2;
  fill: string;
  opacity: number;
}

// 27 irregularly scattered botanical leaves placed in open curve stretches (>= 130 units clear of every logo)
const ORGANIC_LEAVES: OrganicLeaf[] = [
  { t: 0.032, side: -1, angleOffset: -36, scale: 0.9, variant: 0, fill: '#7FA99B', opacity: 0.78 },
  { t: 0.044, side: 1, angleOffset: 42, scale: 0.72, variant: 1, fill: '#94A67A', opacity: 0.72 },
  { t: 0.122, side: -1, angleOffset: -52, scale: 1.05, variant: 2, fill: '#6C9A94', opacity: 0.8 },
  { t: 0.135, side: 1, angleOffset: 30, scale: 0.82, variant: 0, fill: '#C59A5E', opacity: 0.68 },
  { t: 0.148, side: 1, angleOffset: 66, scale: 0.68, variant: 1, fill: '#7FA99B', opacity: 0.72 },
  { t: 0.218, side: -1, angleOffset: -40, scale: 1.12, variant: 1, fill: '#628A80', opacity: 0.78 },
  { t: 0.232, side: 1, angleOffset: 48, scale: 0.86, variant: 2, fill: '#8FA278', opacity: 0.75 },
  { t: 0.246, side: -1, angleOffset: -28, scale: 0.66, variant: 0, fill: '#C99E64', opacity: 0.66 },
  { t: 0.312, side: 1, angleOffset: 38, scale: 1.02, variant: 0, fill: '#7FA99B', opacity: 0.78 },
  { t: 0.330, side: -1, angleOffset: -58, scale: 0.92, variant: 1, fill: '#6C9A94', opacity: 0.76 },
  { t: 0.342, side: -1, angleOffset: -22, scale: 0.65, variant: 0, fill: '#94A67A', opacity: 0.7 },
  { t: 0.398, side: 1, angleOffset: 44, scale: 1.16, variant: 2, fill: '#5F847B', opacity: 0.78 },
  { t: 0.412, side: -1, angleOffset: -34, scale: 0.8, variant: 1, fill: '#C59A5E', opacity: 0.68 },
  { t: 0.425, side: 1, angleOffset: 54, scale: 0.96, variant: 0, fill: '#8FA278', opacity: 0.76 },
  { t: 0.492, side: 1, angleOffset: 20, scale: 0.68, variant: 1, fill: '#7FA99B', opacity: 0.72 },
  { t: 0.514, side: -1, angleOffset: -46, scale: 1.08, variant: 2, fill: '#6C9A94', opacity: 0.8 },
  { t: 0.578, side: 1, angleOffset: 32, scale: 0.76, variant: 0, fill: '#94A67A', opacity: 0.74 },
  { t: 0.596, side: -1, angleOffset: -60, scale: 0.95, variant: 1, fill: '#628A80', opacity: 0.78 },
  { t: 0.610, side: 1, angleOffset: 46, scale: 0.72, variant: 0, fill: '#C99E64', opacity: 0.68 },
  { t: 0.668, side: -1, angleOffset: -30, scale: 1.14, variant: 2, fill: '#7FA99B', opacity: 0.8 },
  { t: 0.684, side: 1, angleOffset: 50, scale: 0.84, variant: 1, fill: '#8FA278', opacity: 0.76 },
  { t: 0.764, side: -1, angleOffset: -42, scale: 0.9, variant: 0, fill: '#6C9A94', opacity: 0.78 },
  { t: 0.788, side: -1, angleOffset: -14, scale: 0.64, variant: 1, fill: '#C59A5E', opacity: 0.68 },
  { t: 0.848, side: 1, angleOffset: 36, scale: 1.04, variant: 2, fill: '#5F847B', opacity: 0.78 },
  { t: 0.872, side: -1, angleOffset: -52, scale: 0.78, variant: 0, fill: '#7FA99B', opacity: 0.75 },
  { t: 0.942, side: 1, angleOffset: 28, scale: 0.88, variant: 1, fill: '#8FA278', opacity: 0.74 },
  { t: 0.964, side: -1, angleOffset: -38, scale: 0.76, variant: 0, fill: '#6C9A94', opacity: 0.76 },
];

function LeafGlyph({ variant, fill, opacity }: { variant: 0 | 1 | 2; fill: string; opacity: number }) {
  if (variant === 0) {
    // Slender willow-style single leaf with central midrib & delicate veins
    return (
      <g opacity={opacity}>
        <path
          d="M 0 0 C 3 -2, 6 -7, 13 -9 C 20 -11, 27 -8, 30 -4 C 24 0, 17 3, 10 2 C 5 2, 2 1, 0 0 Z"
          fill={fill}
          stroke="#411E04"
          strokeOpacity="0.4"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M -1 0 C 8 -1.5, 18 -3, 28 -4 M 11 -2.5 L 15 -6.5 M 16 -3 L 20 -6.2 M 13 -1.2 L 17 1.2"
          fill="none"
          stroke="#411E04"
          strokeOpacity="0.34"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (variant === 1) {
    // Fuller rounded botanical leaf with soft curved veins
    return (
      <g opacity={opacity}>
        <path
          d="M 0 0 C 4 -4, 9 -11, 17 -11 C 23 -11, 27 -6, 26 -1 C 24 4, 17 7, 10 5 C 5 4, 2 2, 0 0 Z"
          fill={fill}
          stroke="#411E04"
          strokeOpacity="0.4"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path
          d="M -1 0 C 8 -2, 16 -2.5, 24 -1.5 M 10 -2.5 L 14 -8 M 16 -2.3 L 20 -6.5 M 12 -1 L 16 3.5"
          fill="none"
          stroke="#411E04"
          strokeOpacity="0.32"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
      </g>
    );
  }
  // Natural twin-leaf sprig sharing a tiny stem
  return (
    <g opacity={opacity}>
      <path d="M 0 0 Q 6 -3, 12 -4" fill="none" stroke="#5E3516" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M 7 -2 C 9 -9, 16 -14, 22 -12 C 21 -6, 15 -2, 7 -2 Z"
        fill={fill}
        stroke="#411E04"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <path
        d="M 11 -3 C 16 -4, 24 -2, 27 4 C 21 6, 14 4, 11 -3 Z"
        fill={fill}
        stroke="#411E04"
        strokeOpacity="0.38"
        strokeWidth="1"
      />
      <path
        d="M 8 -2.5 L 19 -10.5 M 12 -2.5 L 23 2.5"
        fill="none"
        stroke="#411E04"
        strokeOpacity="0.3"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
    </g>
  );
}

interface PlacedLeaf extends OrganicLeaf {
  x: number;
  y: number;
  rot: number;
}

interface OwlScrollPathProps {
  isHeroOwlSlide: boolean;
  onOwlAwayChange: (away: boolean) => void;
  onHeroOwlHiddenChange: (hidden: boolean) => void;
}

export function OwlScrollPath({
  isHeroOwlSlide,
  onOwlAwayChange,
  onHeroOwlHiddenChange,
}: OwlScrollPathProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const maskPathRef = useRef<SVGPathElement | null>(null);
  const actorRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const stopWrapperRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stopLinkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const stopLabelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const stopCaptionRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stopCaptionTextRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const stopPillRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const ghostCutoutRefs = useRef<Array<SVGEllipseElement | null>>([]);
  const activeCutoutRefs = useRef<Array<SVGEllipseElement | null>>([]);
  const leafRefs = useRef<Array<SVGGElement | null>>([]);
  const uid = useId().replace(/:/g, '');
  const maskId = `cn-scroll-dash-mask-${uid}`;
  const ghostMaskId = `cn-scroll-ghost-mask-${uid}`;

  const [placedLeaves, setPlacedLeaves] = useState<PlacedLeaf[]>([]);
  const [isVisible, setIsVisible] = useState(true);
  const isHeroOwlSlideRef = useRef(isHeroOwlSlide);
  isHeroOwlSlideRef.current = isHeroOwlSlide;

  // Pause leaf breeze animations whenever #owl-journey is offscreen (zero idle CPU/GPU burn)
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      (entries) => setIsVisible(entries.some((e) => e.isIntersecting)),
      { rootMargin: '200px 0px' }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  const lastAwayRef = useRef<boolean | null>(null);
  const lastHeroHiddenRef = useRef<boolean | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let totalLen = 0;
    let stopArcLens: number[] = [];
    let smoothOverall: number | null = null;
    let smoothTilt = 0;
    let lastFrameTs = 0;
    let lastVeilOpacity = '';
    let lastDashOffset = '';

    const smoothstep = (e0: number, e1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    const getLogoOwlBox = () => {
      const el = document.getElementById('cn-hero-brandmark');
      if (!el) return { cx: 92, cy: 44, size: 32 };
      const r = el.getBoundingClientRect();
      return {
        cx: r.left + r.width * (247.25 / 1270),
        cy: r.top + r.height * (128 / 349),
        size: Math.max(24, r.height * 0.56),
      };
    };

    const getPathViewportPoint = (len: number, sr: DOMRect) => {
      const pEl = pathRef.current;
      if (!pEl) return { x: 400, y: 400 };
      const pt = pEl.getPointAtLength(len);
      return {
        x: sr.left + (pt.x / VB_W) * sr.width,
        y: sr.top + (pt.y / VB_H) * sr.height,
      };
    };

    const resetSpotlight = () => {
      const veil = veilRef.current;
      if (veil && lastVeilOpacity !== '0') {
        veil.style.opacity = '0';
        veil.style.visibility = 'hidden';
        lastVeilOpacity = '0';
      }
      for (let i = 0; i < OWL_STOPS.length; i++) {
        const w = stopWrapperRefs.current[i];
        const lk = stopLinkRefs.current[i];
        const lb = stopLabelRefs.current[i];
        const cap = stopCaptionRefs.current[i];
        const pill = stopPillRefs.current[i];
        if (w) w.style.zIndex = '10';
        if (lk) lk.style.transform = '';
        if (lb) lb.style.transform = '';
        if (cap) cap.style.transform = '';
        if (pill) {
          pill.style.opacity = '0';
          pill.style.transform = 'translateY(8px) scale(0.95)';
          pill.style.pointerEvents = 'none';
        }
      }
    };

    const update = () => {
      rafId = null;
      const sec = sectionRef.current;
      const pEl = pathRef.current;
      const mEl = maskPathRef.current;
      const actor = actorRef.current;
      const veil = veilRef.current;
      if (!sec || !pEl || !mEl || !actor) return;

      if (totalLen === 0) {
        totalLen = pEl.getTotalLength();
        mEl.style.strokeDasharray = `${totalLen}`;

        // Compute exact arc-length position of every stop along FLIGHT_PATH_D
        const sampleCount = 1200;
        const sampled: Array<{ len: number; x: number; y: number }> = [];
        for (let i = 0; i <= sampleCount; i++) {
          const l = (i / sampleCount) * totalLen;
          const pt = pEl.getPointAtLength(l);
          sampled.push({ len: l, x: pt.x, y: pt.y });
        }
        stopArcLens = OWL_STOPS.map((stop) => {
          let bestLen = stop.threshold * totalLen;
          let bestDist = Infinity;
          for (const s of sampled) {
            const d = Math.hypot(s.x - stop.vbX, s.y - stop.vbY);
            if (d < bestDist) {
              bestDist = d;
              bestLen = s.len;
            }
          }
          return bestLen;
        });

        // Anchor organic leaves strictly along open stretches clear of every logo icon & label
        const computed: PlacedLeaf[] = [];
        for (const leaf of ORGANIC_LEAVES) {
          const l = leaf.t * totalLen;
          const pt = pEl.getPointAtLength(l);
          const tooClose = OWL_STOPS.some(
            (stop) => Math.hypot(pt.x - stop.vbX, pt.y - stop.vbY) < 130
          );
          if (tooClose) continue;
          const p1 = pEl.getPointAtLength(Math.max(0, l - 2));
          const p2 = pEl.getPointAtLength(Math.min(totalLen, l + 2));
          const tangentDeg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;
          computed.push({
            ...leaf,
            x: pt.x,
            y: pt.y,
            rot: tangentDeg + leaf.angleOffset,
          });
        }
        setPlacedLeaves(computed);
      }

      if (reduced) {
        mEl.style.strokeDashoffset = '0';
        actor.style.opacity = '0';
        resetSpotlight();
        for (let i = 0; i < OWL_STOPS.length; i++) {
          const lk = stopLinkRefs.current[i];
          const lb = stopLabelRefs.current[i];
          const ct = stopCaptionTextRefs.current[i];
          const gc = ghostCutoutRefs.current[i];
          const ac = activeCutoutRefs.current[i];
          if (lk) {
            lk.style.opacity = '1';
            lk.style.transform = '';
            lk.style.pointerEvents = 'auto';
          }
          if (lb) lb.style.opacity = '1';
          if (ct) ct.style.opacity = '1';
          if (gc) gc.style.opacity = '1';
          if (ac) ac.style.opacity = '1';
        }
        for (let i = 0; i < leafRefs.current.length; i++) {
          const lf = leafRefs.current[i];
          if (lf) lf.style.opacity = '1';
        }
        if (lastAwayRef.current !== false) {
          lastAwayRef.current = false;
          onOwlAwayChange(false);
        }
        if (lastHeroHiddenRef.current !== false) {
          lastHeroHiddenRef.current = false;
          onHeroOwlHiddenChange(false);
        }
        return;
      }

      const nowTs = performance.now();
      const dt = lastFrameTs > 0 ? Math.min(0.05, Math.max(0.004, (nowTs - lastFrameTs) / 1000)) : 1 / 60;
      lastFrameTs = nowTs;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      // Anchor journey completion to #owl-journey's bottom so sections below never delay owl docking
      const secBottomDoc = sec.getBoundingClientRect().bottom + scrollY;
      const journeyEndScroll = Math.max(1, secBottomDoc - vh);
      const targetOverall = Math.max(0, Math.min(1, scrollY / journeyEndScroll));

      // Frame-rate-independent silky glide:
      // - Calm unhurried forward glide (lambda = 5.4) so fast flicks never teleport the owl
      // - Fast responsive catch-up scrolling back UP (lambda = 16) so reverse scrolling feels instant
      let keepLooping = false;
      if (smoothOverall === null || scrollY < 10) {
        smoothOverall = targetOverall;
      } else {
        const diff = targetOverall - smoothOverall;
        if (Math.abs(diff) < 0.00015) {
          smoothOverall = targetOverall;
        } else {
          const lambda = diff < 0 ? 16 : 5.4;
          const alpha = 1 - Math.exp(-lambda * dt);
          smoothOverall += diff * alpha;
          keepLooping = true;
        }
      }

      const overall = smoothOverall;

      // Once the journey finishes, lock the owl in the header logo "O" so scrolling back up never replays anything
      if (overall >= 0.992) {
        completedRef.current = true;
      }

      if (completedRef.current) {
        if (lastDashOffset !== '0') {
          mEl.style.strokeDashoffset = '0';
          lastDashOffset = '0';
        }
        actor.style.opacity = '0';
        lastFrameTs = 0;
        resetSpotlight();
        for (let i = 0; i < OWL_STOPS.length; i++) {
          const lk = stopLinkRefs.current[i];
          const lb = stopLabelRefs.current[i];
          const ct = stopCaptionTextRefs.current[i];
          const gc = ghostCutoutRefs.current[i];
          const ac = activeCutoutRefs.current[i];
          if (lk) {
            lk.style.opacity = '1';
            lk.style.transform = '';
            lk.style.pointerEvents = 'auto';
          }
          if (lb) lb.style.opacity = '1';
          if (ct) ct.style.opacity = '1';
          if (gc) gc.style.opacity = '1';
          if (ac) ac.style.opacity = '1';
        }
        for (let i = 0; i < leafRefs.current.length; i++) {
          const lf = leafRefs.current[i];
          if (lf) lf.style.opacity = '1';
        }
        if (lastAwayRef.current !== false) {
          lastAwayRef.current = false;
          onOwlAwayChange(false);
        }
        if (lastHeroHiddenRef.current !== true) {
          lastHeroHiddenRef.current = true;
          onHeroOwlHiddenChange(true);
        }
        return;
      }

      const pStart = 0.06;
      const pEnd = 0.94;
      const curveT = Math.max(0, Math.min(1, (overall - pStart) / (pEnd - pStart)));
      const atTopOfHero = scrollY < 10 && overall < 0.004;
      const restingInHero = atTopOfHero && isHeroOwlSlideRef.current;

      const pathLen = curveT * totalLen;
      const nextDash = `${(totalLen - pathLen).toFixed(1)}`;
      if (lastDashOffset !== nextDash) {
        mEl.style.strokeDashoffset = nextDash;
        lastDashOffset = nextDash;
      }

      // Progressive one-by-one reveal helper (0 before owl approaches -> 1 once revealed & passed)
      const getStopReveal = (i: number) => {
        if (atTopOfHero || totalLen === 0) return 0;
        const sl = stopArcLens[i] ?? OWL_STOPS[i].threshold * totalLen;
        return smoothstep(sl - 420, sl - 170, pathLen);
      };

      const shouldLogoBeO = !atTopOfHero || isHeroOwlSlideRef.current;
      if (shouldLogoBeO !== lastAwayRef.current) {
        lastAwayRef.current = shouldLogoBeO;
        onOwlAwayChange(shouldLogoBeO);
      }

      const shouldHideHeroOwl = !restingInHero;
      if (shouldHideHeroOwl !== lastHeroHiddenRef.current) {
        lastHeroHiddenRef.current = shouldHideHeroOwl;
        onHeroOwlHiddenChange(shouldHideHeroOwl);
      }

      if (atTopOfHero) {
        actor.style.opacity = '0';
        smoothTilt = 0;
        lastFrameTs = 0;
        resetSpotlight();
        for (let i = 0; i < OWL_STOPS.length; i++) {
          const lk = stopLinkRefs.current[i];
          const lb = stopLabelRefs.current[i];
          const ct = stopCaptionTextRefs.current[i];
          const gc = ghostCutoutRefs.current[i];
          const ac = activeCutoutRefs.current[i];
          if (lk) {
            lk.style.opacity = '0';
            lk.style.transform = 'translateY(18px) scale(0.84)';
            lk.style.pointerEvents = 'none';
          }
          if (lb) lb.style.opacity = '0';
          if (ct) ct.style.opacity = '0';
          if (gc) gc.style.opacity = '0';
          if (ac) ac.style.opacity = '0';
        }
        for (let i = 0; i < leafRefs.current.length; i++) {
          const lf = leafRefs.current[i];
          if (lf) lf.style.opacity = '0';
        }
        return;
      }

      const svgEl = svgRef.current;
      if (!svgEl) return;
      // Read SVG bounding rect ONCE per frame instead of 5× per frame to eliminate layout thrashing
      const sr = svgEl.getBoundingClientRect();

      actor.style.opacity = '1';

      const pathStartPt = getPathViewportPoint(0, sr);
      const pathEndPt = getPathViewportPoint(totalLen, sr);
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      const pathOwlSize = isMobile ? 82 : isTablet ? 112 : 150;
      const iconBaseSize = isMobile ? 62 : isTablet ? 80 : 116;
      const maxZoom = isMobile ? 1.18 : isTablet ? 1.28 : 1.38;

      let cx = pathStartPt.x;
      let cy = pathStartPt.y;
      let size = pathOwlSize;
      let targetTilt = 0;
      let activeIdx = -1;
      let focusAmt = 0;

      if (overall < pStart) {
        const rawT = Math.max(0, Math.min(1, overall / pStart));
        const t = easeInOutCubic(rawT);

        const heroEl = isHeroOwlSlideRef.current
          ? document.getElementById('bn-hero-owl-slot')
          : null;
        const startBox = heroEl
          ? (() => {
              const hr = heroEl.getBoundingClientRect();
              return {
                x: hr.left + hr.width / 2,
                y: hr.top + hr.height / 2,
                size: Math.min(hr.width, hr.height) || 300,
              };
            })()
          : (() => {
              const lb = getLogoOwlBox();
              return { x: lb.cx, y: lb.cy, size: lb.size };
            })();

        const ctrl = isHeroOwlSlideRef.current
          ? {
              x: Math.max(startBox.x, pathStartPt.x) + 72,
              y: (startBox.y + pathStartPt.y) * 0.52,
            }
          : {
              // Swoop gracefully down from the header logo "O" across the hero into the Java->C path
              x: startBox.x + (pathStartPt.x - startBox.x) * 0.34,
              y: startBox.y + (pathStartPt.y - startBox.y) * 0.72,
            };

        const pt = quadBezier({ x: startBox.x, y: startBox.y }, ctrl, pathStartPt, t);
        cx = pt.x;
        cy = pt.y;
        size = startBox.size + (pathOwlSize - startBox.size) * t;
        targetTilt = Math.sin(t * Math.PI) * 14;
      } else if (overall <= pEnd) {
        const len = pathLen;
        const pt = getPathViewportPoint(len, sr);
        const ptPrev = getPathViewportPoint(Math.max(0, len - 8), sr);
        const ptNext = getPathViewportPoint(Math.min(totalLen, len + 8), sr);
        cx = pt.x;
        cy = pt.y;
        size = pathOwlSize;
        targetTilt = Math.max(-11, Math.min(11, (ptNext.x - ptPrev.x) * 0.65));

        // Option 2 spotlight window with soft wider bell curve
        for (let i = 0; i < stopArcLens.length; i++) {
          const dist = Math.abs(len - stopArcLens[i]);
          const outer = 340;
          const inner = 120;
          if (dist < outer) {
            const f = 1 - smoothstep(inner, outer, dist);
            if (f > focusAmt) {
              focusAmt = f;
              activeIdx = i;
            }
          }
        }
      } else {
        const rawT = Math.max(0, Math.min(1, (overall - pEnd) / (0.992 - pEnd)));
        const t = easeInOutCubic(rawT);
        const logoBox = getLogoOwlBox();
        const ctrl = {
          x: pathEndPt.x * 0.35 + logoBox.cx * 0.65 + 90,
          y: pathEndPt.y * 0.25 + logoBox.cy * 0.75 + 80,
        };
        const pt = quadBezier(pathEndPt, ctrl, { x: logoBox.cx, y: logoBox.cy }, t);
        cx = pt.x;
        cy = pt.y;
        size = pathOwlSize + (logoBox.size - pathOwlSize) * t;
        targetTilt = Math.sin(t * Math.PI) * -14;
      }

      // Smooth damped banking into every turn
      const tiltAlpha = 1 - Math.exp(-9 * dt);
      smoothTilt += (targetTilt - smoothTilt) * tiltAlpha;
      const tilt = smoothTilt;
      if (Math.abs(targetTilt - smoothTilt) > 0.12) {
        keepLooping = true;
      }

      // Lightweight frosted cream veil opacity (no backdrop-filter, zero GPU scroll stalls!)
      if (veil) {
        if (focusAmt > 0.01) {
          const nextVeil = focusAmt.toFixed(3);
          if (lastVeilOpacity !== nextVeil) {
            veil.style.visibility = 'visible';
            veil.style.opacity = nextVeil;
            lastVeilOpacity = nextVeil;
          }
        } else if (lastVeilOpacity !== '0') {
          veil.style.opacity = '0';
          veil.style.visibility = 'hidden';
          lastVeilOpacity = '0';
        }
      }

      // Update each stop's progressive reveal + spotlight styles (zero React re-renders!)
      for (let i = 0; i < OWL_STOPS.length; i++) {
        const w = stopWrapperRefs.current[i];
        const lk = stopLinkRefs.current[i];
        const lb = stopLabelRefs.current[i];
        const cap = stopCaptionRefs.current[i];
        const ct = stopCaptionTextRefs.current[i];
        const pill = stopPillRefs.current[i];
        const gc = ghostCutoutRefs.current[i];
        const ac = activeCutoutRefs.current[i];
        const isFocused = i === activeIdx && focusAmt > 0.01;
        const rev = getStopReveal(i);
        const textRev = smoothstep(0.2, 1.0, rev);
        // Only mask the thread cutout once its logo actually begins revealing (zero gap on unrevealed turns!)
        const cutOpacity = smoothstep(0.05, 0.45, rev).toFixed(3);
        if (gc) gc.style.opacity = cutOpacity;
        if (ac) ac.style.opacity = cutOpacity;

        if (w) w.style.zIndex = isFocused ? '28' : '10';
        if (lk) {
          const baseScale = 0.84 + 0.16 * rev;
          const riseY = (1 - rev) * 18;
          const z = isFocused ? 1 + (maxZoom - 1) * focusAmt : baseScale;
          lk.style.opacity = rev.toFixed(3);
          lk.style.pointerEvents = rev > 0.25 ? 'auto' : 'none';
          lk.style.transform =
            rev < 0.999 && !isFocused
              ? `translateY(${riseY.toFixed(1)}px) scale(${z.toFixed(3)})`
              : isFocused
                ? `scale(${z.toFixed(3)})`
                : '';
        }
        if (lb) {
          const lShift = isFocused ? Math.round(iconBaseSize * (maxZoom - 1) * 0.45 * focusAmt) : (1 - textRev) * 10;
          lb.style.opacity = textRev.toFixed(3);
          lb.style.transform = isFocused || textRev < 0.999 ? `translate(-50%, ${lShift.toFixed(1)}px)` : '';
        }
        if (ct) {
          ct.style.opacity = textRev.toFixed(3);
        }
        if (cap) {
          const dir = OWL_STOPS[i].side === 'left' ? 1 : -1;
          const capShift = isFocused
            ? dir * Math.round((iconBaseSize * (maxZoom - 1) * 0.52 + 12) * focusAmt)
            : dir * (1 - textRev) * 14;
          const capScale = isFocused ? 1 + 0.14 * focusAmt : 1;
          cap.style.transform =
            isFocused || textRev < 0.999
              ? `translate(${capShift.toFixed(1)}px, -50%) scale(${capScale.toFixed(3)})`
              : '';
        }
        if (pill) {
          if (isFocused) {
            const pAmt = smoothstep(0.15, 0.78, focusAmt);
            pill.style.opacity = pAmt.toFixed(3);
            pill.style.transform = `translateY(${((1 - pAmt) * 8).toFixed(1)}px) scale(${(0.94 + 0.06 * pAmt).toFixed(3)})`;
            pill.style.pointerEvents = pAmt > 0.35 ? 'auto' : 'none';
          } else {
            pill.style.opacity = '0';
            pill.style.transform = 'translateY(8px) scale(0.94)';
            pill.style.pointerEvents = 'none';
          }
        }
      }

      // Smoothly sprout uncut botanical leaves as the active stitched thread passes each stem
      for (let i = 0; i < leafRefs.current.length; i++) {
        const lf = leafRefs.current[i];
        if (!lf) continue;
        const leafLen = Number(lf.dataset.t || '0') * totalLen;
        const lRev = smoothstep(leafLen - 90, leafLen + 50, pathLen);
        lf.style.opacity = lRev.toFixed(3);
      }

      // Smoothly hide owl during language spotlight so the zoomed logo owns the frame
      const owlOpacity = Math.max(0, 1 - smoothstep(0.06, 0.55, focusAmt));
      actor.style.opacity = owlOpacity.toFixed(3);
      actor.style.width = `${size}px`;
      actor.style.height = `${size}px`;
      // Fly above header/hero content when launching from or returning to the logo "O" slot
      actor.style.zIndex = overall < pStart || overall > pEnd ? '35' : '9';
      // Anchor at owl's talons/branch (~84% down the icon box) so its feet ride directly ON the continuous thread
      const onPath = overall >= pStart && overall <= pEnd;
      const anchorY = onPath ? size * 0.84 : size * 0.5;
      actor.style.transformOrigin = `50% ${onPath ? '84%' : '50%'}`;
      actor.style.transform = `translate3d(${(cx - size / 2).toFixed(1)}px, ${(cy - anchorY).toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;

      if (keepLooping) {
        rafId = window.requestAnimationFrame(update);
      } else {
        lastFrameTs = 0;
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      onOwlAwayChange(false);
      onHeroOwlHiddenChange(false);
    };
  }, [onHeroOwlHiddenChange, onOwlAwayChange]);

  return (
    <>
      {/* Lightweight frosted cream veil — zero backdrop-filter so scrolling never stalls on any browser/device */}
      <div
        ref={veilRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          visibility: 'hidden',
          pointerEvents: 'none',
          backgroundColor: 'rgba(255, 253, 246, 0.72)',
        }}
        className="pointer-events-none fixed inset-0 z-[15]"
      />

      <div
        ref={actorRef}
        aria-hidden="true"
        style={{ opacity: 0, width: 150, height: 150, zIndex: 9 }}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <BrandMark variant="icon" className="w-full h-full" />
      </div>

      <section
        ref={sectionRef}
        id="owl-journey"
        aria-label="Scroll-guided CodeNapkin journey across all 11 languages"
        className={`relative w-full max-w-[1480px] mx-auto px-5 sm:px-6 lg:px-6 pt-20 pb-12 sm:pb-[60px] ${
          isVisible ? '' : 'cn-paused'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-8 top-6 font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 1
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-8 top-[30%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 2
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-8 top-[64%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 3
        </span>

        <div className="relative mx-auto w-full max-w-[1400px] aspect-[1400/2595]">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          >
            <defs>
              {/* Cutouts stay opacity 0 until each logo reveals — zero gap in unrevealed dashed path! */}
              <mask id={ghostMaskId}>
                <rect x="-120" y="-120" width={VB_W + 240} height={VB_H + 240} fill="#FFFFFF" />
                {OWL_STOPS.map((stop, idx) => (
                  <ellipse
                    key={stop.id}
                    ref={(el) => {
                      ghostCutoutRefs.current[idx] = el;
                    }}
                    cx={stop.vbX}
                    cy={stop.vbY}
                    rx={52}
                    ry={54}
                    fill="#000000"
                    style={{ opacity: 0 }}
                  />
                ))}
              </mask>

              <mask id={maskId}>
                <path
                  ref={maskPathRef}
                  d={FLIGHT_PATH_D}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {OWL_STOPS.map((stop, idx) => (
                  <ellipse
                    key={stop.id}
                    ref={(el) => {
                      activeCutoutRefs.current[idx] = el;
                    }}
                    cx={stop.vbX}
                    cy={stop.vbY}
                    rx={52}
                    ry={54}
                    fill="#000000"
                    style={{ opacity: 0 }}
                  />
                ))}
              </mask>
            </defs>

            {/* Soft continuous ghost stitched thread showing the unbroken winding path ahead */}
            <path
              d={FLIGHT_PATH_D}
              fill="none"
              stroke="#7A4116"
              strokeOpacity="0.16"
              strokeWidth="1.8"
              strokeDasharray="5 10"
              strokeLinecap="round"
              mask={`url(#${ghostMaskId})`}
            />

            {/* Active warm stitched-napkin dashed thread matching the owl's napkin stitch */}
            <g mask={`url(#${maskId})`}>
              <path
                ref={pathRef}
                d={FLIGHT_PATH_D}
                fill="none"
                stroke="#7A4116"
                strokeWidth="2.3"
                strokeDasharray="6 9"
                strokeLinecap="round"
              />
            </g>

            {/* Uncut organic botanical leaves sprouting outside the 14px line mask, swaying gently from each stem */}
            <g>
              {placedLeaves.map((leaf, i) => (
                <g
                  key={i}
                  ref={(el) => {
                    leafRefs.current[i] = el;
                  }}
                  data-t={leaf.t}
                  style={{ opacity: 0 }}
                  transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rot.toFixed(1)}) scale(${(leaf.scale * 0.5).toFixed(3)} ${(leaf.side * leaf.scale * 0.5).toFixed(3)})`}
                >
                  <g
                    className="cn-leaf-breeze"
                    style={{
                      animationDuration: `${(3.6 + (i % 5) * 0.45).toFixed(2)}s`,
                      animationDelay: `${(-((i * 0.83) % 4.0)).toFixed(2)}s`,
                    }}
                  >
                    <LeafGlyph
                      variant={leaf.variant}
                      fill={leaf.fill}
                      opacity={leaf.opacity}
                    />
                  </g>
                </g>
              ))}
            </g>
          </svg>

          {OWL_STOPS.map((stop, idx) => {
            const isLeft = stop.side === 'left';

            return (
              <div
                key={stop.id}
                ref={(el) => {
                  stopWrapperRefs.current[idx] = el;
                }}
                style={{
                  left: `${stop.xPct}%`,
                  top: `${stop.yPct}%`,
                  zIndex: 10,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  {/* Borderless logo floating directly on the dotted paper — revealed one by one on scroll */}
                  <Link
                    ref={(el) => {
                      stopLinkRefs.current[idx] = el;
                    }}
                    href={`/beginner?lang=${stop.id}`}
                    aria-label={`Open ${stop.label} track`}
                    style={{ opacity: 0, transform: 'translateY(18px) scale(0.84)', pointerEvents: 'none' }}
                    className="group relative flex items-center justify-center w-[62px] h-[62px] sm:w-20 sm:h-20 lg:w-[116px] lg:h-[116px]"
                  >
                    <span className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                      <TechLogo
                        id={stop.logo}
                        className="w-full h-full"
                      />
                    </span>
                  </Link>

                  <span
                    ref={(el) => {
                      stopLabelRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2.5 font-display-serif text-sm sm:text-base lg:text-xl text-[#1D2B3A] leading-none whitespace-nowrap"
                  >
                    {stop.label}
                  </span>

                  {/* Caption + Option 2 spotlight "Open <Language> →" pill */}
                  <div
                    ref={(el) => {
                      stopCaptionRefs.current[idx] = el;
                    }}
                    className={`hidden sm:flex flex-col absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${
                      isLeft
                        ? 'left-full ml-8 lg:ml-10 items-start origin-left'
                        : 'right-full mr-8 lg:mr-10 items-end origin-right'
                    }`}
                  >
                    <span
                      ref={(el) => {
                        stopCaptionTextRefs.current[idx] = el;
                      }}
                      style={{ opacity: 0 }}
                      className="font-display-serif italic text-lg lg:text-2xl text-[#2E3A4A]"
                    >
                      {stop.caption}
                    </span>

                    <Link
                      ref={(el) => {
                        stopPillRefs.current[idx] = el;
                      }}
                      href={`/beginner?lang=${stop.id}`}
                      style={{
                        opacity: 0,
                        transform: 'translateY(8px) scale(0.94)',
                        pointerEvents: 'none',
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#2B3845] hover:bg-[#1D2B3A] text-[#FFFDF6] px-4 py-1.5 text-xs font-medium tracking-[0.03em] shadow-[0_8px_20px_rgba(29,43,58,0.22)] transition-colors"
                    >
                      <span>Open {stop.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
