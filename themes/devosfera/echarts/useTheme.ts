/**
 * React hook for using the Devosfera ECharts theme
 */

import { useMemo } from 'react';
import type { EChartsOption } from 'echarts';
import { getEChartsTheme } from './index';
import type { ColorOverrides } from '../../core/types';

export interface UseThemeOptions {
  colorOverrides?: ColorOverrides;
  fontSize?: number;
  fontFamily?: string;
}

/**
 * Hook to get the Devosfera ECharts theme
 *
 * @example
 * ```tsx
 * const theme = useTheme({ colorOverrides: { color1: '#ff0000' } });
 * const chart = echarts.init(ref.current, 'light');
 * chart.setOption({ ...theme, ...chartOptions });
 * ```
 */
export function useTheme(options?: UseThemeOptions): EChartsOption {
  return useMemo(() => getEChartsTheme(options), [options]);
}
