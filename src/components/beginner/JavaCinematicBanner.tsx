'use client';

import React, { useEffect, useRef } from 'react';
import {
  JAVA_LOGO_ACCENT_PATH,
  JAVA_LOGO_CUP_PATHS,
  JAVA_LOGO_STEAM_PATHS,
} from '@/components/TechLogos';

interface JavaCinematicBannerProps {
  bannerRef: React.RefObject<HTMLElement | null>;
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

// Curated Pantone palette from pantone-colours.com:
// Pantone 409 (#99897C), 408 (#A8998C), 7506 (#FEF0D8), 7527 (#EDE6DD), 411 (#66594C)
const TOKEN_COLORS: Record<TokenTint, string> = {
  kw: '#99897C',
  type: '#A8998C',
  str: '#FEF0D8',
  plain: '#EDE6DD',
  punct: '#66594C',
};

const FOCUS_UPPER = 'HELLO WORLD';
const FOCUS_TYPED = 'Hello World';
const WORLD_O_INDEX = 7;

const TOTAL_INTRO_MS = 13600;

interface EarthTextures {
  width: number;
  height: number;
  landData: Uint8ClampedArray;
  cloudData: Uint8ClampedArray;
}

interface FlipVortexParticle {
  angle0: number;
  radNorm: number;
  tx: number;
  ty: number;
  group: 'cup' | 'steam';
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

interface CrimsonSpark {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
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

  const continents: Array<{ pts: Array<[number, number]>; fill: string }> = [
    {
      pts: [
        [18, 22], [35, 16], [56, 17], [68, 23], [65, 31], [56, 37],
        [52, 46], [44, 53], [38, 47], [28, 38], [20, 31],
      ],
      fill: '#2E7D4E',
    },
    { pts: [[43, 51], [49, 53], [53, 58], [48, 60]], fill: '#3A8B57' },
    {
      pts: [
        [51, 59], [65, 62], [75, 72], [71, 86], [62, 99], [56, 102],
        [52, 92], [50, 74], [47, 65],
      ],
      fill: '#2E7A48',
    },
    { pts: [[70, 9], [89, 8], [93, 18], [80, 23], [71, 18]], fill: '#E2EBF5' },
    {
      pts: [
        [107, 22], [126, 19], [137, 25], [135, 36], [125, 39],
        [114, 39], [107, 33],
      ],
      fill: '#468E57',
    },
    {
      pts: [
        [108, 42], [127, 42], [142, 48], [148, 59], [141, 74],
        [133, 88], [123, 88], [116, 73], [108, 61], [103, 51],
      ],
      fill: '#7E864A',
    },
    {
      pts: [
        [134, 21], [168, 17], [204, 19], [219, 27], [208, 40],
        [195, 48], [179, 52], [166, 61], [157, 56], [145, 50],
        [137, 42],
      ],
      fill: '#44854E',
    },
    { pts: [[204, 41], [210, 44], [206, 51], [201, 47]], fill: '#3E8750' },
    { pts: [[176, 56], [186, 60], [190, 68], [178, 66]], fill: '#3C854F' },
    {
      pts: [[182, 74], [202, 73], [211, 82], [205, 92], [186, 91], [178, 83]],
      fill: '#A17444',
    },
  ];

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

    lctx.fillStyle = c.fill;
    lctx.beginPath();
    c.pts.forEach(([x, y], idx) => {
      if (idx === 0) lctx.moveTo(x * scaleX, y * scaleY);
      else lctx.lineTo(x * scaleX, y * scaleY);
    });
    lctx.closePath();
    lctx.fill();
  }

  const rng = createRng(1991);
  for (let i = 0; i < 210; i++) {
    const x = rng() * width;
    const y = 32 + rng() * (height - 64);
    const pix = lctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    if (pix[1] > 50) {
      lctx.fillStyle =
        i % 4 === 0 ? '#A88953' : i % 3 === 0 ? '#23663B' : '#558E4C';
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

  lctx.fillStyle = '#E8F1FA';
  lctx.fillRect(0, 0, width, 16);
  lctx.fillRect(0, height - 18, width, 18);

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

// High-density vortex particles that wrap around the 3D flip from Earth -> Official Java Cup
function buildFlipParticles(): FlipVortexParticle[] {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return [];

  const particles: FlipVortexParticle[] = [];
  const rng = createRng(1995);

  const sample = (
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
        if (alpha > 110) {
          const tx = x + (rng() - 0.5) * stride * 0.6 - 64;
          const ty = y + (rng() - 0.5) * stride * 0.6 - 64;
          particles.push({
            angle0: rng() * Math.PI * 2,
            radNorm: 0.72 + rng() * 0.62,
            tx,
            ty,
            group,
            size: group === 'steam' ? 0.8 + rng() * 0.9 : 0.9 + rng() * 1.0,
            delay: rng() * 0.25,
            color: palette[Math.floor(rng() * palette.length)],
          });
        }
      }
    }
  };

  sample(JAVA_LOGO_CUP_PATHS, 'cup', 3, ['#5382A1', '#6FA4CB', '#3B6B91']);
  sample(
    [...JAVA_LOGO_STEAM_PATHS, JAVA_LOGO_ACCENT_PATH],
    'steam',
    3,
    // Pantone 187 (#AF1E2D), Pantone 180 (#C13828), Pantone 7524 (#BC6C4F), Pantone 7506 (#FEF0D8)
    ['#AF1E2D', '#C13828', '#BC6C4F', '#FEF0D8']
  );

  return particles;
}

function buildTextDust(): TextDustParticle[] {
  const rng = createRng(2026);
  const items: TextDustParticle[] = [];
  const indices = [0, 1, 2, 3, 4, 6, 8, 9, 10];
  for (const glyphIndex of indices) {
    for (let i = 0; i < 16; i++) {
      items.push({
        glyphIndex,
        oxNorm: (rng() - 0.5) * 0.85,
        oyNorm: (rng() - 0.5) * 0.85,
        vx: (rng() - 0.5) * 34 + (glyphIndex < 7 ? -16 : 16),
        vy: -12 - rng() * 32,
        size: 0.9 + rng() * 1.6,
        delay: (Math.abs(glyphIndex - 7) <= 1 ? 0 : 0.09) + rng() * 0.24,
      });
    }
  }
  return items;
}

// Warm crimson & ember ambient sparks matching the red Java banner theme (zero blue background particles)
function buildCrimsonSparks(): CrimsonSpark[] {
  const rng = createRng(404);
  return Array.from({ length: 48 }, () => ({
    x: rng(),
    y: rng(),
    z: 0.3 + rng() * 0.7,
    size: 0.7 + rng() * 1.3,
    phase: rng() * Math.PI * 2,
  }));
}

export function JavaCinematicBanner({
  bannerRef,
  targetSlotRef,
  onSettling,
  onLogoArrived,
  onComplete,
}: JavaCinematicBannerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const monoProbeRef = useRef<HTMLSpanElement | null>(null);
  const spaceProbeRef = useRef<HTMLSpanElement | null>(null);

  const onSettlingRef = useRef(onSettling);
  const onLogoArrivedRef = useRef(onLogoArrived);
  const onCompleteRef = useRef(onComplete);
  onSettlingRef.current = onSettling;
  onLogoArrivedRef.current = onLogoArrived;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const banner = bannerRef.current;
    const canvas = canvasRef.current;
    if (!banner || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onSettlingRef.current?.(true);
      onLogoArrivedRef.current?.();
      onCompleteRef.current();
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onSettlingRef.current?.(true);
      onLogoArrivedRef.current?.();
      onCompleteRef.current();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSettlingRef.current?.(true);
        onLogoArrivedRef.current?.();
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const earthTex = buildHighResEarthTextures();
    const flipParticles = buildFlipParticles();
    const textDust = buildTextDust();
    const crimsonSparks = buildCrimsonSparks();

    const cupPaths2D = JAVA_LOGO_CUP_PATHS.map((d) => new Path2D(d));
    const steamPaths2D = JAVA_LOGO_STEAM_PATHS.map((d) => new Path2D(d));
    const accentPath2D = new Path2D(JAVA_LOGO_ACCENT_PATH);

    const earthSphereCanvas = document.createElement('canvas');
    const esCtx = earthSphereCanvas.getContext('2d');

    let width = banner.clientWidth || 900;
    let height = banner.clientHeight || 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Resolve actual hashed Next.js font family names loaded via CSS vars
    const resolveFonts = () => {
      const monoFamily = monoProbeRef.current
        ? window.getComputedStyle(monoProbeRef.current).fontFamily
        : '"IBM Plex Mono", ui-monospace, monospace';
      const spaceFamily = spaceProbeRef.current
        ? window.getComputedStyle(spaceProbeRef.current).fontFamily
        : '"Space Grotesk", "Plus Jakarta Sans", sans-serif';
      return { monoFamily, spaceFamily };
    };
    let { monoFamily, spaceFamily } = resolveFonts();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ({ monoFamily, spaceFamily } = resolveFonts());
      });
    }

    const handleResize = () => {
      width = banner.clientWidth || 900;
      height = banner.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(banner);

    const totalCodeChars = CODE_LINES.reduce(
      (sum, line) =>
        sum + line.tokens.reduce((ls, t) => ls + t.text.length, 0) + 1,
      0
    );

    // Draws the official Java coffee cup logo with 3D perspective flip + crimson studio lighting
    const drawOfficialJavaLogo = (
      cx: number,
      cy: number,
      targetSize: number,
      alpha: number,
      scaleXFlip: number, // -1..1 horizontal 3D coin flip projection
      crimsonGlow: number, // 0..1 red-only studio atmosphere around cup
      sweepPhase: number
    ) => {
      if (alpha <= 0.005 || Math.abs(scaleXFlip) < 0.02) return;
      const scale = targetSize / 128;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.translate(cx, cy);
      ctx.scale(scale * Math.abs(scaleXFlip), scale);
      ctx.translate(-64, -64);

      // Pantone 187/188/7524 red-only studio lighting behind & beneath the cup
      if (crimsonGlow > 0.01) {
        const lowerRedReflect = ctx.createRadialGradient(59, 108, 2, 59, 108, 58);
        lowerRedReflect.addColorStop(0, `rgba(188, 108, 79, ${0.22 * crimsonGlow})`);
        lowerRedReflect.addColorStop(0.5, `rgba(175, 30, 45, ${0.1 * crimsonGlow})`);
        lowerRedReflect.addColorStop(1, 'rgba(124, 33, 40, 0)');
        ctx.fillStyle = lowerRedReflect;
        ctx.beginPath();
        ctx.arc(59, 108, 60, 0, Math.PI * 2);
        ctx.fill();

        const upperRedRim = ctx.createRadialGradient(63, 42, 4, 63, 42, 56);
        upperRedRim.addColorStop(0, `rgba(175, 30, 45, ${0.34 * crimsonGlow})`);
        upperRedRim.addColorStop(0.55, `rgba(188, 108, 79, ${0.14 * crimsonGlow})`);
        upperRedRim.addColorStop(1, 'rgba(124, 33, 40, 0)');
        ctx.fillStyle = upperRedRim;
        ctx.beginPath();
        ctx.arc(63, 42, 58, 0, Math.PI * 2);
        ctx.fill();
      }

      // Authentic Java Steel-Blue Cup & Saucer
      const cupGrad = ctx.createLinearGradient(32, 64, 94, 108);
      cupGrad.addColorStop(0, '#6FA4CB');
      cupGrad.addColorStop(0.55, '#5382A1');
      cupGrad.addColorStop(1, '#36658A');
      ctx.fillStyle = cupGrad;
      for (const p of cupPaths2D) {
        ctx.fill(p);
      }

      // Ceramic specular highlight sweep across cup body
      if (crimsonGlow > 0.05 && sweepPhase > 0 && sweepPhase < 1) {
        ctx.save();
        ctx.clip(cupPaths2D[0]);
        const sx = lerp(-24, 152, sweepPhase);
        const sheen = ctx.createLinearGradient(sx - 30, 50, sx + 30, 110);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, `rgba(255,255,255,${0.32 * crimsonGlow})`);
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 50, 128, 70);
        ctx.restore();
      }

      // Authentic Java Steam + Accent in Pantone 7524 Terracotta -> Pantone 180 -> Pantone 187 Ruby
      const steamGrad = ctx.createLinearGradient(50, 12, 78, 66);
      steamGrad.addColorStop(0, '#BC6C4F');
      steamGrad.addColorStop(0.5, '#C13828');
      steamGrad.addColorStop(1, '#AF1E2D');
      ctx.fillStyle = steamGrad;
      for (const p of steamPaths2D) {
        ctx.fill(p);
      }

      const accentGrad = ctx.createLinearGradient(27, 108, 95, 115);
      accentGrad.addColorStop(0, '#AF1E2D');
      accentGrad.addColorStop(0.5, '#C13828');
      accentGrad.addColorStop(1, '#BC6C4F');
      ctx.fillStyle = accentGrad;
      ctx.fill(accentPath2D);

      ctx.restore();
    };

    // High-resolution shaded 3D Earth sphere with warm red/crimson halo transition during the flip
    const drawEarthSphere = (
      cx: number,
      cy: number,
      radius: number,
      spinRad: number,
      alpha: number,
      scaleXFlip: number,
      warmRimShift: number,
      fillProgress: number
    ) => {
      if (alpha <= 0.005 || radius < 2 || Math.abs(scaleXFlip) < 0.02) return;

      const rPx = Math.min(120, Math.max(12, Math.round(radius * 1.4)));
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

            const cu = (((lon + spinRad * 0.22) / (Math.PI * 2)) % 1 + 1) % 1;
            const ctxX = Math.floor(cu * tw) % tw;
            const cAlpha = (cloud[(ty * tw + ctxX) * 4 + 3] / 255) * 0.72;
            if (cAlpha > 0.02) {
              const cShade = 248 * clamp(light + 0.14, 0.12, 1);
              r = lerp(r, cShade, cAlpha);
              g = lerp(g, cShade, cAlpha);
              b = lerp(b, cShade, cAlpha);
            }

            // Rayleigh blue atmosphere warming into Pantone 187 Ruby rim (#AF1E2D) as flip initiates
            const fresnel = Math.pow(1 - nz, 2.5);
            const termBand = Math.exp(-Math.pow(ndotl * 4.5, 2)) * 0.35;
            const atmR = lerp(56, 175, warmRimShift);
            const atmG = lerp(189, 30, warmRimShift);
            const atmB = lerp(248, 45, warmRimShift);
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

      // Pantone 187/188 energy halo when Earth begins flipping into Java
      const haloR = lerp(56, 175, warmRimShift);
      const haloG = lerp(189, 30, warmRimShift);
      const haloB = lerp(248, 45, warmRimShift);
      const outerHalo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.72,
        cx,
        cy,
        radius * 1.48
      );
      outerHalo.addColorStop(
        0,
        `rgba(${Math.round(haloR)}, ${Math.round(haloG)}, ${Math.round(haloB)}, ${0.42 * fillProgress})`
      );
      outerHalo.addColorStop(1, 'rgba(234, 58, 28, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Apply 3D Y-axis perspective foreshortening around (cx, cy)
      ctx.translate(cx, cy);
      ctx.scale(Math.abs(scaleXFlip), 1);
      ctx.drawImage(
        earthSphereCanvas,
        -radius,
        -radius,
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
      // BANNER-SCOPED TIMELINE (13.6s -> Settles Left inside Image 2)
      // ------------------------------------------------------------------
      // 0.00 - 2.40s : 5-line HelloWorld Java code typing (pure red backdrop)
      // 2.40 - 4.10s : Focus & smooth camera zoom onto "Hello World"
      // 4.10 - 5.30s : Letter 'o' transforms into sunlit 3D Earth
      // 5.30 - 7.10s : Earth rotates majestically (~1.8s)
      // 7.10 - 9.00s : 3D FLIP Transformation (0 -> 180deg flip + vortex):
      //                  Earth flips into Official Red/Blue Java Coffee Cup
      // 9.00 - 10.00s: Remaining letters H e l l o W r l d dissolve
      // 10.00 - 11.70s: Centered Java reveal inside banner with crimson light
      // 11.70 - 13.60s: 3D banking flip-glide left straight into Image 2 slot
      // ------------------------------------------------------------------

      const zoomP = easeInOutCubic(clamp((tSec - 2.4) / 1.7, 0, 1));
      const earthMorphP = easeInOutCubic(clamp((tSec - 4.1) / 1.2, 0, 1));
      const flipP = easeInOutCubic(clamp((tSec - 7.1) / 1.9, 0, 1));
      const textDissolveP = smoothstep(9.0, 10.0, tSec);
      const revealCenterP = easeInOutCubic(clamp((tSec - 10.0) / 0.85, 0, 1));
      const settleMoveP = easeInOutQuart(clamp((tSec - 11.7) / 1.65, 0, 1));
      const backdropAlpha = 1 - smoothstep(11.9, 13.3, tSec);

      if (tSec >= 11.8 && !settlingTriggered) {
        settlingTriggered = true;
        onSettlingRef.current?.(true);
      }
      if (tSec >= 13.38 && !arrivedTriggered) {
        arrivedTriggered = true;
        onLogoArrivedRef.current?.();
      }

      // 1. PANTONE ROASTED RUBY & TERRACOTTA AURA (187 #AF1E2D + 188 #7C2128 + 7524 #BC6C4F)
      if (backdropAlpha > 0.005) {
        ctx.save();
        ctx.globalAlpha = backdropAlpha;

        // Smooth Pantone ruby-terracotta glow centered cleanly inside banner
        const maxR = Math.min(width * 0.48, height * 0.92);
        const crimsonCore = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          10,
          width * 0.5,
          height * 0.5,
          maxR
        );
        crimsonCore.addColorStop(0, 'rgba(175, 30, 45, 0.25)');
        crimsonCore.addColorStop(0.42, 'rgba(188, 108, 79, 0.13)');
        crimsonCore.addColorStop(0.75, 'rgba(124, 33, 40, 0.05)');
        crimsonCore.addColorStop(1, 'rgba(68, 30, 28, 0)');
        ctx.fillStyle = crimsonCore;
        ctx.fillRect(0, 0, width, height);

        // Subtle warm Pantone 7524 Terracotta & 7506 Cream sparks (zero blue)
        for (const s of crimsonSparks) {
          const flyBoost = zoomP * s.z * 0.12;
          const sx = (0.5 + (s.x - 0.5) * (1 + flyBoost)) * width;
          const sy = (0.5 + (s.y - 0.5) * (1 + flyBoost)) * height;
          if (sx < 0 || sx > width || sy < 0 || sy > height) continue;
          const twinkle = 0.4 + 0.6 * Math.sin(tSec * 2.4 + s.phase);
          ctx.globalAlpha = backdropAlpha * s.z * 0.42 * twinkle;
          ctx.fillStyle = twinkle > 0.72 ? '#FEF0D8' : '#BC6C4F';
          ctx.beginPath();
          ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Compute 5-line HelloWorld layout scaled comfortably inside the banner region
      const codeFontSize = clamp(Math.min(width * 0.023, height * 0.062), 10, 17.5);
      const codeLineHeight = codeFontSize * 1.72;
      const blockHeight = CODE_LINES.length * codeLineHeight;
      const codeLetterSpacing = codeFontSize * 0.035;

      ctx.font = `300 ${codeFontSize}px ${monoFamily}`;
      const measureTrackedMono = (str: string) => {
        if (!str) return 0;
        let sum = 0;
        for (let i = 0; i < str.length; i++) {
          sum += ctx.measureText(str[i]).width;
          if (i < str.length - 1) sum += codeLetterSpacing;
        }
        return sum;
      };
      const drawTrackedMono = (
        str: string,
        startX: number,
        y: number,
        italic = false
      ) => {
        ctx.font = `${italic ? 'italic ' : ''}300 ${codeFontSize}px ${monoFamily}`;
        let cx = startX;
        for (let i = 0; i < str.length; i++) {
          const ch = str[i];
          ctx.fillText(ch, cx, y);
          cx += ctx.measureText(ch).width + codeLetterSpacing;
        }
        return cx;
      };
      const charW = ctx.measureText('M').width + codeLetterSpacing;

      const line3Full = `    System.out.println("Hello World");`;
      const blockWidth = measureTrackedMono(line3Full);
      const codeBlockLeft = (width - blockWidth) * 0.5;
      const codeBlockTop = (height - blockHeight) * 0.5 + codeFontSize;

      const line3Y = codeBlockTop + 2 * codeLineHeight;
      const beforeHelloWidth = measureTrackedMono('    System.out.println("');
      const helloCodeX = codeBlockLeft + beforeHelloWidth;
      const helloCodeWidth = measureTrackedMono(FOCUS_TYPED);
      const helloCodeCenterX = helloCodeX + helloCodeWidth * 0.5;

      // Option 5 Minimalist Tracked Architectural Caps: H E L L O   W O R L D
      const displaySize = clamp(Math.min(width * 0.056, height * 0.165), 22, 50);
      const currentFocusSize = lerp(codeFontSize, displaySize, zoomP);
      const focusTracking = lerp(codeLetterSpacing, displaySize * 0.34, zoomP);

      ctx.font = `300 ${currentFocusSize}px ${spaceFamily}`;
      const focusChars = FOCUS_UPPER.split('');
      const charWidths = focusChars.map((ch) => ctx.measureText(ch).width);
      const rawSpacingW = focusTracking * (focusChars.length - 1);
      const focusTotalW = charWidths.reduce((a, b) => a + b, 0) + rawSpacingW;

      const focusCenterX = lerp(helloCodeCenterX, width * 0.5, zoomP);
      const focusBaselineY = lerp(line3Y, height * 0.55, zoomP);
      const focusOriginX = focusCenterX - focusTotalW * 0.5;

      const glyphRects: Array<{ ch: string; x: number; w: number; cx: number }> = [];
      const oExtraPad = earthMorphP * (1 - textDissolveP) * currentFocusSize * 0.18;
      let gx = focusOriginX - oExtraPad;
      for (let i = 0; i < focusChars.length; i++) {
        const w = charWidths[i];
        if (i === WORLD_O_INDEX) gx += oExtraPad;
        glyphRects.push({ ch: focusChars[i], x: gx, w, cx: gx + w * 0.5 });
        gx += w + focusTracking;
        if (i === WORLD_O_INDEX) gx += oExtraPad;
      }

      const oGlyph = glyphRects[WORLD_O_INDEX];
      const oCenterX = oGlyph.cx;
      const oCenterY = focusBaselineY - currentFocusSize * 0.35;
      const oExactRadius = Math.max(oGlyph.w * 0.5, currentFocusSize * 0.38);

      // Helper to render Option 5's tilted cosmic elliptical orbit & gleaming satellite dot
      const drawOrbitalRing = (alpha: number) => {
        if (alpha <= 0.01) return;
        const rx = Math.max(focusTotalW * 0.54, currentFocusSize * 4.2);
        const ry = currentFocusSize * 1.18;
        const tiltRad = -0.26; // ~-15 deg sleek architectural tilt matching Option 5
        const cy = focusBaselineY - currentFocusSize * 0.36;

        ctx.save();
        ctx.translate(focusCenterX, cy);
        ctx.rotate(tiltRad);

        // Pantone 7524 Terracotta -> 187 Ruby orbital track
        const trackGrad = ctx.createLinearGradient(-rx, ry, rx, -ry);
        trackGrad.addColorStop(0, `rgba(237, 230, 221, ${0.06 * alpha})`);
        trackGrad.addColorStop(0.55, `rgba(188, 108, 79, ${0.34 * alpha})`);
        trackGrad.addColorStop(1, `rgba(175, 30, 45, ${0.42 * alpha})`);
        ctx.strokeStyle = trackGrad;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Moving gleaming star point (Pantone 7506 Cream core with Pantone 7524 halo)
        const starTheta = -0.45 + (tSec - 2.4) * 0.72;
        const starX = Math.cos(starTheta) * rx;
        const starY = Math.sin(starTheta) * ry;

        const starHalo = ctx.createRadialGradient(starX, starY, 0.5, starX, starY, 14);
        starHalo.addColorStop(0, `rgba(254, 240, 216, ${0.95 * alpha})`);
        starHalo.addColorStop(0.35, `rgba(188, 108, 79, ${0.46 * alpha})`);
        starHalo.addColorStop(1, 'rgba(175, 30, 45, 0)');
        ctx.fillStyle = starHalo;
        ctx.beginPath();
        ctx.arc(starX, starY, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(254, 240, 216, ${alpha})`;
        ctx.beginPath();
        ctx.arc(starX, starY, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      };

      // ------------------------------------------------------------------
      // SCENE 1 & SCENE 2: MINIMAL CODE BLOCK -> OPTION 5 "HELLO WORLD"
      // ------------------------------------------------------------------
      if (tSec < 4.1) {
        const typeProgress = clamp(tSec / 2.35, 0, 1);
        const typedCharsBudget = Math.floor(
          smoothstep(0, 1, typeProgress) * totalCodeChars
        );
        const outerFade = 1 - smoothstep(2.45, 3.35, tSec);
        const camScaleOuter = 1 + zoomP * 0.55;

        ctx.save();
        ctx.textBaseline = 'alphabetic';

        if (outerFade > 0.01) {
          ctx.save();
          ctx.translate(helloCodeCenterX, line3Y);
          ctx.scale(camScaleOuter, camScaleOuter);
          ctx.translate(-helloCodeCenterX, -line3Y);
          ctx.globalAlpha = outerFade;

          const visibleLinesRatio = smoothstep(0.15, 0.85, typeProgress);
          if (visibleLinesRatio > 0.1) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(codeBlockLeft + 1, codeBlockTop + codeLineHeight * 0.25);
            ctx.lineTo(
              codeBlockLeft + 1,
              codeBlockTop + codeLineHeight * 3.15 * visibleLinesRatio
            );
            ctx.moveTo(
              codeBlockLeft + charW * 2 + 1,
              codeBlockTop + codeLineHeight * 1.25
            );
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

              if (li === 2 && tok.tint === 'str' && zoomP > 0.02) {
                ctx.fillStyle = TOKEN_COLORS.str;
                x = drawTrackedMono('"', x, y);
                x += measureTrackedMono(slice.slice(1, -1));
                continue;
              }

              ctx.fillStyle = TOKEN_COLORS[tok.tint];
              x = drawTrackedMono(slice, x, y, tok.tint === 'kw');
              cursorPos = { x, y };
            }

            if (remaining > 0) remaining -= 1;
          }

          if (cursorPos && zoomP < 0.08) {
            const blink = Math.sin(now * 0.009) > -0.2 ? 1 : 0.1;
            ctx.globalAlpha = outerFade * blink;
            ctx.fillStyle = '#BC6C4F';
            ctx.fillRect(
              cursorPos.x + 2,
              cursorPos.y - codeFontSize * 0.82,
              1.4,
              codeFontSize * 0.96
            );
          }

          ctx.restore();
        }

        if (zoomP > 0.01) {
          // Subtle Pantone 187 / 7524 glow behind Option 5 "H E L L O  W O R L D"
          const spotGrad = ctx.createRadialGradient(
            focusCenterX,
            focusBaselineY - currentFocusSize * 0.35,
            8,
            focusCenterX,
            focusBaselineY - currentFocusSize * 0.35,
            focusTotalW * 0.72
          );
          spotGrad.addColorStop(0, `rgba(188, 108, 79, ${0.18 * zoomP})`);
          spotGrad.addColorStop(1, 'rgba(175, 30, 45, 0)');
          ctx.fillStyle = spotGrad;
          ctx.fillRect(0, 0, width, height);

          // Option 5 orbital ring fades smoothly into view as camera zooms into HELLO WORLD
          drawOrbitalRing(smoothstep(0.32, 0.9, zoomP));

          // Blend text color smoothly from Pantone 7506 Cream (#FEF0D8) -> Pantone 7527 Ivory (#EDE6DD)
          const rCol = Math.round(lerp(254, 237, zoomP));
          const gCol = Math.round(lerp(240, 230, zoomP));
          const bCol = Math.round(lerp(216, 221, zoomP));
          const blendColor = `rgb(${rCol},${gCol},${bCol})`;

          const monoA = 1 - smoothstep(0.15, 0.62, zoomP);
          if (monoA > 0.01) {
            ctx.save();
            ctx.globalAlpha = monoA;
            ctx.textAlign = 'center';
            ctx.font = `300 ${currentFocusSize}px ${monoFamily}`;
            ctx.fillStyle = blendColor;
            ctx.fillText(FOCUS_TYPED, focusCenterX, focusBaselineY);
            ctx.restore();
          }

          const spaceA = smoothstep(0.15, 0.65, zoomP);
          if (spaceA > 0.01) {
            ctx.save();
            ctx.globalAlpha = spaceA;
            ctx.font = `300 ${currentFocusSize}px ${spaceFamily}`;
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
      // SCENE 3, 4 (3D FLIP), 5, 6, 7 (FLIP + SHIFT LEFT)
      // ------------------------------------------------------------------
      if (tSec >= 4.1) {
        // Option 5 tilted cosmic orbital ring stays active around H E L L O W[O]R L D
        // and fades cleanly away during Scene 5 as surrounding letters dissolve
        const orbitAlpha = 1 - textDissolveP;
        drawOrbitalRing(orbitAlpha);

        // Surrounding glyphs H E L L O  W [Earth->Java] R L D
        if (textDissolveP < 0.99) {
          ctx.save();
          ctx.font = `300 ${currentFocusSize}px ${spaceFamily}`;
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
              ctx.fillStyle = '#EDE6DD';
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
                currentFocusSize * 0.34 +
                p.oyNorm * currentFocusSize * 0.5 +
                p.vy * lp;
              ctx.globalAlpha = Math.sin(lp * Math.PI) * 0.8;
              ctx.fillStyle = '#BC6C4F';
              ctx.beginPath();
              ctx.arc(px, py, p.size * (1 - lp * 0.45), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }

        // Crossfade uppercase 'O' glyph -> Earth
        if (tSec < 4.65) {
          const oFade = 1 - smoothstep(4.1, 4.62, tSec);
          ctx.save();
          ctx.globalAlpha = oFade;
          ctx.font = `300 ${currentFocusSize}px ${spaceFamily}`;
          ctx.textBaseline = 'alphabetic';
          ctx.fillStyle = '#EDE6DD';
          ctx.fillText('O', oGlyph.x, focusBaselineY);
          ctx.restore();
        }

        const earthRadius = oExactRadius * lerp(0.98, 1.32, earthMorphP);
        const spinAngle = (tSec - 4.1) * 0.68;

        // 3D Y-axis Flip math:
        // flipP 0.0 -> 0.5 : Front side (Earth) flips 0deg -> 90deg edge-on (cos(angle) -> 0)
        // flipP 0.5 -> 1.0 : Reverse side (Java Cup) flips 90deg -> 180deg face-forward (cos -> 1)
        const flipAngle = flipP * Math.PI;
        const cosFlip = Math.cos(flipAngle);
        const showEarthSide = flipP < 0.5;
        const flipEdgeFlash = Math.exp(-Math.pow((flipP - 0.5) * 6.5, 2));

        if (showEarthSide) {
          drawEarthSphere(
            oCenterX,
            oCenterY,
            earthRadius,
            spinAngle,
            earthMorphP,
            cosFlip,
            smoothstep(0.08, 0.48, flipP),
            smoothstep(4.15, 4.95, tSec)
          );
        }

        // Specular crimson/gold rim flash right as Earth flips past 90deg edge-on into Java
        if (flipP > 0.05 && flipP < 0.95) {
          ctx.save();
          const flashGrad = ctx.createRadialGradient(
            oCenterX,
            oCenterY,
            1,
            oCenterX,
            oCenterY,
            earthRadius * 2.1
          );
          flashGrad.addColorStop(0, `rgba(255, 237, 213, ${0.75 * flipEdgeFlash})`);
          flashGrad.addColorStop(0.35, `rgba(239, 68, 68, ${0.42 * flipEdgeFlash})`);
          flashGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = flashGrad;
          ctx.beginPath();
          ctx.arc(oCenterX, oCenterY, earthRadius * 2.1, 0, Math.PI * 2);
          ctx.fill();

          // Spiral vortex ribbons wrapping cleanly around the 3D flip
          const javaSlotSize = oExactRadius * 2.6;
          const targetScale = javaSlotSize / 128;
          const vortexFade = Math.sin(flipP * Math.PI);
          for (const p of flipParticles) {
            const mp = easeInOutCubic(clamp((flipP - p.delay) / 0.75, 0, 1));
            const orbitAng = p.angle0 + flipP * Math.PI * 1.4;
            const orbitR = earthRadius * p.radNorm * (1 - mp * 0.4);
            const sx = oCenterX + Math.cos(orbitAng) * orbitR;
            const sy = oCenterY + Math.sin(orbitAng) * orbitR * 0.72;
            const tx = oCenterX + p.tx * targetScale;
            const ty = oCenterY + p.ty * targetScale;
            const px = lerp(sx, tx, mp);
            const py = lerp(sy, ty, mp);
            ctx.globalAlpha = vortexFade * 0.85;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Back side of the 3D Flip (Java Cup emerges 90deg -> 180deg, then settles left!)
        if (!showEarthSide) {
          const bannerRect = banner.getBoundingClientRect();
          const slotRect = targetSlotRef.current?.getBoundingClientRect();

          // Exact banner-local coordinates of the settled Image 2 left-side logo
          const finalTargetX =
            bannerRect && slotRect
              ? slotRect.left - bannerRect.left + slotRect.width * 0.5
              : width * 0.16;
          const finalTargetY =
            bannerRect && slotRect
              ? slotRect.top - bannerRect.top + slotRect.height * 0.5
              : height * 0.62;
          const finalTargetSize = slotRect ? slotRect.width : 170;

          const grandCenterX = width * 0.5;
          const grandCenterY = height * 0.5;
          const slotSize = oExactRadius * 2.6;
          const grandSize = clamp(height * 0.56, 130, 195);

          const midX = lerp(oCenterX, grandCenterX, revealCenterP);
          const midY = lerp(oCenterY, grandCenterY, revealCenterP);
          const midSize = lerp(slotSize, grandSize, revealCenterP);

          const drawX = lerp(midX, finalTargetX, settleMoveP);
          const drawY = lerp(midY, finalTargetY, settleMoveP);
          const drawSize = lerp(midSize, finalTargetSize, settleMoveP);

          // Combine initial 3D Earth->Java flip with a silky subtle 3D coin turn during the shift left!
          const initialFlipScale = flipP < 1 ? -cosFlip : 1;
          const shiftBankFlip =
            settleMoveP > 0 && settleMoveP < 1
              ? Math.cos(settleMoveP * Math.PI * 2)
              : 1;
          const combinedScaleX = initialFlipScale * (0.28 + 0.72 * shiftBankFlip);

          const sweepPhase = clamp((tSec - 10.2) / 1.3, 0, 1);
          const handoffFade = 1 - smoothstep(13.34, 13.6, tSec);

          drawOfficialJavaLogo(
            drawX,
            drawY,
            drawSize,
            handoffFade,
            combinedScaleX,
            1 - settleMoveP * 0.45,
            sweepPhase
          );
        }
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      ro.disconnect();
    };
  }, [bannerRef, targetSlotRef]);

  return (
    <div
      aria-label="Java Foundation cinematic introduction"
      className="absolute inset-0 z-20 pointer-events-auto overflow-hidden"
    >
      {/* Hidden font-family probes so canvas renders true Next.js loaded fonts */}
      <span
        ref={monoProbeRef}
        aria-hidden="true"
        className="sr-only font-light"
        style={{ fontFamily: 'var(--font-code-minimal), ui-monospace, monospace' }}
      >
        class
      </span>
      <span
        ref={spaceProbeRef}
        aria-hidden="true"
        className="sr-only font-light"
        style={{ fontFamily: 'var(--font-space), sans-serif' }}
      >
        HELLO WORLD
      </span>
      <canvas ref={canvasRef} className="block w-full h-full" />

      <button
        type="button"
        onClick={() => {
          onSettlingRef.current?.(true);
          onLogoArrivedRef.current?.();
          onCompleteRef.current();
        }}
        className="absolute bottom-3 right-3 z-30 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.12] hover:border-white/30 px-3.5 py-1 text-[11px] font-medium text-[#A9B0BC] hover:text-white backdrop-blur-md transition-all cursor-pointer"
      >
        Skip
      </button>
    </div>
  );
}
