"""
Matplotlib Demo - Devosfera Theme
Shows how to use the Devosfera theme with Matplotlib
"""

import matplotlib.pyplot as plt
import numpy as np
import sys
from pathlib import Path

# Add themes to path
sys.path.insert(0, str(Path(__file__).parent.parent))

from themes.devosfera.matplotlib.theme import apply_theme, get_colors


def demo_line_chart():
    """Line chart example"""
    apply_theme()

    x = np.linspace(0, 10, 100)
    y1 = np.sin(x)
    y2 = np.cos(x)
    y3 = np.sin(x) * np.cos(x)

    plt.figure(figsize=(10, 6))
    plt.plot(x, y1, label='sin(x)', linewidth=2)
    plt.plot(x, y2, label='cos(x)', linewidth=2)
    plt.plot(x, y3, label='sin(x)cos(x)', linewidth=2)

    plt.title('Line Chart with Devosfera Theme')
    plt.xlabel('X Axis')
    plt.ylabel('Y Axis')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig('matplotlib_line_chart.png', dpi=150, facecolor='#111111')
    plt.show()


def demo_bar_chart():
    """Bar chart example"""
    apply_theme()

    categories = ['A', 'B', 'C', 'D', 'E', 'F']
    values = [30, 50, 40, 60, 55, 70]

    plt.figure(figsize=(10, 6))
    bars = plt.bar(categories, values)

    # Color bars with theme colors
    colors = get_colors('ordinal')
    for bar, color in zip(bars, colors):
        bar.set_color(color)

    plt.title('Bar Chart with Devosfera Theme')
    plt.xlabel('Categories')
    plt.ylabel('Values')
    plt.grid(True, alpha=0.3, axis='y')
    plt.tight_layout()
    plt.savefig('matplotlib_bar_chart.png', dpi=150, facecolor='#111111')
    plt.show()


def demo_scatter_chart():
    """Scatter chart example"""
    apply_theme()

    np.random.seed(42)
    x = np.random.randn(100)
    y = np.random.randn(100)
    colors_array = np.random.randint(0, 5, 100)

    plt.figure(figsize=(10, 6))
    scatter = plt.scatter(x, y, c=colors_array, s=100, alpha=0.6, cmap='viridis')

    plt.title('Scatter Chart with Devosfera Theme')
    plt.xlabel('X Axis')
    plt.ylabel('Y Axis')
    plt.colorbar(scatter, label='Category')
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig('matplotlib_scatter_chart.png', dpi=150, facecolor='#111111')
    plt.show()


def demo_histogram():
    """Histogram example"""
    apply_theme()

    data = np.random.normal(100, 15, 1000)

    plt.figure(figsize=(10, 6))
    plt.hist(data, bins=30, edgecolor='black', alpha=0.7)

    plt.title('Histogram with Devosfera Theme')
    plt.xlabel('Values')
    plt.ylabel('Frequency')
    plt.grid(True, alpha=0.3, axis='y')
    plt.tight_layout()
    plt.savefig('matplotlib_histogram.png', dpi=150, facecolor='#111111')
    plt.show()


def demo_custom_colors():
    """Example with custom colors"""
    custom_colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7']
    apply_theme(colors=custom_colors)

    x = np.linspace(0, 10, 100)

    plt.figure(figsize=(10, 6))
    for i in range(5):
        y = np.sin(x + i)
        plt.plot(x, y, label=f'Series {i+1}', linewidth=2)

    plt.title('Line Chart with Custom Colors')
    plt.xlabel('X Axis')
    plt.ylabel('Y Axis')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.tight_layout()
    plt.savefig('matplotlib_custom_colors.png', dpi=150, facecolor='#111111')
    plt.show()


def demo_subplots():
    """Subplots example"""
    apply_theme()

    fig, axes = plt.subplots(2, 2, figsize=(12, 10))

    # Line chart
    x = np.linspace(0, 10, 100)
    axes[0, 0].plot(x, np.sin(x), linewidth=2)
    axes[0, 0].set_title('Line Chart')
    axes[0, 0].grid(True, alpha=0.3)

    # Bar chart
    categories = ['A', 'B', 'C', 'D']
    values = [30, 50, 40, 60]
    axes[0, 1].bar(categories, values)
    axes[0, 1].set_title('Bar Chart')
    axes[0, 1].grid(True, alpha=0.3, axis='y')

    # Scatter chart
    np.random.seed(42)
    axes[1, 0].scatter(np.random.randn(50), np.random.randn(50), s=100, alpha=0.6)
    axes[1, 0].set_title('Scatter Chart')
    axes[1, 0].grid(True, alpha=0.3)

    # Histogram
    axes[1, 1].hist(np.random.normal(100, 15, 1000), bins=30, edgecolor='black')
    axes[1, 1].set_title('Histogram')
    axes[1, 1].grid(True, alpha=0.3, axis='y')

    plt.suptitle('Matplotlib Subplots with Devosfera Theme', fontsize=16, fontweight='bold')
    plt.tight_layout()
    plt.savefig('matplotlib_subplots.png', dpi=150, facecolor='#111111')
    plt.show()


if __name__ == '__main__':
    print('Running Matplotlib demos...')
    print('1. Line Chart')
    demo_line_chart()

    print('2. Bar Chart')
    demo_bar_chart()

    print('3. Scatter Chart')
    demo_scatter_chart()

    print('4. Histogram')
    demo_histogram()

    print('5. Custom Colors')
    demo_custom_colors()

    print('6. Subplots')
    demo_subplots()

    print('All demos completed!')
