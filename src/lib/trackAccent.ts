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

export const TRACK_ATMOSPHERES: Record<TrackThemeKey, TrackAtmosphere> = {
  all: {
    key: 'all',
    canvasRgb: '12, 10, 8',
    surfaceRgb: '19, 15, 13',
    cardRgb: '28, 22, 18',
    elevatedRgb: '39, 30, 24',
    orb1Rgb: '204, 118, 66',
    orb2Rgb: '124, 68, 98',
    washTopRgba: 'rgba(186, 102, 58, 0.24)',
    washMidRgba: 'rgba(112, 62, 86, 0.11)',
    accentRgb: '184, 116, 78',
    accentBrightRgb: '226, 146, 98',
    inkRgb: '239, 228, 218',
    ink2Rgb: '206, 186, 170',
    inkMutedRgb: '150, 130, 115',
    inkDimRgb: '108, 92, 80',
    hex: '#E29262',
    glowRgb: '204, 118, 66',
  },
  growth: {
    key: 'growth',
    canvasRgb: '7, 11, 9',
    surfaceRgb: '12, 18, 15',
    cardRgb: '18, 27, 22',
    elevatedRgb: '26, 38, 31',
    orb1Rgb: '52, 158, 108',
    orb2Rgb: '176, 146, 78',
    washTopRgba: 'rgba(42, 138, 96, 0.28)',
    washMidRgba: 'rgba(26, 86, 62, 0.13)',
    accentRgb: '74, 156, 116',
    accentBrightRgb: '92, 196, 146',
    inkRgb: '230, 239, 234',
    ink2Rgb: '175, 198, 186',
    inkMutedRgb: '116, 142, 129',
    inkDimRgb: '82, 104, 93',
    hex: '#5CC492',
    glowRgb: '52, 158, 108',
  },
  java: {
    key: 'java',
    canvasRgb: '13, 8, 7',
    surfaceRgb: '20, 12, 10',
    cardRgb: '29, 18, 15',
    elevatedRgb: '42, 26, 21',
    orb1Rgb: '222, 54, 34',
    orb2Rgb: '68, 114, 158',
    washTopRgba: 'rgba(186, 40, 26, 0.34)',
    washMidRgba: 'rgba(104, 32, 24, 0.15)',
    accentRgb: '198, 74, 52',
    accentBrightRgb: '236, 92, 62',
    inkRgb: '242, 228, 220',
    ink2Rgb: '210, 184, 172',
    inkMutedRgb: '154, 124, 112',
    inkDimRgb: '110, 86, 76',
    hex: '#EC5C3E',
    glowRgb: '222, 54, 34',
  },
  python: {
    key: 'python',
    canvasRgb: '7, 11, 17',
    surfaceRgb: '11, 17, 27',
    cardRgb: '17, 25, 39',
    elevatedRgb: '25, 36, 55',
    orb1Rgb: '48, 126, 212',
    orb2Rgb: '194, 148, 56',
    washTopRgba: 'rgba(34, 102, 178, 0.34)',
    washMidRgba: 'rgba(22, 62, 116, 0.16)',
    accentRgb: '74, 136, 206',
    accentBrightRgb: '98, 166, 240',
    inkRgb: '231, 238, 246',
    ink2Rgb: '175, 194, 216',
    inkMutedRgb: '114, 136, 162',
    inkDimRgb: '78, 96, 118',
    hex: '#62A6F0',
    glowRgb: '48, 126, 212',
  },
  html: {
    key: 'html',
    canvasRgb: '13, 8, 6',
    surfaceRgb: '21, 13, 10',
    cardRgb: '31, 19, 14',
    elevatedRgb: '44, 28, 20',
    orb1Rgb: '224, 96, 42',
    orb2Rgb: '166, 106, 68',
    washTopRgba: 'rgba(202, 82, 34, 0.32)',
    washMidRgba: 'rgba(122, 48, 20, 0.15)',
    accentRgb: '208, 102, 56',
    accentBrightRgb: '240, 126, 74',
    inkRgb: '242, 230, 223',
    ink2Rgb: '212, 186, 172',
    inkMutedRgb: '154, 126, 112',
    inkDimRgb: '112, 88, 76',
    hex: '#F07E4A',
    glowRgb: '224, 96, 42',
  },
  css: {
    key: 'css',
    canvasRgb: '8, 10, 18',
    surfaceRgb: '13, 16, 29',
    cardRgb: '20, 24, 42',
    elevatedRgb: '28, 34, 58',
    orb1Rgb: '68, 114, 232',
    orb2Rgb: '132, 92, 224',
    washTopRgba: 'rgba(56, 98, 208, 0.34)',
    washMidRgba: 'rgba(84, 62, 168, 0.16)',
    accentRgb: '88, 126, 222',
    accentBrightRgb: '116, 158, 250',
    inkRgb: '232, 236, 247',
    ink2Rgb: '180, 191, 220',
    inkMutedRgb: '118, 130, 164',
    inkDimRgb: '82, 92, 120',
    hex: '#749EFA',
    glowRgb: '68, 114, 232',
  },
  javascript: {
    key: 'javascript',
    canvasRgb: '11, 10, 6',
    surfaceRgb: '18, 16, 10',
    cardRgb: '27, 24, 15',
    elevatedRgb: '39, 34, 21',
    orb1Rgb: '214, 158, 42',
    orb2Rgb: '144, 114, 46',
    washTopRgba: 'rgba(192, 140, 32, 0.28)',
    washMidRgba: 'rgba(116, 86, 20, 0.14)',
    accentRgb: '196, 152, 54',
    accentBrightRgb: '228, 180, 74',
    inkRgb: '240, 234, 217',
    ink2Rgb: '206, 194, 164',
    inkMutedRgb: '146, 134, 104',
    inkDimRgb: '104, 94, 72',
    hex: '#E4B44A',
    glowRgb: '214, 158, 42',
  },
  'sql-mysql': {
    key: 'sql-mysql',
    canvasRgb: '6, 12, 11',
    surfaceRgb: '10, 19, 18',
    cardRgb: '16, 29, 27',
    elevatedRgb: '23, 42, 39',
    orb1Rgb: '28, 158, 144',
    orb2Rgb: '54, 132, 172',
    washTopRgba: 'rgba(20, 134, 122, 0.32)',
    washMidRgba: 'rgba(16, 82, 84, 0.15)',
    accentRgb: '52, 164, 150',
    accentBrightRgb: '72, 198, 182',
    inkRgb: '229, 240, 238',
    ink2Rgb: '172, 198, 194',
    inkMutedRgb: '112, 140, 136',
    inkDimRgb: '78, 102, 98',
    hex: '#48C6B6',
    glowRgb: '28, 158, 144',
  },
  react: {
    key: 'react',
    canvasRgb: '6, 11, 16',
    surfaceRgb: '10, 17, 25',
    cardRgb: '15, 26, 37',
    elevatedRgb: '22, 37, 52',
    orb1Rgb: '44, 178, 220',
    orb2Rgb: '78, 114, 208',
    washTopRgba: 'rgba(26, 148, 192, 0.32)',
    washMidRgba: 'rgba(22, 86, 138, 0.15)',
    accentRgb: '66, 176, 214',
    accentBrightRgb: '92, 204, 238',
    inkRgb: '230, 239, 244',
    ink2Rgb: '174, 198, 212',
    inkMutedRgb: '112, 138, 154',
    inkDimRgb: '78, 98, 112',
    hex: '#5CCCEE',
    glowRgb: '44, 178, 220',
  },
  cpp: {
    key: 'cpp',
    canvasRgb: '9, 8, 17',
    surfaceRgb: '15, 13, 26',
    cardRgb: '22, 19, 38',
    elevatedRgb: '32, 27, 54',
    orb1Rgb: '134, 88, 224',
    orb2Rgb: '68, 122, 214',
    washTopRgba: 'rgba(112, 68, 200, 0.34)',
    washMidRgba: 'rgba(68, 52, 146, 0.16)',
    accentRgb: '142, 104, 218',
    accentBrightRgb: '166, 128, 242',
    inkRgb: '236, 232, 246',
    ink2Rgb: '192, 184, 218',
    inkMutedRgb: '130, 122, 158',
    inkDimRgb: '92, 86, 116',
    hex: '#A680F2',
    glowRgb: '134, 88, 224',
  },
  c: {
    key: 'c',
    canvasRgb: '7, 10, 15',
    surfaceRgb: '12, 16, 24',
    cardRgb: '18, 24, 36',
    elevatedRgb: '26, 35, 52',
    orb1Rgb: '82, 132, 196',
    orb2Rgb: '118, 142, 172',
    washTopRgba: 'rgba(62, 108, 164, 0.32)',
    washMidRgba: 'rgba(42, 72, 110, 0.15)',
    accentRgb: '104, 148, 202',
    accentBrightRgb: '128, 174, 228',
    inkRgb: '232, 237, 243',
    ink2Rgb: '180, 192, 208',
    inkMutedRgb: '118, 132, 150',
    inkDimRgb: '82, 94, 110',
    hex: '#80AEE4',
    glowRgb: '82, 132, 196',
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
  hex: '#EFE4DC',
  deepHex: '#D7BAA6',
  glowRgb: '204, 118, 66',
  foreground: '#0E0B04',
  maroonHex: '#EF3900',
  maroonBright: '#926049',
  maroonForeground: '#0E0B04',
  maroonSoft: 'rgba(146, 96, 73, 0.16)',
  maroonBorder: 'rgba(146, 96, 73, 0.34)',
  maroonGlowRgb: '146, 96, 73',
  tintSoft: 'rgba(239, 217, 202, 0.08)',
  tintMedium: 'rgba(239, 217, 202, 0.16)',
  tintStrong: 'rgba(239, 217, 202, 0.42)',
  borderTint: 'rgba(146, 96, 73, 0.28)',
  panelWash: '#1C150F',
  glassSurface: '#1C150F',
  pillGradient: '#241C0F',
  rimGradient: '#3A2A1D',
};

export function getTrackAccentTokens(
  _accentHex?: string,
  _glowRgb?: string
): TrackAccentTokens {
  return STUDIO_UNIFIED_ACCENT;
}
