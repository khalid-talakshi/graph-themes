/**
 * Utility functions for color manipulation and theme generation
 */

import type { ColorOverride, ColorOverrides, ThemeConfig } from './types';
import colorPalette from './colors.json';

/**
 * Resolve a color override to a hex color code
 */
export function resolveColor(
  override: string | ColorOverride,
  palette: ThemeConfig['colors']['chart']
): string {
  if (typeof override === 'string') {
    return override;
  }

  if (override.hex) {
    return override.hex;
  }

  if (override.scaleIndex !== undefined) {
    return palette.colors[override.scaleIndex] || palette.colors[0];
  }

  if (override.named) {
    return (colorPalette.chart.colors as Record<string, string>)[override.named] ||
      palette.colors[0];
  }

  return palette.colors[0];
}

/**
 * Apply color overrides to a color array
 */
export function applyColorOverrides(
  baseColors: string[],
  overrides?: ColorOverrides
): string[] {
  if (!overrides) {
    return baseColors;
  }

  return baseColors.map((color, index) => {
    const key = `color${index + 1}`;
    if (key in overrides) {
      return resolveColor(overrides[key], colorPalette.chart);
    }
    return color;
  });
}

/**
 * Validate hex color code
 */
export function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Convert hex to RGB
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b].map((x) => {
    const hex = x.toString(16);
    return hex.length === 1 ? `0${hex}` : hex;
  }).join('')}`;
}

/**
 * Get luminance of a color (for contrast calculation)
 */
export function getLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0.5;

  const { r, g, b } = rgb;
  const [rs, gs, bs] = [r, g, b].map((c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 */
export function getContrastRatio(color1: string, color2: string): number {
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast meets WCAG AA standard (4.5:1 for text)
 */
export function meetsWCAGAA(color1: string, color2: string): boolean {
  return getContrastRatio(color1, color2) >= 4.5;
}

/**
 * Get the palette
 */
export function getPalette(): ThemeConfig {
  return colorPalette as ThemeConfig;
}

/**
 * Export all colors as a flat object
 */
export function getAllColors(): Record<string, string> {
  const palette = getPalette();
  return {
    ...palette.primary,
    ...palette.neutral,
    ...palette.semantic,
    ...Object.fromEntries(
      palette.chart.colors.map((color, i) => [`chart${i + 1}`, color])
    ),
  };
}
