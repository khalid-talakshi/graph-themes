/**
 * Core type definitions for graph themes
 */

export interface ColorOverride {
  /** Hex color code (e.g., '#3b82f6') */
  hex?: string;
  /** Index in predefined color scale */
  scaleIndex?: number;
  /** Named color from palette */
  named?: string;
}

export interface ColorOverrides {
  [key: string]: string | ColorOverride;
}

export interface ThemeConfig {
  name: string;
  description: string;
  colors: {
    primary: Record<string, string>;
    neutral: Record<string, string>;
    semantic: Record<string, string>;
    chart: {
      colors: string[];
      sequential: string[];
      diverging: string[];
    };
    gradients: Record<string, string>;
  };
}

export interface ChartTheme {
  colors: string[];
  backgroundColor: string;
  textColor: string;
  gridColor: string;
  borderColor: string;
}
