import type { CSSProperties } from 'react';
import type { CourseLanguageId } from '@/data/extendedCourses';

export type TrackThemeKey = 'all' | 'growth' | CourseLanguageId;

export interface TrackAccentTokens {
  hex: string;
  deepHex: string;
  glowRgb: string;
  foreground: string;
  maroonHex: string;
  maroonBright: string;
  maroonForeground: string;
  maroonSoft: string;
  maroonBorder: string;
  maroonGlowRgb: string;
  tintSoft: string;
  tintMedium: string;
  tintStrong: string;
  borderTint: string;
  panelWash: string;
  glassSurface: string;
  pillGradient: string;
  rimGradient: string;
}

export interface TrackAtmosphere {
  key: TrackThemeKey;
  canvasRgb: string;
  surfaceRgb: string;
  cardRgb: string;
  elevatedRgb: string;
  orb1Rgb: string;
  orb2Rgb: string;
  washTopRgba: string;
  washMidRgba: string;
  accentRgb: string;
  accentBrightRgb: string;
  inkRgb: string;
  ink2Rgb: string;
  inkMutedRgb: string;
  inkDimRgb: string;
  hex: string;
  glowRgb: string;
}

// 60% Warm Ivory Paper (#FFFDF5) · 30% Deep Umber (#411E04) · 10% Logo Slate-Navy (#2E3A4A)
const DARK_PARCHMENT_BASE = {
  canvasRgb: '65, 30, 4',
  surfaceRgb: '255, 253, 245',
  cardRgb: '250, 245, 232',
  elevatedRgb: '245, 238, 220',
  inkRgb: '65, 30, 4',
  ink2Rgb: '101, 56, 22',
  inkMutedRgb: '128, 82, 46',
  inkDimRgb: '166, 126, 90',
  accentRgb: '46, 58, 74',
  accentBrightRgb: '46, 58, 74',
  washTopRgba: 'rgba(65, 30, 4, 0.02)',
  washMidRgba: 'rgba(65, 30, 4, 0)',
} as const;

export const TRACK_ATMOSPHERES: Record<TrackThemeKey, TrackAtmosphere> = {
  all: {
    key: 'all',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '217, 91, 56',
    orb2Rgb: '124, 118, 110',
    hex: '#D95B38',
    glowRgb: '217, 91, 56',
  },
  growth: {
    key: 'growth',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '62, 158, 118',
    orb2Rgb: '217, 91, 56',
    hex: '#3E9E76',
    glowRgb: '62, 158, 118',
  },
  java: {
    key: 'java',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '217, 91, 56',
    orb2Rgb: '82, 128, 172',
    hex: '#D95B38',
    glowRgb: '217, 91, 56',
  },
  python: {
    key: 'python',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '78, 136, 204',
    orb2Rgb: '198, 156, 72',
    hex: '#4E88CC',
    glowRgb: '78, 136, 204',
  },
  html: {
    key: 'html',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '217, 98, 56',
    orb2Rgb: '148, 108, 86',
    hex: '#D96238',
    glowRgb: '217, 98, 56',
  },
  css: {
    key: 'css',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '86, 126, 212',
    orb2Rgb: '124, 118, 156',
    hex: '#567ED4',
    glowRgb: '86, 126, 212',
  },
  javascript: {
    key: 'javascript',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '204, 162, 68',
    orb2Rgb: '132, 116, 86',
    hex: '#CCA244',
    glowRgb: '204, 162, 68',
  },
  sql: {
    key: 'sql',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '56, 158, 144',
    orb2Rgb: '84, 126, 154',
    hex: '#389E90',
    glowRgb: '56, 158, 144',
  },
  mysql: {
    key: 'mysql',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '0, 155, 181',
    orb2Rgb: '242, 145, 17',
    hex: '#009BB5',
    glowRgb: '0, 155, 181',
  },
  excel: {
    key: 'excel',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '33, 163, 102',
    orb2Rgb: '16, 124, 65',
    hex: '#21A366',
    glowRgb: '33, 163, 102',
  },
  react: {
    key: 'react',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '72, 168, 204',
    orb2Rgb: '98, 120, 168',
    hex: '#48A8CC',
    glowRgb: '72, 168, 204',
  },
  cpp: {
    key: 'cpp',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '128, 102, 204',
    orb2Rgb: '84, 122, 178',
    hex: '#8066CC',
    glowRgb: '128, 102, 204',
  },
  c: {
    key: 'c',
    ...DARK_PARCHMENT_BASE,
    orb1Rgb: '96, 136, 184',
    orb2Rgb: '116, 124, 138',
    hex: '#6088B8',
    glowRgb: '96, 136, 184',
  },
};

export function getTrackAtmosphere(key: TrackThemeKey): TrackAtmosphere {
  return TRACK_ATMOSPHERES[key] || TRACK_ATMOSPHERES.all;
}

export function getTrackCssVars(atmo: TrackAtmosphere): CSSProperties {
  return {
    '--cb-canvas-rgb': atmo.canvasRgb,
    '--cb-surface-rgb': atmo.surfaceRgb,
    '--cb-card-rgb': atmo.cardRgb,
    '--cb-elevated-rgb': atmo.elevatedRgb,
    '--cb-accent-rgb': atmo.accentRgb,
    '--cb-accent-bright-rgb': atmo.accentBrightRgb,
    '--cb-orb1-rgb': atmo.orb1Rgb,
    '--cb-orb2-rgb': atmo.orb2Rgb,
    '--cb-ink-rgb': atmo.inkRgb,
    '--cb-ink2-rgb': atmo.ink2Rgb,
    '--cb-ink-muted-rgb': atmo.inkMutedRgb,
    '--cb-ink-dim-rgb': atmo.inkDimRgb,
  } as CSSProperties;
}

export const STUDIO_UNIFIED_ACCENT: TrackAccentTokens = {
  hex: '#2E3A4A',
  deepHex: '#1F2937',
  glowRgb: '46, 58, 74',
  foreground: '#FFF8EF',
  maroonHex: '#2E3A4A',
  maroonBright: '#3E4E63',
  maroonForeground: '#FFF8EF',
  maroonSoft: 'rgba(46, 58, 74, 0.12)',
  maroonBorder: 'rgba(46, 58, 74, 0.34)',
  maroonGlowRgb: '46, 58, 74',
  tintSoft: 'rgba(65, 30, 4, 0.06)',
  tintMedium: 'rgba(65, 30, 4, 0.14)',
  tintStrong: 'rgba(65, 30, 4, 0.36)',
  borderTint: 'rgba(65, 30, 4, 0.16)',
  panelWash: '#FAF5E8',
  glassSurface: '#FAF5E8',
  pillGradient: '#F5EEDC',
  rimGradient: '#E3DAC6',
};

export function getTrackAccentTokens(
  _accentHex?: string,
  _glowRgb?: string
): TrackAccentTokens {
  return STUDIO_UNIFIED_ACCENT;
}
