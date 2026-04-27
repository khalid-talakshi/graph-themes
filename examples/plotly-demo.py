"""
Plotly Demo - Devosfera Theme
Shows how to use the Devosfera theme with Plotly
"""

import plotly.graph_objects as go
import plotly.express as px
import numpy as np
import pandas as pd
import sys
from pathlib import Path

# Add themes to path
sys.path.insert(0, str(Path(__file__).parent.parent))

from themes.devosfera.plotly.theme import get_template, apply_theme, get_colors


def demo_line_chart():
    """Line chart example"""
    template = get_template()

    x = np.linspace(0, 10, 100)
    y1 = np.sin(x)
    y2 = np.cos(x)
    y3 = np.sin(x) * np.cos(x)

    fig = go.Figure(template=template)

    fig.add_trace(
        go.Scatter(
            x=x,
            y=y1,
            mode='lines',
            name='sin(x)',
            line=dict(width=2),
        )
    )

    fig.add_trace(
        go.Scatter(
            x=x,
            y=y2,
            mode='lines',
            name='cos(x)',
            line=dict(width=2),
        )
    )

    fig.add_trace(
        go.Scatter(
            x=x,
            y=y3,
            mode='lines',
            name='sin(x)cos(x)',
            line=dict(width=2),
        )
    )

    fig.update_layout(
        title='Line Chart with Devosfera Theme',
        xaxis_title='X Axis',
        yaxis_title='Y Axis',
        hovermode='x unified',
    )

    fig.show()


def demo_bar_chart():
    """Bar chart example"""
    template = get_template()

    categories = ['A', 'B', 'C', 'D', 'E', 'F']
    values = [30, 50, 40, 60, 55, 70]

    fig = go.Figure(template=template)

    fig.add_trace(
        go.Bar(
            x=categories,
            y=values,
            name='Values',
        )
    )

    fig.update_layout(
        title='Bar Chart with Devosfera Theme',
        xaxis_title='Categories',
        yaxis_title='Values',
    )

    fig.show()


def demo_scatter_chart():
    """Scatter chart example"""
    template = get_template()

    np.random.seed(42)
    x = np.random.randn(100)
    y = np.random.randn(100)
    colors_array = np.random.randint(0, 5, 100)

    fig = go.Figure(template=template)

    fig.add_trace(
        go.Scatter(
            x=x,
            y=y,
            mode='markers',
            marker=dict(
                size=10,
                color=colors_array,
                colorscale='Viridis',
                showscale=True,
            ),
        )
    )

    fig.update_layout(
        title='Scatter Chart with Devosfera Theme',
        xaxis_title='X Axis',
        yaxis_title='Y Axis',
    )

    fig.show()


def demo_box_plot():
    """Box plot example"""
    template = get_template()

    np.random.seed(42)
    data = {
        'Group A': np.random.normal(100, 15, 100),
        'Group B': np.random.normal(110, 20, 100),
        'Group C': np.random.normal(95, 10, 100),
    }

    fig = go.Figure(template=template)

    for group, values in data.items():
        fig.add_trace(go.Box(y=values, name=group))

    fig.update_layout(
        title='Box Plot with Devosfera Theme',
        yaxis_title='Values',
    )

    fig.show()


def demo_histogram():
    """Histogram example"""
    template = get_template()

    data = np.random.normal(100, 15, 1000)

    fig = go.Figure(template=template)

    fig.add_trace(
        go.Histogram(
            x=data,
            nbinsx=30,
            name='Distribution',
        )
    )

    fig.update_layout(
        title='Histogram with Devosfera Theme',
        xaxis_title='Values',
        yaxis_title='Frequency',
    )

    fig.show()


def demo_custom_colors():
    """Example with custom colors"""
    custom_colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7']
    template = get_template(colors=custom_colors)

    x = np.linspace(0, 10, 100)

    fig = go.Figure(template=template)

    for i in range(5):
        y = np.sin(x + i)
        fig.add_trace(
            go.Scatter(
                x=x,
                y=y,
                mode='lines',
                name=f'Series {i+1}',
                line=dict(width=2),
            )
        )

    fig.update_layout(
        title='Line Chart with Custom Colors',
        xaxis_title='X Axis',
        yaxis_title='Y Axis',
    )

    fig.show()


def demo_subplots():
    """Subplots example"""
    from plotly.subplots import make_subplots

    template = get_template()

    fig = make_subplots(
        rows=2,
        cols=2,
        subplot_titles=('Line Chart', 'Bar Chart', 'Scatter Chart', 'Histogram'),
    )

    # Line chart
    x = np.linspace(0, 10, 100)
    fig.add_trace(
        go.Scatter(x=x, y=np.sin(x), mode='lines', name='sin(x)'),
        row=1,
        col=1,
    )

    # Bar chart
    fig.add_trace(
        go.Bar(x=['A', 'B', 'C', 'D'], y=[30, 50, 40, 60], name='Values'),
        row=1,
        col=2,
    )

    # Scatter chart
    np.random.seed(42)
    fig.add_trace(
        go.Scatter(
            x=np.random.randn(50),
            y=np.random.randn(50),
            mode='markers',
            name='Points',
        ),
        row=2,
        col=1,
    )

    # Histogram
    fig.add_trace(
        go.Histogram(x=np.random.normal(100, 15, 1000), nbinsx=30, name='Distribution'),
        row=2,
        col=2,
    )

    fig.update_layout(
        template=template['layout'],
        title_text='Plotly Subplots with Devosfera Theme',
        height=800,
    )

    fig.show()


if __name__ == '__main__':
    print('Running Plotly demos...')
    print('1. Line Chart')
    demo_line_chart()

    print('2. Bar Chart')
    demo_bar_chart()

    print('3. Scatter Chart')
    demo_scatter_chart()

    print('4. Box Plot')
    demo_box_plot()

    print('5. Histogram')
    demo_histogram()

    print('6. Custom Colors')
    demo_custom_colors()

    print('7. Subplots')
    demo_subplots()

    print('All demos completed!')
