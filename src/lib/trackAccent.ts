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

// Warm Espresso Umber (#0E0B04 / #1C150F / #241C0F), Roasted Chestnut (#926049), Cadmium Hue (#EF3900), and Parchment (#EFD9CA) — zero pure white
export const STUDIO_UNIFIED_ACCENT: TrackAccentTokens = {
  hex: '#EFD9CA',
  deepHex: '#D7BAA6',
  glowRgb: '239, 57, 0',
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
