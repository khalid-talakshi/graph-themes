"""
Devosfera Plotly Theme
Provides utilities for applying the Devosfera theme to Plotly plots
"""

from typing import Optional, List, Dict, Any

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


def get_template(
    colors: Optional[List[str]] = None,
    color_scale: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Get a Plotly template with Devosfera theme

    Args:
        colors: Custom list of colors
        color_scale: Predefined color scale ('ordinal', 'sequential', 'diverging')

    Returns:
        Plotly template dictionary

    Example:
        >>> import plotly.graph_objects as go
        >>> template = get_template()
        >>> fig = go.Figure(template=template)
    """
    # Determine colors to use
    if colors:
        chart_colors = colors
    elif color_scale:
        chart_colors = _get_color_scale(color_scale)
    else:
        chart_colors = COLORS['chart']

    return {
        'layout': {
            'paper_bgcolor': COLORS['neutral']['background'],
            'plot_bgcolor': COLORS['neutral']['background'],
            'font': {
                'color': COLORS['neutral']['light_gray'],
                'family': 'monospace',
                'size': 12,
            },
            'title': {
                'font': {
                    'color': COLORS['neutral']['light_gray'],
                    'size': 16,
                },
            },
            'xaxis': {
                'gridcolor': COLORS['neutral']['dark_gray'],
                'gridwidth': 0.5,
                'zeroline': False,
                'showline': True,
                'linewidth': 1,
                'linecolor': COLORS['neutral']['dark_gray'],
                'tickcolor': COLORS['neutral']['gray'],
                'tickfont': {
                    'color': COLORS['neutral']['gray'],
                    'size': 11,
                },
            },
            'yaxis': {
                'gridcolor': COLORS['neutral']['dark_gray'],
                'gridwidth': 0.5,
                'zeroline': False,
                'showline': True,
                'linewidth': 1,
                'linecolor': COLORS['neutral']['dark_gray'],
                'tickcolor': COLORS['neutral']['gray'],
                'tickfont': {
                    'color': COLORS['neutral']['gray'],
                    'size': 11,
                },
            },
            'legend': {
                'bgcolor': COLORS['neutral']['surface'],
                'bordercolor': COLORS['neutral']['dark_gray'],
                'borderwidth': 1,
                'font': {
                    'color': COLORS['neutral']['light_gray'],
                    'size': 11,
                },
            },
            'coloraxis': {
                'colorscale': _get_colorscale('sequential'),
            },
        },
        'data': {
            'scatter': [
                {
                    'marker': {
                        'color': chart_colors[i % len(chart_colors)],
                    },
                }
                for i in range(len(chart_colors))
            ],
            'bar': [
                {
                    'marker': {
                        'color': chart_colors[i % len(chart_colors)],
                    },
                }
                for i in range(len(chart_colors))
            ],
            'box': [
                {
                    'marker': {
                        'color': chart_colors[i % len(chart_colors)],
                    },
                }
                for i in range(len(chart_colors))
            ],
            'line': [
                {
                    'line': {
                        'color': chart_colors[i % len(chart_colors)],
                    },
                }
                for i in range(len(chart_colors))
            ],
        },
    }


def _get_color_scale(scale: str) -> List[str]:
    """Get a predefined color scale"""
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


def _get_colorscale(scale: str) -> List[List[Any]]:
    """Get a Plotly colorscale"""
    colors = _get_color_scale(scale)
    n = len(colors)
    return [[i / (n - 1), color] for i, color in enumerate(colors)]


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
    return _get_color_scale(scale)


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


def apply_theme(fig: Any, colors: Optional[List[str]] = None) -> Any:
    """
    Apply theme to an existing Plotly figure

    Args:
        fig: Plotly figure object
        colors: Custom colors to use

    Returns:
        Updated figure

    Example:
        >>> import plotly.graph_objects as go
        >>> fig = go.Figure(...)
        >>> fig = apply_theme(fig)
    """
    template = get_template(colors=colors)
    fig.update_layout(**template['layout'])
    return fig
