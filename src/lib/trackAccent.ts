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

// Architectural Dark Parchment: Flat precision graphite surfaces + Warm Alabaster ink + Terracotta Vermilion brand accent
const DARK_PARCHMENT_BASE = {
  canvasRgb: '13, 13, 15',
  surfaceRgb: '19, 18, 23',
  cardRgb: '24, 23, 29',
  elevatedRgb: '32, 31, 38',
  inkRgb: '234, 229, 220',
  ink2Rgb: '164, 158, 148',
  inkMutedRgb: '116, 110, 102',
  inkDimRgb: '78, 74, 69',
  accentRgb: '198, 92, 62',
  accentBrightRgb: '217, 91, 56',
  washTopRgba: 'rgba(234, 229, 220, 0.015)',
  washMidRgba: 'rgba(234, 229, 220, 0)',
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
  hex: '#EAE5DC',
  deepHex: '#A49E94',
  glowRgb: '217, 91, 56',
  foreground: '#0D0D0F',
  maroonHex: '#D95B38',
  maroonBright: '#C65C3E',
  maroonForeground: '#0D0D0F',
  maroonSoft: 'rgba(217, 91, 56, 0.14)',
  maroonBorder: 'rgba(217, 91, 56, 0.32)',
  maroonGlowRgb: '217, 91, 56',
  tintSoft: 'rgba(234, 229, 220, 0.06)',
  tintMedium: 'rgba(234, 229, 220, 0.14)',
  tintStrong: 'rgba(234, 229, 220, 0.36)',
  borderTint: 'rgba(234, 229, 220, 0.12)',
  panelWash: '#16161A',
  glassSurface: '#16161A',
  pillGradient: '#1E1E24',
  rimGradient: '#2A2A32',
};

export function getTrackAccentTokens(
  _accentHex?: string,
  _glowRgb?: string
): TrackAccentTokens {
  return STUDIO_UNIFIED_ACCENT;
}
