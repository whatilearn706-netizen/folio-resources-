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

// Unified Calm Carbon-Obsidian Base + Soft Warm Silk Ink (Zero Pure White Glare)
const OBSIDIAN_BASE = {
  canvasRgb: '10, 10, 13',
  surfaceRgb: '14, 14, 18',
  cardRgb: '21, 21, 27',
  elevatedRgb: '30, 30, 38',
  inkRgb: '236, 231, 224',
  ink2Rgb: '182, 175, 166',
  inkMutedRgb: '132, 126, 118',
  inkDimRgb: '90, 86, 81',
} as const;

export const TRACK_ATMOSPHERES: Record<TrackThemeKey, TrackAtmosphere> = {
  all: {
    key: 'all',
    ...OBSIDIAN_BASE,
    orb1Rgb: '204, 122, 74',
    orb2Rgb: '130, 84, 122',
    washTopRgba: 'rgba(204, 122, 74, 0.2)',
    washMidRgba: 'rgba(130, 84, 122, 0.08)',
    accentRgb: '188, 122, 82',
    accentBrightRgb: '223, 143, 96',
    hex: '#DF8F60',
    glowRgb: '204, 122, 74',
  },
  growth: {
    key: 'growth',
    ...OBSIDIAN_BASE,
    orb1Rgb: '52, 178, 122',
    orb2Rgb: '168, 146, 82',
    washTopRgba: 'rgba(52, 178, 122, 0.22)',
    washMidRgba: 'rgba(52, 178, 122, 0.08)',
    accentRgb: '64, 168, 120',
    accentBrightRgb: '78, 199, 142',
    hex: '#4EC78E',
    glowRgb: '52, 178, 122',
  },
  java: {
    key: 'java',
    ...OBSIDIAN_BASE,
    orb1Rgb: '217, 72, 50',
    orb2Rgb: '76, 124, 172',
    washTopRgba: 'rgba(217, 72, 50, 0.26)',
    washMidRgba: 'rgba(148, 46, 36, 0.1)',
    accentRgb: '204, 82, 62',
    accentBrightRgb: '229, 99, 76',
    hex: '#E5634C',
    glowRgb: '217, 72, 50',
  },
  python: {
    key: 'python',
    ...OBSIDIAN_BASE,
    orb1Rgb: '75, 143, 226',
    orb2Rgb: '204, 158, 66',
    washTopRgba: 'rgba(75, 143, 226, 0.26)',
    washMidRgba: 'rgba(46, 92, 156, 0.1)',
    accentRgb: '84, 146, 218',
    accentBrightRgb: '104, 168, 240',
    hex: '#68A8F0',
    glowRgb: '75, 143, 226',
  },
  html: {
    key: 'html',
    ...OBSIDIAN_BASE,
    orb1Rgb: '224, 102, 52',
    orb2Rgb: '168, 108, 76',
    washTopRgba: 'rgba(224, 102, 52, 0.25)',
    washMidRgba: 'rgba(148, 64, 30, 0.1)',
    accentRgb: '210, 110, 66',
    accentBrightRgb: '235, 126, 82',
    hex: '#EB7E52',
    glowRgb: '224, 102, 52',
  },
  css: {
    key: 'css',
    ...OBSIDIAN_BASE,
    orb1Rgb: '86, 128, 235',
    orb2Rgb: '142, 102, 232',
    washTopRgba: 'rgba(86, 128, 235, 0.26)',
    washMidRgba: 'rgba(98, 74, 186, 0.1)',
    accentRgb: '102, 140, 228',
    accentBrightRgb: '124, 164, 250',
    hex: '#7CA4FA',
    glowRgb: '86, 128, 235',
  },
  javascript: {
    key: 'javascript',
    ...OBSIDIAN_BASE,
    orb1Rgb: '217, 168, 58',
    orb2Rgb: '152, 124, 58',
    washTopRgba: 'rgba(217, 168, 58, 0.22)',
    washMidRgba: 'rgba(138, 104, 32, 0.09)',
    accentRgb: '202, 160, 68',
    accentBrightRgb: '227, 185, 84',
    hex: '#E3B954',
    glowRgb: '217, 168, 58',
  },
  'sql-mysql': {
    key: 'sql-mysql',
    ...OBSIDIAN_BASE,
    orb1Rgb: '38, 168, 152',
    orb2Rgb: '68, 140, 180',
    washTopRgba: 'rgba(38, 168, 152, 0.25)',
    washMidRgba: 'rgba(26, 104, 102, 0.1)',
    accentRgb: '56, 174, 160',
    accentBrightRgb: '72, 200, 184',
    hex: '#48C8B8',
    glowRgb: '38, 168, 152',
  },
  react: {
    key: 'react',
    ...OBSIDIAN_BASE,
    orb1Rgb: '56, 186, 226',
    orb2Rgb: '88, 122, 214',
    washTopRgba: 'rgba(56, 186, 226, 0.24)',
    washMidRgba: 'rgba(36, 106, 156, 0.1)',
    accentRgb: '74, 182, 218',
    accentBrightRgb: '92, 204, 238',
    hex: '#5CCCEE',
    glowRgb: '56, 186, 226',
  },
  cpp: {
    key: 'cpp',
    ...OBSIDIAN_BASE,
    orb1Rgb: '142, 98, 228',
    orb2Rgb: '76, 130, 218',
    washTopRgba: 'rgba(142, 98, 228, 0.26)',
    washMidRgba: 'rgba(84, 62, 164, 0.1)',
    accentRgb: '146, 112, 220',
    accentBrightRgb: '166, 132, 242',
    hex: '#A684F2',
    glowRgb: '142, 98, 228',
  },
  c: {
    key: 'c',
    ...OBSIDIAN_BASE,
    orb1Rgb: '92, 142, 206',
    orb2Rgb: '126, 148, 178',
    washTopRgba: 'rgba(92, 142, 206, 0.25)',
    washMidRgba: 'rgba(58, 92, 138, 0.1)',
    accentRgb: '108, 152, 208',
    accentBrightRgb: '126, 172, 230',
    hex: '#7EACE6',
    glowRgb: '92, 142, 206',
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
  hex: '#ECE7E0',
  deepHex: '#B6AFA6',
  glowRgb: '204, 122, 74',
  foreground: '#0A0A0D',
  maroonHex: '#D94832',
  maroonBright: '#BC7A52',
  maroonForeground: '#0A0A0D',
  maroonSoft: 'rgba(188, 122, 82, 0.16)',
  maroonBorder: 'rgba(188, 122, 82, 0.34)',
  maroonGlowRgb: '188, 122, 82',
  tintSoft: 'rgba(236, 231, 224, 0.08)',
  tintMedium: 'rgba(236, 231, 224, 0.16)',
  tintStrong: 'rgba(236, 231, 224, 0.42)',
  borderTint: 'rgba(188, 122, 82, 0.28)',
  panelWash: '#15151B',
  glassSurface: '#15151B',
  pillGradient: '#1E1E26',
  rimGradient: '#2C2C36',
};

export function getTrackAccentTokens(
  _accentHex?: string,
  _glowRgb?: string
): TrackAccentTokens {
  return STUDIO_UNIFIED_ACCENT;
}
