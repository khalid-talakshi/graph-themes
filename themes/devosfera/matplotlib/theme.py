"""
Devosfera Matplotlib Theme
Provides utilities for applying the Devosfera theme to Matplotlib plots
"""

import matplotlib.pyplot as plt
import matplotlib as mpl
from pathlib import Path
from typing import Optional, List, Union

# Color palette
COLORS = {
    'primary': {
        'blue': '#3b82f6',
        'blue_bright': '#60a5fa',
        'purple': '#a855f7',
    },
    'neutral': {
        'white': '#ffffff',
        'light_gray': '#f5f5f5',
        'gray': '#888888',
        'dark_gray': '#333333',
        'background': '#111111',
        'surface': '#1a1a1a',
        'muted': '#1f1f1f',
    },
    'chart': [
        '#3b82f6',
        '#a855f7',
        '#60a5fa',
        '#ec4899',
        '#f59e0b',
        '#10b981',
        '#06b6d4',
        '#8b5cf6',
    ],
}


def apply_theme(
    style: str = 'dark',
    color_scale: Optional[str] = None,
    colors: Optional[List[str]] = None,
) -> None:
    """
    Apply the Devosfera theme to Matplotlib

    Args:
        style: Theme style ('dark' is currently supported)
        color_scale: Predefined color scale ('ordinal', 'sequential', 'diverging')
        colors: Custom list of colors to use

    Example:
        >>> apply_theme()
        >>> plt.plot([1, 2, 3], [1, 4, 9])
        >>> plt.show()
    """
    # Load the style file
    style_path = Path(__file__).parent / 'devosfera.mplstyle'
    if style_path.exists():
        plt.style.use(str(style_path))
    else:
        # Fallback to manual configuration
        _apply_manual_theme()

    # Apply custom colors if provided
    if colors:
        _set_colors(colors)
    elif color_scale:
        _apply_color_scale(color_scale)


def _apply_manual_theme() -> None:
    """Apply theme settings manually"""
    mpl.rcParams['figure.facecolor'] = COLORS['neutral']['background']
    mpl.rcParams['figure.edgecolor'] = COLORS['neutral']['dark_gray']
    mpl.rcParams['axes.facecolor'] = COLORS['neutral']['background']
    mpl.rcParams['axes.edgecolor'] = COLORS['neutral']['dark_gray']
    mpl.rcParams['axes.labelcolor'] = COLORS['neutral']['light_gray']
    mpl.rcParams['text.color'] = COLORS['neutral']['light_gray']
    mpl.rcParams['xtick.color'] = COLORS['neutral']['gray']
    mpl.rcParams['ytick.color'] = COLORS['neutral']['gray']
    mpl.rcParams['grid.color'] = COLORS['neutral']['dark_gray']
    mpl.rcParams['legend.facecolor'] = COLORS['neutral']['surface']
    mpl.rcParams['legend.edgecolor'] = COLORS['neutral']['dark_gray']
    mpl.rcParams['axes.prop_cycle'] = mpl.cycler(
        'color', COLORS['chart']
    )


def _set_colors(colors: List[str]) -> None:
    """Set custom colors"""
    mpl.rcParams['axes.prop_cycle'] = mpl.cycler('color', colors)


def _apply_color_scale(scale: str) -> None:
    """Apply a predefined color scale"""
    scales = {
        'ordinal': COLORS['chart'],
        'sequential': [
            '#3b82f6',
            '#2563eb',
            '#1d4ed8',
            '#1e40af',
            '#1e3a8a',
        ],
        'diverging': [
            '#ec4899',
            '#f472b6',
            '#f5f5f5',
            '#60a5fa',
            '#3b82f6',
        ],
    }

    if scale in scales:
        _set_colors(scales[scale])


def get_colors(
    scale: str = 'ordinal',
    custom: Optional[List[str]] = None,
) -> List[str]:
    """
    Get a list of colors

    Args:
        scale: Color scale ('ordinal', 'sequential', 'diverging')
        custom: Custom colors to use instead

    Returns:
        List of hex color codes
    """
    if custom:
        return custom

    scales = {
        'ordinal': COLORS['chart'],
        'sequential': [
            '#3b82f6',
            '#2563eb',
            '#1d4ed8',
            '#1e40af',
            '#1e3a8a',
        ],
        'diverging': [
            '#ec4899',
            '#f472b6',
            '#f5f5f5',
            '#60a5fa',
            '#3b82f6',
        ],
    }

    return scales.get(scale, COLORS['chart'])


def get_color(index: int, scale: str = 'ordinal') -> str:
    """
    Get a specific color

    Args:
        index: Color index
        scale: Color scale

    Returns:
        Hex color code
    """
    colors = get_colors(scale)
    return colors[index % len(colors)]


def get_palette() -> dict:
    """Get the complete color palette"""
    return COLORS


def reset_theme() -> None:
    """Reset to Matplotlib defaults"""
    mpl.rcdefaults()
