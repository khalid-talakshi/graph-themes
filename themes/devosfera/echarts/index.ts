/**
 * ECharts theme for Devosfera
 * Provides a complete theme configuration matching the Devosfera design system
 */

import type { EChartsOption } from 'echarts';
import { applyColorOverrides, getPalette } from '../../core/utils';
import type { ColorOverrides } from '../../core/types';

export interface EChartsThemeOptions {
  colorOverrides?: ColorOverrides;
  fontSize?: number;
  fontFamily?: string;
}

/**
 * Get the Devosfera ECharts theme configuration
 */
export function getEChartsTheme(options?: EChartsThemeOptions): EChartsOption {
  const palette = getPalette();
  const colors = applyColorOverrides(palette.chart.colors, options?.colorOverrides);
  const fontSize = options?.fontSize || 12;
  const fontFamily = options?.fontFamily || "'Cascadia Code', monospace";

  return {
    color: colors,
    backgroundColor: palette.neutral.background,
    textStyle: {
      color: palette.neutral.lightGray,
      fontFamily,
      fontSize,
    },
    title: {
      textStyle: {
        color: palette.neutral.lightGray,
        fontSize: fontSize + 4,
        fontWeight: 600,
      },
      subtextStyle: {
        color: palette.semantic.textSecondary,
      },
    },
    line: {
      itemStyle: {
        borderWidth: 1,
      },
      lineStyle: {
        width: 2,
      },
      symbolSize: 4,
      smooth: true,
    },
    radar: {
      itemStyle: {
        borderWidth: 1,
      },
      lineStyle: {
        width: 2,
      },
      symbolSize: 4,
      smooth: true,
    },
    bar: {
      itemStyle: {
        barBorderRadius: 0,
        barBorderWidth: 0,
      },
    },
    pie: {
      itemStyle: {
        borderRadius: 0,
        borderWidth: 0,
      },
    },
    scatter: {
      itemStyle: {
        borderWidth: 0,
        borderColor: palette.semantic.border,
      },
    },
    boxplot: {
      itemStyle: {
        borderWidth: 1,
        borderColor: palette.semantic.border,
      },
    },
    parallel: {
      itemStyle: {
        borderWidth: 0,
        borderColor: palette.semantic.border,
      },
    },
    sankey: {
      itemStyle: {
        borderRadius: 0,
        borderWidth: 0,
      },
    },
    funnel: {
      itemStyle: {
        borderRadius: 0,
        borderWidth: 0,
      },
    },
    gauge: {
      itemStyle: {
        borderRadius: 0,
        borderWidth: 0,
      },
    },
    candlestick: {
      itemStyle: {
        color: colors[0],
        color0: colors[1],
        borderColor: colors[0],
        borderColor0: colors[1],
      },
    },
    graph: {
      itemStyle: {
        borderWidth: 0,
        borderColor: palette.semantic.border,
      },
      lineStyle: {
        width: 1,
        color: palette.semantic.border,
      },
      symbolSize: 4,
      smooth: true,
      color: colors,
      label: {
        color: palette.neutral.lightGray,
      },
    },
    map: {
      itemStyle: {
        areaColor: palette.neutral.muted,
        borderColor: palette.semantic.border,
        borderWidth: 0.5,
      },
      label: {
        color: palette.neutral.lightGray,
      },
      emphasis: {
        itemStyle: {
          areaColor: palette.primary.blue,
          borderColor: palette.primary.blueBright,
          borderWidth: 1,
        },
        label: {
          color: palette.neutral.white,
        },
      },
    },
    geo: {
      itemStyle: {
        areaColor: palette.neutral.muted,
        borderColor: palette.semantic.border,
        borderWidth: 0.5,
      },
      label: {
        color: palette.neutral.lightGray,
      },
      emphasis: {
        itemStyle: {
          areaColor: palette.primary.blue,
          borderColor: palette.primary.blueBright,
          borderWidth: 1,
        },
        label: {
          color: palette.neutral.white,
        },
      },
    },
    categoryAxis: {
      axisLine: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisLabel: {
        show: true,
        color: palette.semantic.textSecondary,
      },
      splitLine: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      splitArea: {
        show: false,
        areaStyle: {
          color: [palette.neutral.muted],
        },
      },
    },
    valueAxis: {
      axisLine: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisTick: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisLabel: {
        show: true,
        color: palette.semantic.textSecondary,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      splitArea: {
        show: false,
        areaStyle: {
          color: [palette.neutral.muted],
        },
      },
    },
    logAxis: {
      axisLine: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisTick: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisLabel: {
        show: true,
        color: palette.semantic.textSecondary,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      splitArea: {
        show: false,
        areaStyle: {
          color: [palette.neutral.muted],
        },
      },
    },
    timeAxis: {
      axisLine: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisTick: {
        show: true,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      axisLabel: {
        show: true,
        color: palette.semantic.textSecondary,
      },
      splitLine: {
        show: false,
        lineStyle: {
          color: palette.semantic.border,
        },
      },
      splitArea: {
        show: false,
        areaStyle: {
          color: [palette.neutral.muted],
        },
      },
    },
    toolbox: {
      iconStyle: {
        borderColor: palette.semantic.textSecondary,
      },
      emphasis: {
        iconStyle: {
          borderColor: palette.neutral.lightGray,
        },
      },
    },
    legend: {
      textStyle: {
        color: palette.neutral.lightGray,
      },
    },
    tooltip: {
      axisPointer: {
        lineStyle: {
          color: palette.semantic.border,
          width: 1,
        },
        crossStyle: {
          color: palette.semantic.border,
          width: 1,
        },
      },
      backgroundColor: palette.neutral.surface,
      borderColor: palette.semantic.border,
      textStyle: {
        color: palette.neutral.lightGray,
      },
    },
    timeline: {
      lineStyle: {
        color: palette.semantic.border,
        width: 1,
      },
      itemStyle: {
        color: colors[0],
        borderWidth: 1,
      },
      controlStyle: {
        color: palette.neutral.lightGray,
        borderColor: palette.semantic.border,
        borderWidth: 0.5,
      },
      checkpointStyle: {
        color: colors[0],
        borderColor: palette.primary.blue,
      },
      label: {
        color: palette.neutral.lightGray,
      },
      emphasis: {
        itemStyle: {
          color: colors[0],
        },
        controlStyle: {
          color: palette.neutral.lightGray,
          borderColor: palette.semantic.border,
          borderWidth: 0.5,
        },
        label: {
          color: palette.neutral.lightGray,
        },
      },
    },
    visualMap: {
      textStyle: {
        color: palette.neutral.lightGray,
      },
    },
    dataZoom: {
      backgroundColor: 'rgba(0,0,0,0)',
      dataBackgroundColor: palette.neutral.muted,
      fillerColor: 'rgba(167, 183, 204, 0.1)',
      handleColor: palette.primary.blue,
      handleSize: '100%',
      textStyle: {
        color: palette.neutral.lightGray,
      },
    },
    markPoint: {
      label: {
        color: palette.neutral.lightGray,
      },
    },
  };
}

/**
 * Register the Devosfera theme with ECharts
 */
export function registerDevosferaTheme(echarts: any, options?: EChartsThemeOptions): void {
  echarts.registerTheme('devosfera', getEChartsTheme(options));
}
