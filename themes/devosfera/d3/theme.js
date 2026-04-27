/**
 * D3 Theme JavaScript Utilities for Devosfera
 * Provides D3 scale functions and utilities
 */

import * as d3 from 'd3';
import theme from './theme.json';

/**
 * Create an ordinal color scale
 * @returns {d3.ScaleOrdinal} D3 ordinal scale with Devosfera colors
 */
export function colorScaleOrdinal() {
  return d3.scaleOrdinal().range(theme.scales.ordinal);
}

/**
 * Create a sequential color scale
 * @returns {d3.ScaleLinear} D3 linear scale with sequential colors
 */
export function colorScaleSequential() {
  return d3
    .scaleLinear()
    .domain([0, theme.scales.sequential.length - 1])
    .range(theme.scales.sequential);
}

/**
 * Create a diverging color scale
 * @returns {d3.ScaleLinear} D3 linear scale with diverging colors
 */
export function colorScaleDiverging() {
  return d3
    .scaleLinear()
    .domain([0, theme.scales.diverging.length - 1])
    .range(theme.scales.diverging);
}

/**
 * Get a specific color from the palette
 * @param {number} index - Color index (0-7 for ordinal scale)
 * @returns {string} Hex color code
 */
export function getColor(index) {
  return theme.scales.ordinal[index % theme.scales.ordinal.length];
}

/**
 * Get all colors from a scale
 * @param {string} scale - Scale name: 'ordinal', 'sequential', 'diverging', 'categorical'
 * @returns {string[]} Array of hex color codes
 */
export function getColors(scale = 'ordinal') {
  return theme.scales[scale] || theme.scales.ordinal;
}

/**
 * Apply theme styling to an SVG element
 * @param {d3.Selection} selection - D3 selection
 */
export function applySvgTheme(selection) {
  selection.style('background-color', theme.background);
}

/**
 * Apply axis styling
 * @param {d3.Selection} selection - D3 axis selection
 */
export function applyAxisTheme(selection) {
  selection
    .style('color', theme.text.secondary)
    .selectAll('text')
    .style('fill', theme.text.secondary)
    .style('font-size', '12px');

  selection
    .selectAll('line')
    .style('stroke', theme.grid)
    .style('stroke-width', '1px');
}

/**
 * Apply grid styling
 * @param {d3.Selection} selection - D3 grid selection
 */
export function applyGridTheme(selection) {
  selection
    .style('stroke', theme.grid)
    .style('stroke-opacity', 0.1)
    .style('stroke-dasharray', '4,4');
}

/**
 * Apply tooltip styling
 * @param {d3.Selection} selection - D3 tooltip selection
 */
export function applyTooltipTheme(selection) {
  selection
    .style('background-color', theme.colors.neutral.surface)
    .style('border', `1px solid ${theme.colors.neutral.darkGray}`)
    .style('color', theme.text.primary)
    .style('padding', '8px')
    .style('border-radius', '4px')
    .style('box-shadow', '0 2px 8px rgba(0, 0, 0, 0.3)');
}

/**
 * Apply legend styling
 * @param {d3.Selection} selection - D3 legend selection
 */
export function applyLegendTheme(selection) {
  selection.style('color', theme.text.primary);

  selection
    .selectAll('.legend-item')
    .style('display', 'flex')
    .style('align-items', 'center')
    .style('margin', '4px 0');

  selection
    .selectAll('.legend-color')
    .style('width', '12px')
    .style('height', '12px')
    .style('margin-right', '8px')
    .style('border-radius', '2px');
}

/**
 * Get theme colors object
 * @returns {object} Theme colors
 */
export function getTheme() {
  return theme;
}

/**
 * Get background color
 * @returns {string} Background hex color
 */
export function getBackgroundColor() {
  return theme.background;
}

/**
 * Get foreground color
 * @returns {string} Foreground hex color
 */
export function getForegroundColor() {
  return theme.foreground;
}

/**
 * Get accent color
 * @returns {string} Accent hex color
 */
export function getAccentColor() {
  return theme.accent;
}

/**
 * Create a complete D3 chart theme configuration
 * @returns {object} Theme configuration object
 */
export function getChartTheme() {
  return {
    colors: theme.scales.ordinal,
    background: theme.background,
    foreground: theme.foreground,
    grid: theme.grid,
    accent: theme.accent,
    text: theme.text,
    scales: {
      ordinal: colorScaleOrdinal(),
      sequential: colorScaleSequential(),
      diverging: colorScaleDiverging(),
    },
  };
}
