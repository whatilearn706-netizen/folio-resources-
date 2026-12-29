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

const VB_W = 1000;
const VB_H = 2140;

const OWL_STOPS: OwlStop[] = [
  { id: 'java', label: 'Java', logo: 'java', caption: 'Print your first line.', side: 'left', vbX: 160, vbY: 200, xPct: 16, yPct: (200 / VB_H) * 100, threshold: 0.089 },
  { id: 'python', label: 'Python', logo: 'python', caption: 'Draw a spiral.', side: 'right', vbX: 840, vbY: 385, xPct: 84, yPct: (385 / VB_H) * 100, threshold: 0.191 },
  { id: 'html', label: 'HTML', logo: 'html', caption: 'Build a page.', side: 'left', vbX: 160, vbY: 570, xPct: 16, yPct: (570 / VB_H) * 100, threshold: 0.279 },
  { id: 'css', label: 'CSS', logo: 'css', caption: 'Add some color.', side: 'right', vbX: 840, vbY: 755, xPct: 84, yPct: (755 / VB_H) * 100, threshold: 0.370 },
  { id: 'javascript', label: 'JavaScript', logo: 'javascript', caption: 'Make it come alive.', side: 'left', vbX: 160, vbY: 940, xPct: 16, yPct: (940 / VB_H) * 100, threshold: 0.460 },
  { id: 'sql', label: 'SQL', logo: 'sql', caption: 'Find the top score.', side: 'right', vbX: 840, vbY: 1125, xPct: 84, yPct: (1125 / VB_H) * 100, threshold: 0.550 },
  { id: 'mysql', label: 'MySQL', logo: 'mysql', caption: 'Save a score.', side: 'left', vbX: 160, vbY: 1310, xPct: 16, yPct: (1310 / VB_H) * 100, threshold: 0.640 },
  { id: 'excel', label: 'Excel', logo: 'excel', caption: 'Spot the pattern.', side: 'right', vbX: 840, vbY: 1495, xPct: 84, yPct: (1495 / VB_H) * 100, threshold: 0.730 },
  { id: 'react', label: 'React', logo: 'react', caption: 'Build reusable UI.', side: 'left', vbX: 160, vbY: 1680, xPct: 16, yPct: (1680 / VB_H) * 100, threshold: 0.820 },
  { id: 'cpp', label: 'C++', logo: 'cpp', caption: 'Solve it faster.', side: 'right', vbX: 840, vbY: 1865, xPct: 84, yPct: (1865 / VB_H) * 100, threshold: 0.910 },
  { id: 'c', label: 'C', logo: 'c', caption: 'Touch the memory.', side: 'left', vbX: 160, vbY: 2050, xPct: 16, yPct: (2050 / VB_H) * 100, threshold: 1.0 },
];

// Continuous alternating hand-drawn S-curve linking all 11 stops (1000 × 2140 viewBox)
const FLIGHT_PATH_D = [
  'M 860 36',
  'C 640 36, 360 118, 160 200',
  'C 62 240, 120 302, 500 326',
  'C 760 342, 860 356, 840 385',
  'C 818 426, 260 478, 160 570',
  'C 84 640, 520 680, 840 755',
  'C 924 776, 520 842, 160 940',
  'C 80 962, 520 1050, 840 1125',
  'C 920 1144, 520 1212, 160 1310',
  'C 84 1332, 520 1420, 840 1495',
  'C 920 1514, 520 1582, 160 1680',
  'C 84 1702, 520 1790, 840 1865',
  'C 920 1884, 520 1952, 160 2050',
].join(' ');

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
  const uid = useId().replace(/:/g, '');
  const maskId = `cn-scroll-dash-mask-${uid}`;
  const ghostMaskId = `cn-scroll-ghost-mask-${uid}`;

  const [pathProgress, setPathProgress] = useState(0);
  const [placedLeaves, setPlacedLeaves] = useState<PlacedLeaf[]>([]);
  const isHeroOwlSlideRef = useRef(isHeroOwlSlide);
  isHeroOwlSlideRef.current = isHeroOwlSlide;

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

    const getPathViewportPoint = (len: number) => {
      const pEl = pathRef.current;
      const svgEl = svgRef.current;
      if (!pEl || !svgEl) return { x: 400, y: 400 };
      const pt = pEl.getPointAtLength(len);
      const sr = svgEl.getBoundingClientRect();
      return {
        x: sr.left + (pt.x / VB_W) * sr.width,
        y: sr.top + (pt.y / VB_H) * sr.height,
      };
    };

    const update = () => {
      rafId = null;
      const sec = sectionRef.current;
      const pEl = pathRef.current;
      const mEl = maskPathRef.current;
      const actor = actorRef.current;
      if (!sec || !pEl || !mEl || !actor) return;

      if (totalLen === 0) {
        totalLen = pEl.getTotalLength();
        mEl.style.strokeDasharray = `${totalLen}`;

        // Compute exact arc-length position of every stop vertex along FLIGHT_PATH_D
        const sampleCount = 800;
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
            (stop) => Math.hypot(pt.x - stop.vbX, pt.y - stop.vbY) < 118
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
        setPathProgress(1);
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

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const overall = Math.max(0, Math.min(1, scrollY / maxScroll));

      // Lock owl in logo "O" once journey completes (scrolling back up won't replay)
      if (overall >= 0.992) {
        completedRef.current = true;
      }

      if (completedRef.current) {
        mEl.style.strokeDashoffset = '0';
        actor.style.opacity = '0';
        setPathProgress(1);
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

      const pStart = 0.1;
      const pEnd = 0.91;
      const curveT = Math.max(0, Math.min(1, (overall - pStart) / (pEnd - pStart)));
      const atTopOfHero = scrollY < 10;
      const restingInHero = atTopOfHero && isHeroOwlSlideRef.current;

      mEl.style.strokeDashoffset = `${totalLen * (1 - curveT)}`;
      setPathProgress((prev) => (Math.abs(prev - curveT) < 0.005 ? prev : curveT));

      const shouldLogoBeO = !(atTopOfHero && !isHeroOwlSlideRef.current);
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
        return;
      }

      actor.style.opacity = '1';

      const pathStartPt = getPathViewportPoint(0);
      const pathEndPt = getPathViewportPoint(totalLen);
      const isMobile = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      const pathOwlSize = isMobile ? 60 : isTablet ? 94 : 106;
      const iconHalf = isMobile ? 24 : isTablet ? 28 : 32;
      const jumpHeight = isMobile ? 56 : isTablet ? 72 : 82;
      const airGap = isMobile ? 12 : isTablet ? 16 : 22;
      const jumpHalfLen = 250; // viewBox arc-length radius for smooth takeoff -> apex -> landing

      const smoothstep = (e0: number, e1: number, x: number) => {
        const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      };

      const applyLogoClearance = (
        x: number,
        y: number,
        arcLen: number
      ): number => {
        const sr = svgRef.current?.getBoundingClientRect();
        if (!sr) return y;
        const owlHalfW = pathOwlSize * 1.08 * 0.46;
        const owlFeetBelow = pathOwlSize * 1.08 * 0.15;
        const safeDxIn = iconHalf + owlHalfW + 6;
        const safeDxOut = safeDxIn + (isMobile ? 54 : 96);
        let outY = y;
        for (let i = 0; i < OWL_STOPS.length; i++) {
          const stop = OWL_STOPS[i];
          const sl = stopArcLens[i];
          if (sl === undefined) continue;
          const arcD = Math.abs(arcLen - sl);
          if (arcD >= (isMobile ? 480 : 420)) continue;
          const wa = 1 - smoothstep(isMobile ? 320 : 260, isMobile ? 480 : 420, arcD);
          const ix = sr.left + (stop.vbX / VB_W) * sr.width;
          const iy = sr.top + (stop.vbY / VB_H) * sr.height;
          const dx = Math.abs(x - ix);
          if (dx >= safeDxOut) continue;
          const wx = 1 - smoothstep(safeDxIn, safeDxOut, dx);
          const targetY = iy - iconHalf - airGap - owlFeetBelow;
          if (outY > targetY) {
            outY = outY + (targetY - outY) * (wx * wa);
          }
        }
        return outY;
      };

      let cx = pathStartPt.x;
      let cy = pathStartPt.y;
      let size = pathOwlSize;
      let tilt = 0;
      let jumpScale = 1;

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

        const ctrl = {
          x: Math.max(startBox.x, pathStartPt.x) + 72,
          y: (startBox.y + pathStartPt.y) * 0.52,
        };

        const pt = quadBezier({ x: startBox.x, y: startBox.y }, ctrl, pathStartPt, t);
        cx = pt.x;
        cy = pt.y;
        size = startBox.size + (pathOwlSize - startBox.size) * t;
        tilt = Math.sin(t * Math.PI) * 14;
      } else if (overall <= pEnd) {
        const len = curveT * totalLen;
        const pt = getPathViewportPoint(len);
        const ptPrev = getPathViewportPoint(Math.max(0, len - 4));
        const ptNext = getPathViewportPoint(Math.min(totalLen, len + 4));

        // Playful cosine jump around every stop's exact arc-length
        let hop = 0;
        let hopTilt = 0;
        for (const sl of stopArcLens) {
          const delta = len - sl;
          if (Math.abs(delta) < jumpHalfLen) {
            const u = delta / jumpHalfLen; // -1 (takeoff) -> 0 (logo apex) -> +1 (landing)
            const h = Math.pow(Math.cos((u * Math.PI) / 2), 1.35);
            if (h > hop) {
              hop = h;
              hopTilt = -u * 9 * Math.min(1, h * 1.4);
            }
          }
        }

        cx = pt.x;
        cy = applyLogoClearance(pt.x, pt.y - hop * jumpHeight, len);
        size = pathOwlSize;
        jumpScale = 1 + hop * 0.07;
        const baseTilt = Math.max(-10, Math.min(10, (ptNext.x - ptPrev.x) * 1.0));
        tilt = baseTilt * (1 - hop * 0.65) + hopTilt;
      } else {
        const rawT = Math.max(0, Math.min(1, (overall - pEnd) / (0.992 - pEnd)));
        const t = easeInOutCubic(rawT);
        const logoBox = getLogoOwlBox();
        const launchPt = {
          x: pathEndPt.x,
          y: applyLogoClearance(pathEndPt.x, pathEndPt.y - jumpHeight, totalLen),
        };
        const ctrl = {
          x: launchPt.x * 0.35 + logoBox.cx * 0.65,
          y: launchPt.y * 0.25 + logoBox.cy * 0.75 + 80,
        };
        const pt = quadBezier(launchPt, ctrl, { x: logoBox.cx, y: logoBox.cy }, t);
        cx = pt.x;
        cy = pt.y;
        size = pathOwlSize + (logoBox.size - pathOwlSize) * t;
        tilt = Math.sin(t * Math.PI) * -14;
      }

      actor.style.width = `${size}px`;
      actor.style.height = `${size}px`;
      // Anchor at owl's talons/branch (~84% down the icon box) so its feet ride directly ON the branch path
      const anchorY = overall <= pEnd && overall >= pStart ? size * 0.84 : size * 0.5;
      actor.style.transformOrigin = `50% ${overall <= pEnd && overall >= pStart ? '84%' : '50%'}`;
      actor.style.transform = `translate3d(${cx - size / 2}px, ${cy - anchorY}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${jumpScale.toFixed(3)})`;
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
      <div
        ref={actorRef}
        aria-hidden="true"
        style={{ opacity: 0, width: 106, height: 106 }}
        className="pointer-events-none fixed top-0 left-0 z-40 will-change-transform drop-shadow-[0_18px_28px_rgba(29,43,58,0.2)]"
      >
        <BrandMark variant="icon" className="w-full h-full" />
      </div>

      <section
        ref={sectionRef}
        id="owl-journey"
        aria-label="Scroll-guided CodeNapkin journey across all 11 languages"
        className="relative w-full max-w-[1180px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-52 sm:pb-64"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-20 font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 1
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-[34%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 2
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-[68%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 3
        </span>

        <div className="relative mx-auto w-full max-w-[960px] aspect-[1000/2140]">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          >
            <defs>
              {/* Static cutout mask so the faint ghost path also stops cleanly before every logo & label */}
              <mask id={ghostMaskId}>
                <rect x="-120" y="-120" width={VB_W + 240} height={VB_H + 240} fill="#FFFFFF" />
                {OWL_STOPS.map((stop) => (
                  <ellipse
                    key={stop.id}
                    cx={stop.vbX}
                    cy={stop.vbY + 12}
                    rx={68}
                    ry={78}
                    fill="#000000"
                  />
                ))}
              </mask>

              {/* Reveal mask + logo cutouts so neither stitched thread nor leaves touch any logo or label */}
              <mask id={maskId}>
                <path
                  ref={maskPathRef}
                  d={FLIGHT_PATH_D}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {OWL_STOPS.map((stop) => (
                  <ellipse
                    key={stop.id}
                    cx={stop.vbX}
                    cy={stop.vbY + 12}
                    rx={68}
                    ry={78}
                    fill="#000000"
                  />
                ))}
              </mask>
            </defs>

            {/* Soft ghost stitched thread showing the winding path ahead */}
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

              {/* Organically placed botanical leaves sprouting along open stretches of the stitched thread */}
              {placedLeaves.map((leaf, i) => (
                <g
                  key={i}
                  transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.rot.toFixed(1)}) scale(${leaf.scale} ${leaf.side * leaf.scale})`}
                >
                  <LeafGlyph
                    variant={leaf.variant}
                    fill={leaf.fill}
                    opacity={leaf.opacity}
                  />
                </g>
              ))}
            </g>
          </svg>

          {OWL_STOPS.map((stop) => {
            const reached = pathProgress >= stop.threshold - 0.03;
            const isLeft = stop.side === 'left';

            return (
              <div
                key={stop.id}
                style={{
                  left: `${stop.xPct}%`,
                  top: `${stop.yPct}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <div className="relative">
                  {/* Icon center sits mathematically on the exact curve vertex */}
                  <Link
                    href={`/beginner?lang=${stop.id}`}
                    aria-label={`Open ${stop.label} track`}
                    className={`group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      reached ? 'opacity-100 scale-100' : 'opacity-45 scale-[0.94]'
                    }`}
                  >
                    {/* Soft invisible paper mask so dashes tuck cleanly behind the icon (no visible box/border) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,253,246,0.96) 45%, rgba(255,253,246,0) 75%)',
                      }}
                    />
                    <span className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                      <TechLogo
                        id={stop.logo}
                        className="w-full h-full drop-shadow-[0_6px_14px_rgba(29,43,58,0.14)]"
                      />
                    </span>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 font-display-serif text-sm sm:text-base text-[#1D2B3A] leading-none whitespace-nowrap">
                      {stop.label}
                    </span>
                  </Link>

                  {/* Caption floated outside and slightly lower than the path lane so the jumping owl keeps it readable */}
                  <span
                    className={`hidden sm:inline-block absolute top-[68%] -translate-y-1/2 whitespace-nowrap font-display-serif italic text-lg lg:text-2xl text-[#2E3A4A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isLeft ? 'left-full ml-8 lg:ml-10' : 'right-full mr-8 lg:mr-10'
                    } ${
                      reached
                        ? 'opacity-100'
                        : 'opacity-30'
                    }`}
                  >
                    {stop.caption}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
