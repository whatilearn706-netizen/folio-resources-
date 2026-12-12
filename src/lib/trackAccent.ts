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

// Glossy Raven Black (#040406 / #0B0B0F) & Pure White / Silver Studio Theme
export const STUDIO_UNIFIED_ACCENT: TrackAccentTokens = {
  hex: '#F5F6F8',
  deepHex: '#FFFFFF',
  glowRgb: '255, 255, 255',
  foreground: '#040406',
  maroonHex: '#FFFFFF',
  maroonBright: '#D4D8DF',
  maroonForeground: '#040406',
  maroonSoft: 'rgba(255, 255, 255, 0.08)',
  maroonBorder: 'rgba(255, 255, 255, 0.22)',
  maroonGlowRgb: '255, 255, 255',
  tintSoft: 'rgba(255, 255, 255, 0.08)',
  tintMedium: 'rgba(255, 255, 255, 0.16)',
  tintStrong: 'rgba(255, 255, 255, 0.45)',
  borderTint: 'rgba(255, 255, 255, 0.2)',
  panelWash: '#0B0B0F',
  glassSurface: '#0B0B0F',
  pillGradient: '#14141A',
  rimGradient: '#1E1E26',
};

export function getTrackAccentTokens(
  _accentHex?: string,
  _glowRgb?: string
): TrackAccentTokens {
  return STUDIO_UNIFIED_ACCENT;
}
