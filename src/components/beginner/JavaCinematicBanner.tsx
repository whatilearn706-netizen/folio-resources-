'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  JAVA_LOGO_ACCENT_PATH,
  JAVA_LOGO_CUP_PATHS,
  JAVA_LOGO_STEAM_PATHS,
} from '@/components/TechLogos';

interface JavaCinematicBannerProps {
  targetSlotRef: React.RefObject<HTMLDivElement | null>;
  onSettling?: (settling: boolean) => void;
  onLogoArrived?: () => void;
  onComplete: () => void;
}

type TokenTint = 'kw' | 'type' | 'str' | 'plain' | 'punct';

interface CodeToken {
  text: string;
  tint: TokenTint;
}

interface CodeLineSpec {
  indentCols: number;
  tokens: CodeToken[];
}

// Authentic 5-line HelloWorld program matching the user's reference code snippet
const CODE_LINES: CodeLineSpec[] = [
  {
    indentCols: 0,
    tokens: [
      { text: 'class', tint: 'kw' },
      { text: ' ', tint: 'plain' },
      { text: 'HelloWorld', tint: 'plain' },
      { text: ' {', tint: 'punct' },
    ],
  },
  {
    indentCols: 2,
    tokens: [
      { text: 'public static void', tint: 'kw' },
      { text: ' ', tint: 'plain' },
      { text: 'main', tint: 'plain' },
      { text: '(', tint: 'punct' },
      { text: 'String', tint: 'type' },
      { text: '[] args) {', tint: 'plain' },
    ],
  },
  {
    indentCols: 4,
    tokens: [
      { text: 'System.out.println(', tint: 'plain' },
      { text: '"Hello World"', tint: 'str' },
      { text: ');', tint: 'punct' },
    ],
  },
  {
    indentCols: 2,
    tokens: [{ text: '}', tint: 'punct' }],
  },
  {
    indentCols: 0,
    tokens: [{ text: '}', tint: 'punct' }],
  },
];

const TOKEN_COLORS: Record<TokenTint, string> = {
  kw: '#4F9CF9',
  type: '#4ADE80',
  str: '#FACC15',
  plain: '#E5E7EB',
  punct: '#9CA3AF',
};

const FOCUS_WORD = 'Hello World';
// Index of 'o' inside "Hello World" (H e l l o [space] W o r l d -> index 7)
const WORLD_O_INDEX = 7;

const TOTAL_INTRO_MS = 14000;

interface EarthTextures {
  width: number;
  height: number;
  landData: Uint8ClampedArray;
  cloudData: Uint8ClampedArray;
}

interface MorphParticle {
  sx: number;
  sy: number;
  ctrlX: number;
  ctrlY: number;
  tx: number;
  ty: number;
  group: 'cup' | 'steam' | 'dust';
  size: number;
  delay: number;
  color: string;
}

interface TextDustParticle {
  glyphIndex: number;
  oxNorm: number;
  oyNorm: number;
  vx: number;
  vy: number;
  size: number;
  delay: number;
}

interface StarParticle {
  x: number;
  y: number;
  z: number; // depth 0.25..1.0
  size: number;
  phase: number;
  tint: 'white' | 'blue' | 'warm';
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInOutQuart(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// High-resolution 512x256 equirectangular Earth texture (continents, deserts, coasts, polar caps, clouds)
function buildHighResEarthTextures(): EarthTextures {
  const width = 512;
  const height = 256;

  const landCanvas = document.createElement('canvas');
  landCanvas.width = width;
  landCanvas.height = height;
  const lctx = landCanvas.getContext('2d');

  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = width;
  cloudCanvas.height = height;
  const cctx = cloudCanvas.getContext('2d');

  if (!lctx || !cctx) {
    return {
      width,
      height,
      landData: new Uint8ClampedArray(width * height * 4),
      cloudData: new Uint8ClampedArray(width * height * 4),
    };
  }

  lctx.fillStyle = '#000000';
  lctx.fillRect(0, 0, width, height);

  const scaleX = width / 240;
  const scaleY = height / 120;

  const drawLand = (pts: Array<[number, number]>, color: string) => {
    lctx.fillStyle = color;
    lctx.beginPath();
    pts.forEach(([x, y], idx) => {
      if (idx === 0) lctx.moveTo(x * scaleX, y * scaleY);
      else lctx.lineTo(x * scaleX, y * scaleY);
    });
    lctx.closePath();
    lctx.fill();
  };

  // Shallow turquoise coastal halo first via stroke
  const continents: Array<{ pts: Array<[number, number]>; fill: string }> = [
    // North America
    {
      pts: [
        [18, 22], [35, 16], [56, 17], [68, 23], [65, 31], [56, 37],
        [52, 46], [44, 53], [38, 47], [28, 38], [20, 31],
      ],
      fill: '#2E7D4E',
    },
    // Central America
    { pts: [[43, 51], [49, 53], [53, 58], [48, 60]], fill: '#3A8B57' },
    // South America
    {
      pts: [
        [51, 59], [65, 62], [75, 72], [71, 86], [62, 99], [56, 102],
        [52, 92], [50, 74], [47, 65],
      ],
      fill: '#2E7A48',
    },
    // Greenland
    { pts: [[70, 9], [89, 8], [93, 18], [80, 23], [71, 18]], fill: '#E2EBF5' },
    // Europe
    {
      pts: [
        [107, 22], [126, 19], [137, 25], [135, 36], [125, 39],
        [114, 39], [107, 33],
      ],
      fill: '#468E57',
    },
    // Africa
    {
      pts: [
        [108, 42], [127, 42], [142, 48], [148, 59], [141, 74],
        [133, 88], [123, 88], [116, 73], [108, 61], [103, 51],
      ],
      fill: '#7E864A',
    },
    // Eurasia + India + SE Asia
    {
      pts: [
        [134, 21], [168, 17], [204, 19], [219, 27], [208, 40],
        [195, 48], [179, 52], [166, 61], [157, 56], [145, 50],
        [137, 42],
      ],
      fill: '#44854E',
    },
    // Japan / Maritime Islands
    { pts: [[204, 41], [210, 44], [206, 51], [201, 47]], fill: '#3E8750' },
    { pts: [[176, 56], [186, 60], [190, 68], [178, 66]], fill: '#3C854F' },
    // Australia
    {
      pts: [[182, 74], [202, 73], [211, 82], [205, 92], [186, 91], [178, 83]],
      fill: '#A17444',
    },
  ];

  // Coastal shelf pass
  for (const c of continents) {
    lctx.save();
    lctx.strokeStyle = '#0D5275';
    lctx.lineWidth = 4;
    lctx.lineJoin = 'round';
    lctx.beginPath();
    c.pts.forEach(([x, y], idx) => {
      if (idx === 0) lctx.moveTo(x * scaleX, y * scaleY);
      else lctx.lineTo(x * scaleX, y * scaleY);
    });
    lctx.closePath();
    lctx.stroke();
    lctx.restore();
  }

  for (const c of continents) {
    drawLand(c.pts, c.fill);
  }

  // Biome terrain detail (Sahara sand, Amazon rainforest, Himalayas/Andes)
  const rng = createRng(1991);
  for (let i = 0; i < 210; i++) {
    const x = rng() * width;
    const y = 32 + rng() * (height - 64);
    const pix = lctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    if (pix[1] > 50) {
      lctx.fillStyle =
        i % 4 === 0
          ? '#A88953'
          : i % 3 === 0
            ? '#23663B'
            : '#558E4C';
      lctx.beginPath();
      lctx.ellipse(
        x,
        y,
        3 + rng() * 10,
        2 + rng() * 6,
        rng() * Math.PI,
        0,
        Math.PI * 2
      );
      lctx.fill();
    }
  }

  // Arctic & Antarctic ice caps
  lctx.fillStyle = '#E8F1FA';
  lctx.fillRect(0, 0, width, 16);
  lctx.fillRect(0, height - 18, width, 18);

  // Swirling multi-layer atmospheric cloud bands
  cctx.clearRect(0, 0, width, height);
  for (let i = 0; i < 120; i++) {
    const x = rng() * width;
    const y = 20 + rng() * (height - 40);
    const rx = 14 + rng() * 44;
    const ry = 3 + rng() * 10;
    const grad = cctx.createRadialGradient(x, y, 0, x, y, rx);
    grad.addColorStop(0, `rgba(255,255,255,${0.36 + rng() * 0.42})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    cctx.fillStyle = grad;
    cctx.beginPath();
    cctx.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.4, 0, Math.PI * 2);
    cctx.fill();
  }

  return {
    width,
    height,
    landData: lctx.getImageData(0, 0, width, height).data,
    cloudData: cctx.getImageData(0, 0, width, height).data,
  };
}

// High-density morph particles sampled directly from the official Java logo paths
function buildMorphParticles(): MorphParticle[] {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  const particles: MorphParticle[] = [];
  const rng = createRng(1995);

  const samplePaths = (
    paths: readonly string[],
    group: 'cup' | 'steam',
    stride: number,
    palette: string[]
  ) => {
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#ffffff';
    for (const d of paths) {
      ctx.fill(new Path2D(d));
    }
    const img = ctx.getImageData(0, 0, size, size).data;

    for (let y = 0; y < size; y += stride) {
      for (let x = 0; x < size; x += stride) {
        const alpha = img[(y * size + x) * 4 + 3];
        if (alpha > 105) {
          const tx = x + (rng() - 0.5) * stride * 0.65 - 64;
          const ty = y + (rng() - 0.5) * stride * 0.65 - 64;

          let sx: number;
          let sy: number;
          if (group === 'cup') {
            // Lower hemisphere & blue Rayleigh atmosphere swirl inward into the blue cup
            const angle = Math.PI * 0.05 + rng() * Math.PI * 0.9;
            const rad = 0.4 + rng() * 0.72;
            sx = Math.cos(angle) * rad * (rng() > 0.5 ? 1 : -1) * 0.92;
            sy = 0.04 + Math.sin(angle) * rad * 0.88;
          } else {
            // Illuminated upper solar corona swirls upward into the red steam ribbons
            const angle = -Math.PI * 0.9 + rng() * Math.PI * 0.8;
            const rad = 0.55 + rng() * 0.58;
            sx = Math.cos(angle) * rad;
            sy = Math.sin(angle) * rad;
          }

          const swirlSign = tx >= 0 ? 1 : -1;
          const ctrlX = (sx * 52 + tx) * 0.5 + swirlSign * (16 + rng() * 22);
          const ctrlY = (sy * 52 + ty) * 0.5 + (group === 'steam' ? -20 : 16);

          particles.push({
            sx,
            sy,
            ctrlX,
            ctrlY,
            tx,
            ty,
            group,
            size: group === 'steam' ? 0.85 + rng() * 0.95 : 0.95 + rng() * 1.05,
            delay: rng() * 0.24,
            color: palette[Math.floor(rng() * palette.length)],
          });
        }
      }
    }
  };

  samplePaths(JAVA_LOGO_CUP_PATHS, 'cup', 2, [
    '#5382A1',
    '#6FA4CB',
    '#3B6B91',
    '#93C5FD',
  ]);
  samplePaths(
    [...JAVA_LOGO_STEAM_PATHS, JAVA_LOGO_ACCENT_PATH],
    'steam',
    2,
    ['#E72A24', '#F04438', '#FF5A1F', '#FB7185']
  );

  // Subtle evaporating planetary cloud & stardust particles
  for (let i = 0; i < 72; i++) {
    const angle = rng() * Math.PI * 2;
    const rad = 0.35 + rng() * 0.78;
    particles.push({
      sx: Math.cos(angle) * rad,
      sy: Math.sin(angle) * rad,
      ctrlX: Math.cos(angle + 0.55) * 68,
      ctrlY: Math.sin(angle + 0.55) * 68,
      tx: Math.cos(angle) * (72 + rng() * 44),
      ty: Math.sin(angle) * (62 + rng() * 38),
      group: 'dust',
      size: 1.0 + rng() * 1.5,
      delay: rng() * 0.25,
      color: i % 3 === 0 ? '#7DD3FC' : '#E2E8F0',
    });
  }

  return particles;
}

function buildTextDust(): TextDustParticle[] {
  const rng = createRng(2026);
  const items: TextDustParticle[] = [];
  // All indices in "Hello World" except 5 (space) and 7 ('o' in World)
  const indices = [0, 1, 2, 3, 4, 6, 8, 9, 10];
  for (const glyphIndex of indices) {
    for (let i = 0; i < 16; i++) {
      items.push({
        glyphIndex,
        oxNorm: (rng() - 0.5) * 0.85,
        oyNorm: (rng() - 0.5) * 0.85,
        vx: (rng() - 0.5) * 36 + (glyphIndex < 7 ? -18 : 18),
        vy: -12 - rng() * 34,
        size: 1.0 + rng() * 1.8,
        delay: (Math.abs(glyphIndex - 7) <= 1 ? 0 : 0.1) + rng() * 0.26,
      });
    }
  }
  return items;
}

function buildStarfield(): StarParticle[] {
  const rng = createRng(404);
  const tints: Array<'white' | 'blue' | 'warm'> = ['white', 'blue', 'warm'];
  return Array.from({ length: 85 }, (_, i) => ({
    x: rng(),
    y: rng(),
    z: 0.25 + rng() * 0.75,
    size: 0.7 + rng() * 1.5,
    phase: rng() * Math.PI * 2,
    tint: tints[i % tints.length],
  }));
}

export function JavaCinematicBanner({
  targetSlotRef,
  onSettling,
  onLogoArrived,
  onComplete,
}: JavaCinematicBannerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  const onSettlingRef = useRef(onSettling);
  const onLogoArrivedRef = useRef(onLogoArrived);
  const onCompleteRef = useRef(onComplete);
  onSettlingRef.current = onSettling;
  onLogoArrivedRef.current = onLogoArrived;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onSettlingRef.current?.(true);
      onCompleteRef.current();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onSettlingRef.current?.(true);
      onCompleteRef.current();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSettlingRef.current?.(true);
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const earthTex = buildHighResEarthTextures();
    const morphParticles = buildMorphParticles();
    const textDust = buildTextDust();
    const starfield = buildStarfield();

    const cupPaths2D = JAVA_LOGO_CUP_PATHS.map((d) => new Path2D(d));
    const steamPaths2D = JAVA_LOGO_STEAM_PATHS.map((d) => new Path2D(d));
    const accentPath2D = new Path2D(JAVA_LOGO_ACCENT_PATH);

    const earthSphereCanvas = document.createElement('canvas');
    const esCtx = earthSphereCanvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const totalCodeChars = CODE_LINES.reduce(
      (sum, line) =>
        sum + line.tokens.reduce((ls, t) => ls + t.text.length, 0) + 1,
      0
    );

    const drawOfficialJavaLogo = (
      cx: number,
      cy: number,
      targetSize: number,
      alpha: number,
      revealLighting: number,
      sweepPhase: number
    ) => {
      if (alpha <= 0.005) return;
      const scale = targetSize / 128;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.translate(-64, -64);

      if (revealLighting > 0.01) {
        const blueFloor = ctx.createRadialGradient(59, 108, 2, 59, 108, 60);
        blueFloor.addColorStop(0, `rgba(96, 165, 250, ${0.24 * revealLighting})`);
        blueFloor.addColorStop(0.45, `rgba(56, 189, 248, ${0.08 * revealLighting})`);
        blueFloor.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = blueFloor;
        ctx.beginPath();
        ctx.arc(59, 108, 62, 0, Math.PI * 2);
        ctx.fill();

        const redRim = ctx.createRadialGradient(63, 42, 4, 63, 42, 54);
        redRim.addColorStop(0, `rgba(234, 45, 46, ${0.26 * revealLighting})`);
        redRim.addColorStop(0.55, `rgba(249, 115, 22, ${0.09 * revealLighting})`);
        redRim.addColorStop(1, 'rgba(234, 45, 46, 0)');
        ctx.fillStyle = redRim;
        ctx.beginPath();
        ctx.arc(63, 42, 54, 0, Math.PI * 2);
        ctx.fill();
      }

      // Authentic Steel-Blue Cup & Upper Two Blue Saucer Ribbons
      const cupGrad = ctx.createLinearGradient(32, 64, 94, 108);
      cupGrad.addColorStop(0, '#6FA4CB');
      cupGrad.addColorStop(0.55, '#5382A1');
      cupGrad.addColorStop(1, '#36658A');
      ctx.fillStyle = cupGrad;
      for (const p of cupPaths2D) {
        ctx.fill(p);
      }

      // Specular sweep reflection across ceramic cup
      if (revealLighting > 0.05 && sweepPhase > 0 && sweepPhase < 1) {
        ctx.save();
        ctx.clip(cupPaths2D[0]);
        const sx = lerp(-24, 152, sweepPhase);
        const sheen = ctx.createLinearGradient(sx - 30, 50, sx + 30, 110);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, `rgba(255,255,255,${0.32 * revealLighting})`);
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 50, 128, 70);
        ctx.restore();
      }

      // Authentic Java Red Steam Ribbons + Bottom Red Flourish
      const steamGrad = ctx.createLinearGradient(50, 12, 78, 66);
      steamGrad.addColorStop(0, '#F04438');
      steamGrad.addColorStop(0.5, '#E72A24');
      steamGrad.addColorStop(1, '#C81E1E');
      ctx.fillStyle = steamGrad;
      for (const p of steamPaths2D) {
        ctx.fill(p);
      }

      const accentGrad = ctx.createLinearGradient(27, 108, 95, 115);
      accentGrad.addColorStop(0, '#E72A24');
      accentGrad.addColorStop(0.5, '#F04438');
      accentGrad.addColorStop(1, '#C81E1E');
      ctx.fillStyle = accentGrad;
      ctx.fill(accentPath2D);

      ctx.restore();
    };

    const drawEarthSphere = (
      cx: number,
      cy: number,
      radius: number,
      spinRad: number,
      alpha: number,
      atmosphereShift: number,
      fillProgress: number
    ) => {
      if (alpha <= 0.005 || radius < 2) return;

      // High-detail pixel shading cap at 260px diameter for crisp 60fps rendering
      const rPx = Math.min(130, Math.max(12, Math.round(radius * 1.4)));
      const box = rPx * 2;
      if (earthSphereCanvas.width !== box || earthSphereCanvas.height !== box) {
        earthSphereCanvas.width = box;
        earthSphereCanvas.height = box;
      }

      if (esCtx) {
        const img = esCtx.createImageData(box, box);
        const data = img.data;

        const lx = -0.58;
        const ly = -0.44;
        const lz = 0.685;

        const tw = earthTex.width;
        const th = earthTex.height;
        const land = earthTex.landData;
        const cloud = earthTex.cloudData;

        for (let py = 0; py < box; py++) {
          const ny = (py - rPx + 0.5) / rPx;
          const ny2 = ny * ny;
          for (let px = 0; px < box; px++) {
            const nx = (px - rPx + 0.5) / rPx;
            const r2 = nx * nx + ny2;
            if (r2 > 1) continue;

            const nz = Math.sqrt(Math.max(0, 1 - r2));
            const ndotl = nx * lx + ny * ly + nz * lz;
            const light = clamp(ndotl * 1.18 + 0.14, 0.05, 1.0);
            const twilight = smoothstep(-0.24, 0.35, ndotl);

            const lon = Math.atan2(nx, nz) + spinRad;
            const u = ((lon / (Math.PI * 2)) % 1 + 1) % 1;
            const v = clamp(Math.asin(clamp(ny, -1, 1)) / Math.PI + 0.5, 0, 0.999);

            const tx = Math.floor(u * tw) % tw;
            const ty = Math.floor(v * th) % th;
            const tidx = (ty * tw + tx) * 4;

            const lr = land[tidx];
            const lg = land[tidx + 1];
            const lb = land[tidx + 2];
            const isLand = lr + lg + lb > 30;

            let r: number;
            let g: number;
            let b: number;

            if (isLand) {
              r = lr * light;
              g = lg * light;
              b = lb * light;
            } else {
              const hx = lx;
              const hy = ly;
              const hz = lz + 1;
              const hLen = Math.hypot(hx, hy, hz) || 1;
              const ndoth = clamp(
                (nx * hx + ny * hy + nz * hz) / hLen,
                0,
                1
              );
              const spec = Math.pow(ndoth, 30) * 105 * twilight;
              r = 14 * light + spec * 0.85;
              g = 70 * light + spec * 0.92;
              b = 162 * light + spec;
            }

            // Parallax cloud veil
            const cu = (((lon + spinRad * 0.22) / (Math.PI * 2)) % 1 + 1) % 1;
            const ctxX = Math.floor(cu * tw) % tw;
            const cAlpha = (cloud[(ty * tw + ctxX) * 4 + 3] / 255) * 0.72;
            if (cAlpha > 0.02) {
              const cShade = 248 * clamp(light + 0.14, 0.12, 1);
              r = lerp(r, cShade, cAlpha);
              g = lerp(g, cShade, cAlpha);
              b = lerp(b, cShade, cAlpha);
            }

            // Rayleigh blue atmospheric scattering + subtle sunset terminator glow
            const fresnel = Math.pow(1 - nz, 2.6);
            const termBand = Math.exp(-Math.pow(ndotl * 4.5, 2)) * 0.35;
            const atmR = lerp(56, 242, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmG = lerp(189, 98, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmB = lerp(248, 56, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmStrength = fresnel * (0.45 + 0.55 * twilight);

            r = lerp(r, atmR, clamp(atmStrength, 0, 0.9)) + termBand * 65;
            g = lerp(g, atmG, clamp(atmStrength, 0, 0.9)) + termBand * 25;
            b = lerp(b, atmB, clamp(atmStrength, 0, 0.9));

            const edgeAA = smoothstep(1, 0.94, Math.sqrt(r2));
            const idx = (py * box + px) * 4;
            data[idx] = clamp(Math.round(r), 0, 255);
            data[idx + 1] = clamp(Math.round(g), 0, 255);
            data[idx + 2] = clamp(Math.round(b), 0, 255);
            data[idx + 3] = Math.round(255 * edgeAA * fillProgress);
          }
        }
        esCtx.putImageData(img, 0, 0);
      }

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);

      const outerHalo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.78,
        cx,
        cy,
        radius * 1.5
      );
      outerHalo.addColorStop(0, `rgba(56, 189, 248, ${0.44 * fillProgress})`);
      outerHalo.addColorStop(0.55, `rgba(37, 99, 235, ${0.18 * fillProgress})`);
      outerHalo.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      const upperArc = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.55,
        radius * 0.1,
        cx,
        cy - radius * 0.2,
        radius * 1.32
      );
      upperArc.addColorStop(
        0,
        atmosphereShift > 0.15
          ? `rgba(251, 113, 68, ${0.42 * atmosphereShift})`
          : `rgba(186, 230, 253, ${0.3 * fillProgress})`
      );
      upperArc.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = upperArc;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      ctx.drawImage(
        earthSphereCanvas,
        cx - radius,
        cy - radius,
        radius * 2,
        radius * 2
      );

      ctx.restore();
    };

    let rafId = 0;
    let settlingTriggered = false;
    let arrivedTriggered = false;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const tSec = elapsed / 1000;

      if (elapsed >= TOTAL_INTRO_MS) {
        onSettlingRef.current?.(true);
        onLogoArrivedRef.current?.();
        onCompleteRef.current();
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
      if (document.hidden) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // ------------------------------------------------------------------
      // TIMELINE (14.0s Full-Viewport Commercial Sequence -> Left Settle)
      // ------------------------------------------------------------------
      // 0.00 - 2.60s : Full 5-line HelloWorld Java code typing
      // 2.60 - 4.40s : Spotlight on "Hello World" + camera zoom onto center
      // 4.40 - 5.60s : Letter 'o' in "World" morphs cleanly into Earth
      // 5.60 - 7.40s : Earth rotates (2s planet showcase)
      // 7.40 - 9.60s : Continuous Earth -> Official Java Coffee Cup morph
      // 9.60 - 10.60s: Remaining letters H e l l o  W  r l d dissolve
      // 10.60 - 12.60s: Centerpiece Java Logo reveal + specular sheen hold
      // 12.60 - 14.00s: Backdrop fades & logo glides seamlessly to left slot
      // ------------------------------------------------------------------

      const zoomP = easeInOutCubic(clamp((tSec - 2.6) / 1.8, 0, 1));
      const earthMorphP = easeInOutCubic(clamp((tSec - 4.4) / 1.2, 0, 1));
      const transformP = easeInOutCubic(clamp((tSec - 7.4) / 2.2, 0, 1));
      const textDissolveP = smoothstep(9.6, 10.6, tSec);
      const revealCenterP = easeInOutCubic(clamp((tSec - 10.6) / 0.9, 0, 1));
      const settleMoveP = easeInOutQuart(clamp((tSec - 12.6) / 1.35, 0, 1));
      const backdropAlpha = 1 - smoothstep(12.6, 13.7, tSec);

      if (tSec >= 12.6 && !settlingTriggered) {
        settlingTriggered = true;
        onSettlingRef.current?.(true);
      }
      if (tSec >= 13.78 && !arrivedTriggered) {
        arrivedTriggered = true;
        onLogoArrivedRef.current?.();
      }

      // 1. Attractive Cosmic Obsidian Studio Backdrop
      if (backdropAlpha > 0.005) {
        ctx.save();
        ctx.globalAlpha = backdropAlpha;

        ctx.fillStyle = '#04050A';
        ctx.fillRect(0, 0, width, height);

        // Soft sapphire/indigo & warm crimson cosmic nebula depth
        const nebulaBlue = ctx.createRadialGradient(
          width * 0.5,
          height * 0.48,
          width * 0.04,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.65
        );
        nebulaBlue.addColorStop(0, 'rgba(30, 58, 138, 0.24)');
        nebulaBlue.addColorStop(0.45, 'rgba(15, 23, 42, 0.14)');
        nebulaBlue.addColorStop(1, 'rgba(4, 5, 10, 0)');
        ctx.fillStyle = nebulaBlue;
        ctx.fillRect(0, 0, width, height);

        // Warm ember glow intensifying as Java flame & red steam emerge
        const warmIntensity = smoothstep(7.4, 11.4, tSec);
        if (warmIntensity > 0.01) {
          const nebulaWarm = ctx.createRadialGradient(
            width * 0.5,
            height * 0.46,
            10,
            width * 0.5,
            height * 0.48,
            Math.min(width, height) * 0.48
          );
          nebulaWarm.addColorStop(0, `rgba(234, 88, 12, ${0.18 * warmIntensity})`);
          nebulaWarm.addColorStop(0.55, `rgba(220, 38, 38, ${0.06 * warmIntensity})`);
          nebulaWarm.addColorStop(1, 'rgba(4, 5, 10, 0)');
          ctx.fillStyle = nebulaWarm;
          ctx.fillRect(0, 0, width, height);
        }

        // Subtle starfield with gentle forward parallax fly-in during Scene 2 zoom
        for (const s of starfield) {
          const flyBoost = zoomP * s.z * 0.14;
          const dx = s.x - 0.5;
          const dy = s.y - 0.5;
          const sx = (0.5 + dx * (1 + flyBoost)) * width;
          const sy = (0.5 + dy * (1 + flyBoost)) * height;
          if (sx < 0 || sx > width || sy < 0 || sy > height) continue;

          const twinkle = 0.45 + 0.55 * Math.sin(tSec * 2.2 + s.phase);
          ctx.globalAlpha = backdropAlpha * s.z * 0.45 * twinkle;
          ctx.fillStyle =
            s.tint === 'blue'
              ? '#93C5FD'
              : s.tint === 'warm'
                ? '#FDE68A'
                : '#F8FAFC';
          ctx.beginPath();
          ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Compute full 5-line code geometry centered on the whole viewport
      const codeFontSize = clamp(width * 0.022, 10.5, 22);
      const codeLineHeight = codeFontSize * 1.62;
      const blockHeight = CODE_LINES.length * codeLineHeight;

      ctx.font = `500 ${codeFontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      const charW = ctx.measureText('M').width;

      // Measure full width of line 3 to center the whole 5-line block
      const line3Full = `    System.out.println("Hello World");`;
      const blockWidth = ctx.measureText(line3Full).width;
      const codeBlockLeft = (width - blockWidth) * 0.5;
      const codeBlockTop = (height - blockHeight) * 0.5 + codeFontSize;

      // Exact start position of `"Hello World"` inside line 3 (line index 2)
      const line3Y = codeBlockTop + 2 * codeLineHeight;
      const beforeHelloWidth = ctx.measureText('    System.out.println("').width;
      const helloCodeX = codeBlockLeft + beforeHelloWidth;
      const helloCodeWidth = ctx.measureText(FOCUS_WORD).width;
      const helloCodeCenterX = helloCodeX + helloCodeWidth * 0.5;

      // Large Keynote display size for Scene 2..5
      const displaySize = clamp(width * 0.082, 34, 92);
      const currentFocusSize = lerp(codeFontSize, displaySize, zoomP);

      // Measure `"Hello World"` glyphs cleanly
      const sansFont = `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
      const monoFont = `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.font = `600 ${currentFocusSize}px ${sansFont}`;
      const focusChars = FOCUS_WORD.split('');
      const charWidths = focusChars.map((ch) => ctx.measureText(ch).width);
      const focusTotalW = charWidths.reduce((a, b) => a + b, 0);

      const focusCenterX = lerp(helloCodeCenterX, width * 0.5, zoomP);
      const focusBaselineY = lerp(line3Y, height * 0.54, zoomP);
      const focusOriginX = focusCenterX - focusTotalW * 0.5;

      const glyphRects: Array<{ ch: string; x: number; w: number; cx: number }> = [];
      // Smoothly expand spacing slightly around 'o' as Earth blooms so W and r frame it cleanly
      const oExtraPad = earthMorphP * (1 - textDissolveP) * currentFocusSize * 0.09;
      let gx = focusOriginX - oExtraPad;
      for (let i = 0; i < focusChars.length; i++) {
        const w = charWidths[i];
        if (i === WORLD_O_INDEX) {
          gx += oExtraPad;
        }
        glyphRects.push({ ch: focusChars[i], x: gx, w, cx: gx + w * 0.5 });
        gx += w;
        if (i === WORLD_O_INDEX) {
          gx += oExtraPad;
        }
      }

      const oGlyph = glyphRects[WORLD_O_INDEX];
      const oCenterX = oGlyph.cx;
      const oCenterY = focusBaselineY - currentFocusSize * 0.27;
      const oExactRadius = Math.max(oGlyph.w * 0.48, currentFocusSize * 0.28);

      // ------------------------------------------------------------------
      // SCENE 1 & SCENE 2: CODE BLOCK + ZOOM INTO "Hello World"
      // ------------------------------------------------------------------
      if (tSec < 4.4) {
        const typeProgress = clamp(tSec / 2.55, 0, 1);
        const typedCharsBudget = Math.floor(
          smoothstep(0, 1, typeProgress) * totalCodeChars
        );
        const outerFade = 1 - smoothstep(2.65, 3.55, tSec);
        const camScaleOuter = 1 + zoomP * 0.55;

        ctx.save();
        ctx.font = `500 ${codeFontSize}px ${monoFont}`;
        ctx.textBaseline = 'alphabetic';

        // Scale/recede surrounding syntax gently outward around helloCodeCenterX
        if (outerFade > 0.01) {
          ctx.save();
          ctx.translate(helloCodeCenterX, line3Y);
          ctx.scale(camScaleOuter, camScaleOuter);
          ctx.translate(-helloCodeCenterX, -line3Y);
          ctx.globalAlpha = outerFade;

          // Subtle vertical indent guide bars just like Image 2
          const visibleLinesRatio = smoothstep(0.15, 0.85, typeProgress);
          if (visibleLinesRatio > 0.1) {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(codeBlockLeft + 1, codeBlockTop + codeLineHeight * 0.25);
            ctx.lineTo(
              codeBlockLeft + 1,
              codeBlockTop + codeLineHeight * 3.15 * visibleLinesRatio
            );
            ctx.moveTo(codeBlockLeft + charW * 2 + 1, codeBlockTop + codeLineHeight * 1.25);
            ctx.lineTo(
              codeBlockLeft + charW * 2 + 1,
              codeBlockTop + codeLineHeight * (1.25 + 1.0 * visibleLinesRatio)
            );
            ctx.stroke();
          }

          let remaining = typedCharsBudget;
          let cursorPos: { x: number; y: number } | null = null;

          for (let li = 0; li < CODE_LINES.length; li++) {
            const line = CODE_LINES[li];
            const y = codeBlockTop + li * codeLineHeight;
            let x = codeBlockLeft + line.indentCols * charW;

            if (remaining <= 0) break;

            for (let ti = 0; ti < line.tokens.length; ti++) {
              const tok = line.tokens[ti];
              if (remaining <= 0) break;

              const take = Math.min(remaining, tok.text.length);
              const slice = tok.text.slice(0, take);
              remaining -= take;

              // Skip drawing "Hello World" in outer pass once Scene 2 spotlight zoom begins
              if (li === 2 && tok.tint === 'str' && zoomP > 0.02) {
                // Draw opening & closing quotes around zoomed text cleanly
                ctx.fillStyle = TOKEN_COLORS.str;
                ctx.fillText('"', x, y);
                x += ctx.measureText(slice).width;
                continue;
              }

              ctx.fillStyle = TOKEN_COLORS[tok.tint];
              ctx.fillText(slice, x, y);
              x += ctx.measureText(slice).width;
              cursorPos = { x, y };
            }

            // Line break costs 1 char
            if (remaining > 0) {
              remaining -= 1;
            }
          }

          // Blinking IDE cursor while typing / paused before zoom
          if (cursorPos && zoomP < 0.08) {
            const blink = Math.sin(now * 0.009) > -0.2 ? 1 : 0.1;
            ctx.globalAlpha = outerFade * blink;
            ctx.fillStyle = '#60A5FA';
            ctx.fillRect(
              cursorPos.x + 2,
              cursorPos.y - codeFontSize * 0.82,
              1.8,
              codeFontSize * 0.98
            );
          }

          ctx.restore();
        }

        // Spotlight + Smooth Monospace->Display Focus Text ("Hello World") during Scene 2 Zoom
        if (zoomP > 0.01) {
          // Subtle spotlight radiance behind zoomed "Hello World"
          const spotGrad = ctx.createRadialGradient(
            focusCenterX,
            focusBaselineY - currentFocusSize * 0.28,
            10,
            focusCenterX,
            focusBaselineY - currentFocusSize * 0.28,
            focusTotalW * 0.85
          );
          spotGrad.addColorStop(0, `rgba(255, 255, 255, ${0.1 * zoomP})`);
          spotGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = spotGrad;
          ctx.fillRect(0, 0, width, height);

          // Blend text color smoothly from code warm-gold (#FACC15) -> crisp white (#F8FAFC)
          const rCol = Math.round(lerp(250, 248, zoomP));
          const gCol = Math.round(lerp(204, 250, zoomP));
          const bCol = Math.round(lerp(21, 252, zoomP));
          const blendColor = `rgb(${rCol},${gCol},${bCol})`;

          const monoA = 1 - smoothstep(0.15, 0.65, zoomP);
          if (monoA > 0.01) {
            ctx.save();
            ctx.globalAlpha = monoA;
            ctx.font = `600 ${currentFocusSize}px ${monoFont}`;
            ctx.fillStyle = blendColor;
            ctx.fillText(FOCUS_WORD, focusOriginX, focusBaselineY);
            ctx.restore();
          }

          const sansA = smoothstep(0.15, 0.65, zoomP);
          if (sansA > 0.01) {
            ctx.save();
            ctx.globalAlpha = sansA;
            ctx.font = `600 ${currentFocusSize}px ${sansFont}`;
            ctx.fillStyle = blendColor;
            for (const g of glyphRects) {
              ctx.fillText(g.ch, g.x, focusBaselineY);
            }
            ctx.restore();
          }
        }

        ctx.restore();
      }

      // ------------------------------------------------------------------
      // SCENE 3, 4, 5, 6, 7: EARTH -> JAVA -> FULL REVEAL -> SETTLE LEFT
      // ------------------------------------------------------------------
      if (tSec >= 4.4) {
        // Draw surrounding glyphs H e l l o [ ] W [o-transformed] r l d
        if (textDissolveP < 0.99) {
          ctx.save();
          ctx.font = `600 ${currentFocusSize}px ${sansFont}`;
          ctx.textBaseline = 'alphabetic';

          for (let i = 0; i < glyphRects.length; i++) {
            if (i === WORLD_O_INDEX) continue;
            const g = glyphRects[i];
            const distFromO = Math.abs(i - WORLD_O_INDEX);
            const stagger = clamp(distFromO * 0.035, 0, 0.25);
            const localD = clamp((textDissolveP - stagger) / 0.72, 0, 1);
            const gAlpha = 1 - easeOutCubic(localD);

            if (gAlpha > 0.01) {
              ctx.globalAlpha = gAlpha;
              ctx.fillStyle = '#F8FAFC';
              ctx.fillText(g.ch, g.x, focusBaselineY);
            }
          }

          if (textDissolveP > 0.01) {
            for (const p of textDust) {
              const g = glyphRects[p.glyphIndex];
              if (!g) continue;
              const lp = clamp((textDissolveP - p.delay) / 0.65, 0, 1);
              if (lp <= 0 || lp >= 1) continue;
              const px = g.cx + p.oxNorm * g.w * 0.5 + p.vx * lp;
              const py =
                focusBaselineY -
                currentFocusSize * 0.28 +
                p.oyNorm * currentFocusSize * 0.5 +
                p.vy * lp;
              ctx.globalAlpha = Math.sin(lp * Math.PI) * 0.8;
              ctx.fillStyle = '#E2E8F0';
              ctx.beginPath();
              ctx.arc(px, py, p.size * (1 - lp * 0.45), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }

        // Brief crossfade of crisp typographic 'o' -> Earth
        if (tSec < 4.95) {
          const oFade = 1 - smoothstep(4.4, 4.92, tSec);
          ctx.save();
          ctx.globalAlpha = oFade;
          ctx.font = `600 ${currentFocusSize}px ${sansFont}`;
          ctx.textBaseline = 'alphabetic';
          ctx.fillStyle = '#F8FAFC';
          ctx.fillText('o', oGlyph.x, focusBaselineY);
          ctx.restore();
        }

        // High-res 3D Earth centered precisely at 'o'
        const earthRadius = oExactRadius * lerp(0.98, 1.32, earthMorphP);
        const spinAngle = (tSec - 4.4) * 0.65;

        if (tSec < 8.85) {
          const earthOpacity =
            earthMorphP * (1 - smoothstep(7.45, 8.65, tSec));
          const atmWarmShift = smoothstep(7.2, 8.2, tSec);
          drawEarthSphere(
            oCenterX,
            oCenterY,
            earthRadius,
            spinAngle,
            earthOpacity,
            atmWarmShift,
            smoothstep(4.45, 5.25, tSec)
          );
        }

        // Scene 4: 900+ Particles swirling continuously Earth -> Official Java Cup
        if (tSec >= 7.35 && tSec <= 9.85) {
          const streamAlpha = 1 - smoothstep(9.15, 9.8, tSec);
          const javaSlotSize = oExactRadius * 2.55;
          const targetScale = javaSlotSize / 128;

          ctx.save();
          for (const p of morphParticles) {
            const mp = easeInOutCubic(
              clamp((transformP - p.delay) / 0.76, 0, 1)
            );
            const sx = oCenterX + p.sx * earthRadius;
            const sy = oCenterY + p.sy * earthRadius;
            const tx = oCenterX + p.tx * targetScale;
            const ty = oCenterY + p.ty * targetScale;
            const cx = oCenterX + lerp(p.sx * earthRadius, p.ctrlX * targetScale, 0.55);
            const cy = oCenterY + lerp(p.sy * earthRadius, p.ctrlY * targetScale, 0.55);

            const inv = 1 - mp;
            const px = inv * inv * sx + 2 * inv * mp * cx + mp * mp * tx;
            const py = inv * inv * sy + 2 * inv * mp * cy + mp * mp * ty;

            const dustFade = p.group === 'dust' ? 1 - mp : 1;
            const visibility =
              smoothstep(0.02, 0.25, transformP) * dustFade * streamAlpha;
            if (visibility <= 0.01) continue;

            ctx.globalAlpha = visibility * 0.88;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, p.size * lerp(1.0, 0.85, mp), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Scene 4 Finale -> Scene 6 Grand Centerpiece -> Scene 7 Glide Left to Actual Page Slot
        if (tSec >= 8.55) {
          const logoFormAlpha = smoothstep(8.55, 9.45, tSec);

          // Target slot measurement from the real settled Image 1 left-side Java logo box
          const rect = targetSlotRef.current?.getBoundingClientRect();
          const finalTargetX = rect
            ? rect.left + rect.width * 0.5
            : width * 0.25;
          const finalTargetY = rect
            ? rect.top + rect.height * 0.5
            : height * 0.35;
          const finalTargetSize = rect ? rect.width : 170;

          // Coordinates & size across Scene 4->6->7:
          // Scene 4->5: locked in 'o' slot (oCenterX, oCenterY, oExactRadius * 2.55)
          // Scene 6: smoothly centered & enlarged to hero keynote scale in middle of screen
          // Scene 7: glides smoothly left straight into the actual Banner left slot!
          const grandCenterX = width * 0.5;
          const grandCenterY = height * 0.5;
          const slotSize = oExactRadius * 2.55;
          const grandSize = clamp(Math.min(width, height) * 0.34, 150, 240);

          const midX = lerp(oCenterX, grandCenterX, revealCenterP);
          const midY = lerp(oCenterY, grandCenterY, revealCenterP);
          const midSize = lerp(slotSize, grandSize, revealCenterP);

          const drawX = lerp(midX, finalTargetX, settleMoveP);
          const drawY = lerp(midY, finalTargetY, settleMoveP);
          const drawSize = lerp(midSize, finalTargetSize, settleMoveP);

          const lightingIntensity = revealCenterP * (1 - settleMoveP);
          const sweepPhase = clamp((tSec - 10.9) / 1.4, 0, 1);

          // Smooth crossfade only in the final 0.25s so handoff to stationary live-flame DOM cup is seamless
          const handoffFade = 1 - smoothstep(13.72, 14.0, tSec);

          drawOfficialJavaLogo(
            drawX,
            drawY,
            drawSize,
            logoFormAlpha * handoffFade,
            lightingIntensity,
            sweepPhase
          );
        }
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mounted, targetSlotRef]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Java Foundation cinematic introduction"
      className="fixed inset-0 z-50 pointer-events-auto"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      <button
        type="button"
        onClick={() => {
          onSettlingRef.current?.(true);
          onLogoArrivedRef.current?.();
          onCompleteRef.current();
        }}
        className="fixed bottom-5 right-5 z-50 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.12] hover:border-white/30 px-4 py-1.5 text-xs font-medium text-[#A9B0BC] hover:text-white backdrop-blur-md transition-all cursor-pointer"
      >
        Skip intro
      </button>
    </div>,
    document.body
  );
}
