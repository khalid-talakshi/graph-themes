/**
 * ECharts Demo - Devosfera Theme
 * Shows how to use the Devosfera theme with ECharts in React
 */

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { useTheme } from '../themes/devosfera/echarts/useTheme';
import { getEChartsTheme } from '../themes/devosfera/echarts';

export function EChartsDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  // Example 1: Using the hook with default colors
  const defaultTheme = useTheme();

  // Example 2: Using custom colors
  const customTheme = useTheme({
    colorOverrides: {
      color1: '#ff6b6b',
      color2: '#4ecdc4',
      color3: '#45b7d1',
    },
  });

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize chart
    if (!chartRef.current) {
      chartRef.current = echarts.init(containerRef.current);
    }

    const chart = chartRef.current;

    // Chart configuration
    const option: echarts.EChartsOption = {
      ...defaultTheme,
      title: {
        text: 'ECharts with Devosfera Theme',
        subtext: 'Line Chart Example',
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        data: ['Series 1', 'Series 2', 'Series 3'],
      },
      xAxis: {
        type: 'category',
        data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Series 1',
          type: 'line',
          data: [120, 132, 101, 134, 90, 230],
          smooth: true,
        },
        {
          name: 'Series 2',
          type: 'line',
          data: [220, 182, 191, 234, 290, 330],
          smooth: true,
        },
        {
          name: 'Series 3',
          type: 'line',
          data: [150, 232, 201, 154, 190, 330],
          smooth: true,
        },
      ],
    };

    chart.setOption(option);

    // Handle resize
    const handleResize = () => {
      chart.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [defaultTheme]);

  return (
    <div style={{ width: '100%', height: '600px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}

// Example: Bar Chart
export function EChartsBarDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const theme = useTheme();

  useEffect(() => {
    if (!containerRef.current) return;

    if (!chartRef.current) {
      chartRef.current = echarts.init(containerRef.current);
    }

    const chart = chartRef.current;

    const option: echarts.EChartsOption = {
      ...theme,
      title: {
        text: 'Bar Chart with Devosfera Theme',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      xAxis: {
        type: 'category',
        data: ['A', 'B', 'C', 'D', 'E', 'F'],
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Values',
          type: 'bar',
          data: [120, 200, 150, 80, 70, 110],
          itemStyle: {
            borderRadius: [8, 8, 0, 0],
          },
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => {
      chart.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <div style={{ width: '100%', height: '400px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}

// Example: Scatter Chart with Custom Colors
export function EChartsScatterDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  const customTheme = useTheme({
    colorOverrides: {
      color1: '#ff6b6b',
      color2: '#4ecdc4',
      color3: '#45b7d1',
      color4: '#96ceb4',
      color5: '#ffeaa7',
    },
  });

  useEffect(() => {
    if (!containerRef.current) return;

    if (!chartRef.current) {
      chartRef.current = echarts.init(containerRef.current);
    }

    const chart = chartRef.current;

    const option: echarts.EChartsOption = {
      ...customTheme,
      title: {
        text: 'Scatter Chart with Custom Colors',
      },
      tooltip: {
        trigger: 'item',
      },
      xAxis: {
        type: 'value',
        scale: true,
      },
      yAxis: {
        type: 'value',
        scale: true,
      },
      series: [
        {
          name: 'Group A',
          type: 'scatter',
          data: [
            [10, 20],
            [20, 30],
            [30, 40],
          ],
          symbolSize: 8,
        },
        {
          name: 'Group B',
          type: 'scatter',
          data: [
            [15, 25],
            [25, 35],
            [35, 45],
          ],
          symbolSize: 8,
        },
      ],
    };

    chart.setOption(option);

    const handleResize = () => {
      chart.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [customTheme]);

  return (
    <div style={{ width: '100%', height: '400px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
