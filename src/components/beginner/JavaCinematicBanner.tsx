'use client';

import React, { useEffect, useRef } from 'react';
import {
  JAVA_LOGO_ACCENT_PATH,
  JAVA_LOGO_CUP_PATHS,
  JAVA_LOGO_STEAM_PATHS,
  TechLogo,
} from '@/components/TechLogos';

const CODE_TEXT = 'System.out.println("Hi World");';
const PREFIX_TEXT = 'System.out.println("';
const FOCUS_TEXT = 'Hi World';
const SUFFIX_TEXT = '");';

const TOTAL_CYCLE_MS = 15000;

interface EarthTextures {
  width: number;
  height: number;
  landData: Uint8ClampedArray;
  cloudData: Uint8ClampedArray;
}

interface MorphParticle {
  // Normalized source point relative to Earth radius (-1.15..1.15)
  sx: number;
  sy: number;
  // Normalized bezier control bend
  ctrlX: number;
  ctrlY: number;
  // Target point inside normalized 128x128 Java SVG centered at (0,0) (-64..64)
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

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  tint: 'red' | 'blue' | 'white';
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

function easeOutExpo(t: number): number {
  const x = clamp(t, 0, 1);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

// Deterministic pseudo-random generator so morphs stay cohesive on every loop
function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Builds a high-detail equirectangular Earth land + cloud mask once on mount
function buildEarthTextures(): EarthTextures {
  const width = 240;
  const height = 120;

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

  // Ocean base
  lctx.fillStyle = '#000000';
  lctx.fillRect(0, 0, width, height);

  // Recognizable continental landmasses in equirectangular projection (0..240 lon, 0..120 lat)
  const drawContinentPoly = (pts: Array<[number, number]>, tone: string) => {
    lctx.fillStyle = tone;
    lctx.beginPath();
    pts.forEach(([x, y], idx) => {
      if (idx === 0) lctx.moveTo(x, y);
      else lctx.lineTo(x, y);
    });
    lctx.closePath();
    lctx.fill();
  };

  // North America
  drawContinentPoly(
    [
      [22, 22], [44, 18], [62, 22], [68, 30], [56, 38], [52, 46],
      [44, 53], [39, 48], [31, 40], [20, 32],
    ],
    '#2F7D4E'
  );
  // Central America & Caribbean
  drawContinentPoly(
    [[43, 51], [49, 53], [53, 58], [48, 60]],
    '#3B8B56'
  );
  // South America
  drawContinentPoly(
    [
      [51, 59], [65, 62], [75, 72], [71, 86], [62, 98], [56, 102],
      [52, 92], [50, 74], [47, 65],
    ],
    '#358350'
  );
  // Greenland
  drawContinentPoly(
    [[70, 10], [88, 9], [92, 18], [79, 23], [71, 18]],
    '#DCE7F2'
  );
  // Europe
  drawContinentPoly(
    [
      [108, 22], [126, 20], [136, 26], [134, 36], [124, 39],
      [114, 39], [107, 33],
    ],
    '#4A8F58'
  );
  // Africa
  drawContinentPoly(
    [
      [108, 42], [127, 42], [141, 48], [148, 59], [141, 74],
      [133, 88], [123, 88], [116, 73], [108, 61], [103, 51],
    ],
    '#8B8449'
  );
  // Asia + Middle East + India
  drawContinentPoly(
    [
      [134, 21], [168, 17], [202, 20], [216, 28], [206, 40],
      [194, 48], [178, 52], [166, 61], [157, 56], [145, 50],
      [137, 42],
    ],
    '#4A874D'
  );
  // SE Asia & Maritime Islands
  drawContinentPoly(
    [[176, 56], [186, 60], [190, 68], [178, 66]],
    '#3C854F'
  );
  // Australia
  drawContinentPoly(
    [[182, 74], [202, 73], [211, 82], [205, 92], [186, 91], [178, 83]],
    '#9F7A49'
  );
  // Subtle coastal organic jitter
  const rng = createRng(42);
  for (let i = 0; i < 65; i++) {
    const x = rng() * width;
    const y = 16 + rng() * 88;
    const pix = lctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
    if (pix[1] > 40) {
      lctx.fillStyle = i % 3 === 0 ? '#778A4F' : '#337547';
      lctx.beginPath();
      lctx.ellipse(x, y, 2 + rng() * 5, 1.5 + rng() * 3.5, rng() * Math.PI, 0, Math.PI * 2);
      lctx.fill();
    }
  }
  // Polar ice caps
  lctx.fillStyle = '#E6EFF8';
  lctx.fillRect(0, 0, width, 9);
  lctx.fillRect(0, height - 10, width, 10);

  // Subtle translucent cloud bands
  cctx.clearRect(0, 0, width, height);
  for (let i = 0; i < 55; i++) {
    const x = rng() * width;
    const y = 12 + rng() * (height - 24);
    const rx = 8 + rng() * 24;
    const ry = 2 + rng() * 5;
    const grad = cctx.createRadialGradient(x, y, 0, x, y, rx);
    grad.addColorStop(0, `rgba(255,255,255,${0.42 + rng() * 0.35})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    cctx.fillStyle = grad;
    cctx.beginPath();
    cctx.ellipse(x, y, rx, ry, (rng() - 0.5) * 0.35, 0, Math.PI * 2);
    cctx.fill();
  }

  return {
    width,
    height,
    landData: lctx.getImageData(0, 0, width, height).data,
    cloudData: cctx.getImageData(0, 0, width, height).data,
  };
}

// Samples exact coordinates from the official Java logo paths for the Earth -> Java morph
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
        if (alpha > 110) {
          // Slight organic jitter within stride cell
          const tx = x + (rng() - 0.5) * stride * 0.7 - 64;
          const ty = y + (rng() - 0.5) * stride * 0.7 - 64;

          let sx: number;
          let sy: number;
          if (group === 'cup') {
            // Originates from lower hemisphere & surrounding blue atmosphere halo
            const angle = Math.PI * 0.08 + rng() * Math.PI * 0.84;
            const rad = 0.45 + rng() * 0.72;
            sx = Math.cos(angle) * rad * (rng() > 0.5 ? 1 : -1) * 0.9;
            sy = 0.05 + Math.sin(angle) * rad * 0.85;
          } else {
            // Originates from upper illuminated sunlit atmosphere & corona
            const angle = -Math.PI * 0.88 + rng() * Math.PI * 0.76;
            const rad = 0.58 + rng() * 0.56;
            sx = Math.cos(angle) * rad;
            sy = Math.sin(angle) * rad;
          }

          // Smooth curved control point so streams swirl gracefully inward rather than straight lines
          const swirlSign = tx >= 0 ? 1 : -1;
          const ctrlX = (sx * 48 + tx) * 0.5 + swirlSign * (14 + rng() * 18);
          const ctrlY = (sy * 48 + ty) * 0.5 + (group === 'steam' ? -18 : 14);

          particles.push({
            sx,
            sy,
            ctrlX,
            ctrlY,
            tx,
            ty,
            group,
            size: group === 'steam' ? 1.2 + rng() * 1.4 : 1.3 + rng() * 1.6,
            delay: rng() * 0.24,
            color: palette[Math.floor(rng() * palette.length)],
          });
        }
      }
    }
  };

  samplePaths(JAVA_LOGO_CUP_PATHS, 'cup', 3, [
    '#5382A1',
    '#6B9EC2',
    '#3B6B91',
    '#8BC1E8',
  ]);
  samplePaths(
    [...JAVA_LOGO_STEAM_PATHS, JAVA_LOGO_ACCENT_PATH],
    'steam',
    3,
    ['#E72A24', '#F04438', '#FF5A1F', '#FF7849']
  );

  // Add subtle planetary shimmer dust that dissolves softly during transition
  for (let i = 0; i < 42; i++) {
    const angle = rng() * Math.PI * 2;
    const rad = 0.4 + rng() * 0.75;
    particles.push({
      sx: Math.cos(angle) * rad,
      sy: Math.sin(angle) * rad,
      ctrlX: Math.cos(angle + 0.5) * 62,
      ctrlY: Math.sin(angle + 0.5) * 62,
      tx: Math.cos(angle) * (66 + rng() * 34),
      ty: Math.sin(angle) * (54 + rng() * 30),
      group: 'dust',
      size: 0.9 + rng() * 1.3,
      delay: rng() * 0.25,
      color: i % 3 === 0 ? '#7DD3FC' : '#E2E8F0',
    });
  }

  return particles;
}

function buildTextDust(): TextDustParticle[] {
  const rng = createRng(2026);
  const items: TextDustParticle[] = [];
  // Focus glyphs: H(0), i(1), space(2), W(3), o(4 - skips since transforms), r(5), l(6), d(7)
  const indices = [0, 1, 3, 5, 6, 7];
  for (const glyphIndex of indices) {
    for (let i = 0; i < 14; i++) {
      items.push({
        glyphIndex,
        oxNorm: (rng() - 0.5) * 0.85,
        oyNorm: (rng() - 0.5) * 0.85,
        vx: (rng() - 0.5) * 24 + (glyphIndex < 4 ? -12 : 12),
        vy: -8 - rng() * 26,
        size: 0.9 + rng() * 1.5,
        delay: (glyphIndex === 1 || glyphIndex === 5 ? 0 : 0.08) + rng() * 0.28,
      });
    }
  }
  return items;
}

function buildAmbientMotes(): AmbientMote[] {
  const rng = createRng(77);
  const tints: Array<'red' | 'blue' | 'white'> = ['red', 'blue', 'white'];
  return Array.from({ length: 10 }, (_, i) => ({
    x: 0.14 + rng() * 0.72,
    y: 0.16 + rng() * 0.68,
    vx: (rng() - 0.5) * 0.012,
    vy: -0.012 - rng() * 0.014,
    r: 1.0 + rng() * 1.4,
    alpha: 0.22 + rng() * 0.35,
    tint: tints[i % tints.length],
  }));
}

export function JavaCinematicBanner() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const earthTex = buildEarthTextures();
    const morphParticles = buildMorphParticles();
    const textDust = buildTextDust();
    const ambientMotes = buildAmbientMotes();

    const cupPaths2D = JAVA_LOGO_CUP_PATHS.map((d) => new Path2D(d));
    const steamPaths2D = JAVA_LOGO_STEAM_PATHS.map((d) => new Path2D(d));
    const accentPath2D = new Path2D(JAVA_LOGO_ACCENT_PATH);

    // Reusable tiny offscreen canvas for pixel-shaded 3D Earth sphere
    const earthSphereCanvas = document.createElement('canvas');
    const esCtx = earthSphereCanvas.getContext('2d');

    let width = container.clientWidth || 320;
    let height = container.clientHeight || 224;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 320;
      height = container.clientHeight || 224;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Draws the official Java coffee cup logo (red steam + blue cup) with Apple-grade lighting
    const drawOfficialJavaLogo = (
      cx: number,
      cy: number,
      targetSize: number,
      alpha: number,
      revealLighting: number, // 0..1 studio lighting intensity
      sweepPhase: number // 0..1 diagonal specular sweep
    ) => {
      if (alpha <= 0.005) return;
      const scale = targetSize / 128;

      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.translate(-64, -64);

      // Subtle red upper & ultra-soft volumetric blue floor reflection during Scene 6 reveal
      if (revealLighting > 0.01) {
        const blueFloor = ctx.createRadialGradient(59, 109, 2, 59, 109, 58);
        blueFloor.addColorStop(0, `rgba(96, 165, 250, ${0.22 * revealLighting})`);
        blueFloor.addColorStop(0.45, `rgba(56, 189, 248, ${0.08 * revealLighting})`);
        blueFloor.addColorStop(0.8, `rgba(56, 189, 248, ${0.02 * revealLighting})`);
        blueFloor.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = blueFloor;
        ctx.fillRect(0, 86, 128, 42);

        const redRim = ctx.createRadialGradient(63, 42, 4, 63, 42, 50);
        redRim.addColorStop(0, `rgba(234, 45, 46, ${0.24 * revealLighting})`);
        redRim.addColorStop(0.55, `rgba(249, 115, 22, ${0.08 * revealLighting})`);
        redRim.addColorStop(1, 'rgba(234, 45, 46, 0)');
        ctx.fillStyle = redRim;
        ctx.beginPath();
        ctx.arc(63, 42, 50, 0, Math.PI * 2);
        ctx.fill();
      }

      // Authentic Blue Cup & Upper Saucer
      const cupGrad = ctx.createLinearGradient(32, 64, 94, 108);
      cupGrad.addColorStop(0, '#6FA4CB');
      cupGrad.addColorStop(0.55, '#5382A1');
      cupGrad.addColorStop(1, '#36658A');
      ctx.fillStyle = cupGrad;
      for (const p of cupPaths2D) {
        ctx.fill(p);
      }

      // Subtle Apple-keynote specular sheen sweeping across cup surface
      if (revealLighting > 0.05 && sweepPhase > 0 && sweepPhase < 1) {
        ctx.save();
        ctx.clip(cupPaths2D[0]);
        const sx = lerp(-20, 148, sweepPhase);
        const sheen = ctx.createLinearGradient(sx - 28, 50, sx + 28, 110);
        sheen.addColorStop(0, 'rgba(255,255,255,0)');
        sheen.addColorStop(0.5, `rgba(255,255,255,${0.28 * revealLighting})`);
        sheen.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 50, 128, 70);
        ctx.restore();
      }

      // Authentic Red Steam Ribbons + Bottom Red Saucer Flourish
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

    // Renders a sunlit, rotating, atmosphere-wrapped 3D Earth centered at (cx, cy)
    const drawEarthSphere = (
      cx: number,
      cy: number,
      radius: number,
      spinRad: number,
      alpha: number,
      atmosphereShift: number, // 0..1 warms top corona slightly before transforming into steam
      fillProgress: number // 0..1 how much interior planet has materialized inside the O ring
    ) => {
      if (alpha <= 0.005 || radius < 2) return;

      const rPx = Math.max(8, Math.round(radius * 1.5));
      const box = rPx * 2;
      if (earthSphereCanvas.width !== box || earthSphereCanvas.height !== box) {
        earthSphereCanvas.width = box;
        earthSphereCanvas.height = box;
      }

      if (esCtx) {
        const img = esCtx.createImageData(box, box);
        const data = img.data;

        // Sunlight direction vector (upper-left key light)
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
            const light = clamp(ndotl * 1.15 + 0.16, 0.06, 1.0);
            const twilight = smoothstep(-0.22, 0.35, ndotl);

            // Equirectangular texture lookup
            const lon = Math.atan2(nx, nz) + spinRad;
            const u = ((lon / (Math.PI * 2)) % 1 + 1) % 1;
            const v = clamp(Math.asin(clamp(ny, -1, 1)) / Math.PI + 0.5, 0, 0.999);

            const tx = Math.floor(u * tw) % tw;
            const ty = Math.floor(v * th) % th;
            const tidx = (ty * tw + tx) * 4;

            const lr = land[tidx];
            const lg = land[tidx + 1];
            const lb = land[tidx + 2];
            const isLand = lr + lg + lb > 25;

            let r: number;
            let g: number;
            let b: number;

            if (isLand) {
              r = lr * light;
              g = lg * light;
              b = lb * light;
            } else {
              // Deep sapphire ocean + solar ocean specular highlight
              const hx = lx;
              const hy = ly;
              const hz = lz + 1;
              const hLen = Math.hypot(hx, hy, hz) || 1;
              const ndoth = clamp(
                (nx * hx + ny * hy + nz * hz) / hLen,
                0,
                1
              );
              const spec = Math.pow(ndoth, 28) * 95 * twilight;
              r = 16 * light + spec * 0.85;
              g = 72 * light + spec * 0.92;
              b = 158 * light + spec;
            }

            // Soft drifting cloud veil (slightly offset spin for parallax depth)
            const cu = (((lon + spinRad * 0.25) / (Math.PI * 2)) % 1 + 1) % 1;
            const ctxX = Math.floor(cu * tw) % tw;
            const cAlpha = (cloud[(ty * tw + ctxX) * 4 + 3] / 255) * 0.72;
            if (cAlpha > 0.02) {
              const cShade = 248 * clamp(light + 0.12, 0.12, 1);
              r = lerp(r, cShade, cAlpha);
              g = lerp(g, cShade, cAlpha);
              b = lerp(b, cShade, cAlpha);
            }

            // Rayleigh blue atmospheric scattering rim + upper sunlit amber hint
            const fresnel = Math.pow(1 - nz, 2.5);
            const atmR = lerp(56, 240, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmG = lerp(189, 98, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmB = lerp(248, 56, clamp(-ny * 0.8 + 0.3, 0, 1) * atmosphereShift);
            const atmStrength = fresnel * (0.45 + 0.55 * twilight);

            r = lerp(r, atmR, clamp(atmStrength, 0, 0.9));
            g = lerp(g, atmG, clamp(atmStrength, 0, 0.9));
            b = lerp(b, atmB, clamp(atmStrength, 0, 0.9));

            // Anti-aliased edge
            const edgeAA = smoothstep(1, 0.93, Math.sqrt(r2));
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

      // Outer blue atmospheric aura
      const outerHalo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.75,
        cx,
        cy,
        radius * 1.48
      );
      outerHalo.addColorStop(0, `rgba(56, 189, 248, ${0.42 * fillProgress})`);
      outerHalo.addColorStop(0.55, `rgba(37, 99, 235, ${0.18 * fillProgress})`);
      outerHalo.addColorStop(1, 'rgba(37, 99, 235, 0)');
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.48, 0, Math.PI * 2);
      ctx.fill();

      // Illuminated upper sunlit atmospheric crescent
      const upperArc = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.55,
        radius * 0.1,
        cx,
        cy - radius * 0.2,
        radius * 1.3
      );
      upperArc.addColorStop(
        0,
        atmosphereShift > 0.15
          ? `rgba(251, 113, 68, ${0.38 * atmosphereShift})`
          : `rgba(186, 230, 253, ${0.28 * fillProgress})`
      );
      upperArc.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = upperArc;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Blit shaded 3D sphere smoothly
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
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (document.hidden || !inView) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (prefersReduced) {
        const logoSize = Math.min(width, height) * 0.74;
        drawOfficialJavaLogo(width * 0.5, height * 0.5, logoSize, 1, 0.8, 0);
        return;
      }

      const elapsed = (now - startTime) % TOTAL_CYCLE_MS;
      const tSec = elapsed / 1000;

      // ------------------------------------------------------------------
      // SCENE TIMELINE (15.0s continuous loop)
      // ------------------------------------------------------------------
      // 0.00 - 2.20s : Type `System.out.println("Hi World");`
      // 2.20 - 2.50s : Brief beat
      // 2.50 - 4.00s : Zoom cleanly into `"Hi World"`, outer syntax fades
      // 4.00 - 5.60s : Letter `o` morphs into Earth in-place
      // 5.60 - 7.40s : Earth rotates (planet showcase)
      // 7.40 - 9.60s : Earth -> Official Java Logo continuous morph in `o` slot
      // 9.60 - 10.60s: Remaining letters H i W r l d dissolve into particles
      // 10.60 - 11.70s: Camera pullback + enlarge Java logo to center
      // 11.70 - 14.20s: Hold ONLY Official Java Logo with cinematic lighting
      // 14.20 - 15.00s: Dissolve smoothly into blinking cursor -> restart
      // ------------------------------------------------------------------

      const zoomP = easeInOutCubic(clamp((tSec - 2.5) / 1.5, 0, 1));
      const earthMorphP = easeInOutCubic(clamp((tSec - 4.0) / 1.6, 0, 1));
      const transformP = easeInOutCubic(clamp((tSec - 7.4) / 2.2, 0, 1));
      const textDissolveP = smoothstep(9.6, 10.6, tSec);
      const revealMoveP = easeInOutCubic(clamp((tSec - 10.6) / 1.1, 0, 1));
      const resetP = smoothstep(14.2, 15.0, tSec);

      // Font setup at code size and zoomed display size
      const codeSize = clamp(width * 0.044, 11.2, 15.4);
      const displaySize = clamp(width * 0.145, 34, 48);
      const currentFontSize = lerp(codeSize, displaySize, zoomP);

      const baselineY = lerp(height * 0.52, height * 0.54, zoomP);

      // Always measure in crisp display sans once zoomed for zero mid-zoom font snap
      const fontWeight = 600;
      const fontFamily =
        '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.font = `${fontWeight} ${currentFontSize}px ${fontFamily}`;

      const focusChars = FOCUS_TEXT.split('');
      const charWidths = focusChars.map((ch) => ctx.measureText(ch).width);
      const focusTotalWidth = charWidths.reduce((a, b) => a + b, 0);

      // Prefix + suffix measurement for Scene 1 & Scene 2
      ctx.font = `500 ${codeSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      const fullCodeWidth = ctx.measureText(CODE_TEXT).width;
      const prefixWidth = ctx.measureText(PREFIX_TEXT).width;
      const prefixStartX = (width - fullCodeWidth) * 0.5;
      const focusCenterInCodeX =
        prefixStartX +
        prefixWidth +
        ctx.measureText(FOCUS_TEXT).width * 0.5;

      // Target focus center glides smoothly from its code offset to stage center
      const focusOriginX =
        lerp(focusCenterInCodeX, width * 0.5, zoomP) - focusTotalWidth * 0.5;

      // Exact screen coordinates of each glyph in `"Hi World"`
      const glyphRects: Array<{ ch: string; x: number; w: number; cx: number }> = [];
      let cursorX = focusOriginX;
      for (let i = 0; i < focusChars.length; i++) {
        const w = charWidths[i];
        glyphRects.push({
          ch: focusChars[i],
          x: cursorX,
          w,
          cx: cursorX + w * 0.5,
        });
        cursorX += w;
      }

      const oGlyph = glyphRects[4]; // letter 'o' in "World"
      // Exact visual center & radius of lowercase 'o'
      const oCenterX = oGlyph.cx;
      const oCenterY = baselineY - currentFontSize * 0.27;
      const oExactRadius = Math.max(oGlyph.w * 0.48, currentFontSize * 0.28);

      // --------------------------------------------------------------
      // SCENE 1 & 2: TYPING `System.out.println("Hi World");`
      // --------------------------------------------------------------
      if (tSec < 4.0) {
        // Variable natural typing progress over 0..2.2s
        const rawType = clamp(tSec / 2.2, 0, 1);
        const typedCount = Math.floor(
          smoothstep(0, 1, rawType) * CODE_TEXT.length
        );
        const outerFade = 1 - smoothstep(2.55, 3.35, tSec);

        // Smooth reset fade-in for cursor at t=0
        const startFade = smoothstep(0, 0.22, tSec);

        ctx.save();
        ctx.font = `500 ${currentFontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.textBaseline = 'alphabetic';

        const typedStr = CODE_TEXT.slice(0, typedCount);

        if (zoomP < 0.02) {
          // Pure monospace typing stage
          const prefixPart = typedStr.slice(
            0,
            Math.min(typedStr.length, PREFIX_TEXT.length)
          );
          const focusPart =
            typedStr.length > PREFIX_TEXT.length
              ? typedStr.slice(
                  PREFIX_TEXT.length,
                  Math.min(typedStr.length, PREFIX_TEXT.length + FOCUS_TEXT.length)
                )
              : '';
          const suffixPart =
            typedStr.length > PREFIX_TEXT.length + FOCUS_TEXT.length
              ? typedStr.slice(PREFIX_TEXT.length + FOCUS_TEXT.length)
              : '';

          let drawX = prefixStartX;
          ctx.globalAlpha = startFade * outerFade;
          ctx.fillStyle = '#94A3B8';
          ctx.fillText(prefixPart, drawX, baselineY);
          drawX += ctx.measureText(prefixPart).width;

          ctx.globalAlpha = startFade;
          ctx.fillStyle = '#F8FAFC';
          ctx.fillText(focusPart, drawX, baselineY);
          drawX += ctx.measureText(focusPart).width;

          ctx.globalAlpha = startFade * outerFade;
          ctx.fillStyle = '#94A3B8';
          ctx.fillText(suffixPart, drawX, baselineY);
          drawX += ctx.measureText(suffixPart).width;

          // Subtle blinking cursor
          const blink = Math.sin(now * 0.0085) > -0.15 ? 1 : 0.12;
          ctx.globalAlpha = blink * startFade * outerFade;
          ctx.fillStyle = '#60A5FA';
          ctx.fillRect(
            drawX + 2,
            baselineY - currentFontSize * 0.82,
            1.7,
            currentFontSize * 0.96
          );
        } else {
          // Zooming into "Hi World" while outer syntax gently dissolves outward
          if (outerFade > 0.01) {
            ctx.save();
            ctx.globalAlpha = outerFade;
            ctx.font = `500 ${lerp(codeSize, codeSize * 1.15, zoomP)}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.fillStyle = '#94A3B8';
            const pw = ctx.measureText(PREFIX_TEXT).width;
            ctx.fillText(PREFIX_TEXT, focusOriginX - pw - 4, baselineY);
            ctx.fillText(
              SUFFIX_TEXT,
              focusOriginX + focusTotalWidth + 4,
              baselineY
            );
            ctx.restore();
          }

          // Smooth crossfade from monospace into display typography during zoom
          const monoAlpha = 1 - smoothstep(0.15, 0.65, zoomP);
          if (monoAlpha > 0.01) {
            ctx.save();
            ctx.globalAlpha = monoAlpha;
            ctx.font = `500 ${currentFontSize}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.fillStyle = '#F8FAFC';
            ctx.fillText(FOCUS_TEXT, focusOriginX, baselineY);
            ctx.restore();
          }

          const sansAlpha = smoothstep(0.15, 0.65, zoomP);
          if (sansAlpha > 0.01) {
            ctx.save();
            ctx.globalAlpha = sansAlpha;
            ctx.font = `${fontWeight} ${currentFontSize}px ${fontFamily}`;
            ctx.fillStyle = '#F8FAFC';
            for (const g of glyphRects) {
              ctx.fillText(g.ch, g.x, baselineY);
            }
            ctx.restore();
          }
        }
        ctx.restore();
      }

      // --------------------------------------------------------------
      // SCENE 3, 4, 5: "Hi W" + [O -> Earth -> Java Logo] + "rld"
      // --------------------------------------------------------------
      if (tSec >= 4.0 && tSec < 14.98) {
        // Draw surrounding glyphs H, i, W, r, l, d until dissolved in Scene 5
        if (textDissolveP < 0.99) {
          ctx.save();
          ctx.font = `${fontWeight} ${currentFontSize}px ${fontFamily}`;
          ctx.textBaseline = 'alphabetic';

          for (let i = 0; i < glyphRects.length; i++) {
            if (i === 4) continue; // skip 'o' because it transforms
            const g = glyphRects[i];
            const stagger = i === 1 || i === 5 ? 0 : i === 0 || i === 7 ? 0.14 : 0.07;
            const localDissolve = clamp((textDissolveP - stagger) / 0.72, 0, 1);
            const gAlpha = 1 - easeOutCubic(localDissolve);

            if (gAlpha > 0.01) {
              ctx.globalAlpha = gAlpha;
              ctx.fillStyle = '#F8FAFC';
              ctx.fillText(g.ch, g.x, baselineY);
            }
          }

          // Subtle evaporating dust particles when H i W r l d dissolve
          if (textDissolveP > 0.01) {
            for (const p of textDust) {
              const g = glyphRects[p.glyphIndex];
              if (!g) continue;
              const lp = clamp((textDissolveP - p.delay) / 0.65, 0, 1);
              if (lp <= 0 || lp >= 1) continue;
              const px = g.cx + p.oxNorm * g.w * 0.5 + p.vx * lp;
              const py =
                baselineY -
                currentFontSize * 0.28 +
                p.oyNorm * currentFontSize * 0.5 +
                p.vy * lp;
              ctx.globalAlpha = Math.sin(lp * Math.PI) * 0.75;
              ctx.fillStyle = '#E2E8F0';
              ctx.beginPath();
              ctx.arc(px, py, p.size * (1 - lp * 0.5), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }

        // Cross-fade white typographic 'o' into glowing Earth ring at start of Scene 3
        if (tSec < 4.55) {
          const oFade = 1 - smoothstep(4.0, 4.52, tSec);
          ctx.save();
          ctx.globalAlpha = oFade;
          ctx.font = `${fontWeight} ${currentFontSize}px ${fontFamily}`;
          ctx.textBaseline = 'alphabetic';
          ctx.fillStyle = '#F8FAFC';
          ctx.fillText('o', oGlyph.x, baselineY);
          ctx.restore();
        }

        // Earth radius starts at exact 'o' dimensions and smoothly breathes/rotates
        const earthRadius = oExactRadius * lerp(0.98, 1.18, earthMorphP);
        const spinAngle = (tSec - 4.0) * 0.58; // smooth continuous planetary spin

        // Scene 3 + early Scene 4: render realistic shaded Earth sphere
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
            smoothstep(4.05, 4.95, tSec)
          );
        }

        // Scene 4 (7.4s -> 9.6s): Continuous particle stream Earth -> Java Logo
        if (tSec >= 7.35 && tSec <= 9.85) {
          const streamAlpha = 1 - smoothstep(9.15, 9.8, tSec);
          const javaSlotSize = oExactRadius * 2.45;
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

            // Quadratic Bezier curve interpolation
            const inv = 1 - mp;
            const px = inv * inv * sx + 2 * inv * mp * cx + mp * mp * tx;
            const py = inv * inv * sy + 2 * inv * mp * cy + mp * mp * ty;

            const dustFade = p.group === 'dust' ? 1 - mp : 1;
            const visibility = smoothstep(0.02, 0.25, transformP) * dustFade * streamAlpha;
            if (visibility <= 0.01) continue;

            ctx.globalAlpha = visibility * 0.88;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, p.size * lerp(1.0, 0.85, mp), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Scene 4 finale -> Scene 6 Grand Reveal -> Scene 7 Reset:
        // Authentic Official Java Coffee Cup Logo
        if (tSec >= 8.55) {
          const logoFormAlpha = smoothstep(8.55, 9.45, tSec);
          const loopFadeAlpha = 1 - resetP;
          const finalLogoAlpha = logoFormAlpha * loopFadeAlpha;

          // Position starts locked at 'o' slot (oCenterX, oCenterY), then pulls/centers to stage center
          const heroCenterX = lerp(oCenterX, width * 0.5, revealMoveP);
          const heroCenterY = lerp(oCenterY, height * 0.5, revealMoveP);

          // Enlarge gracefully from 'o' slot dimensions into grand keynote hero logo
          const startSize = oExactRadius * 2.45;
          const grandHeroSize = Math.min(width, height) * 0.76;
          const currentLogoSize = lerp(startSize, grandHeroSize, revealMoveP) *
            lerp(1, 0.35, resetP);

          // Specular sweep passes smoothly across the cup during Scene 6 reveal
          const sweepPhase = clamp((tSec - 11.4) / 1.4, 0, 1);

          // Subtle ambient depth motes around final Java logo
          if (revealMoveP > 0.25 && resetP < 0.8) {
            const moteAlpha =
              smoothstep(0.25, 0.9, revealMoveP) * (1 - resetP);
            ctx.save();
            for (const m of ambientMotes) {
              const mx = ((m.x + tSec * m.vx) % 1 + 1) % 1;
              const my = ((m.y + tSec * m.vy) % 1 + 1) % 1;
              ctx.globalAlpha = m.alpha * moteAlpha;
              ctx.fillStyle =
                m.tint === 'red'
                  ? '#FB7185'
                  : m.tint === 'blue'
                    ? '#7DD3FC'
                    : '#F8FAFC';
              ctx.beginPath();
              ctx.arc(mx * width, my * height, m.r, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          drawOfficialJavaLogo(
            heroCenterX,
            heroCenterY,
            currentLogoSize,
            finalLogoAlpha,
            revealMoveP,
            sweepPhase
          );
        }

        // Scene 7 seamless transition dot back to the opening blinking terminal cursor
        if (tSec >= 14.15) {
          const sparkP = easeOutExpo(clamp((tSec - 14.15) / 0.85, 0, 1));
          const sx = lerp(width * 0.5, prefixStartX, sparkP);
          const sy = lerp(height * 0.5, baselineY - codeSize * 0.35, sparkP);
          ctx.save();
          ctx.globalAlpha = Math.sin(sparkP * Math.PI * 0.85) * 0.9;
          ctx.fillStyle = '#60A5FA';
          ctx.fillRect(
            sx,
            sy - codeSize * 0.45 * sparkP,
            lerp(4, 1.7, sparkP),
            lerp(4, codeSize * 0.96, sparkP)
          );
          ctx.restore();
        }
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Cinematic Java animation: System.out.println('Hi World') transforming from planet Earth into the official Java coffee cup logo"
      className="relative w-full sm:w-[290px] lg:w-[340px] h-[196px] sm:h-[220px] lg:h-[236px] shrink-0 select-none overflow-hidden"
    >
      {/* Hidden accessible static fallback for SSR / no-JS */}
      <noscript>
        <div className="w-full h-full flex items-center justify-center">
          <TechLogo id="java" className="w-36 h-36" />
        </div>
      </noscript>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
