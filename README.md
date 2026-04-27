# Graph Themes

Portable, extensible graph themes for **ECharts**, **D3**, **Matplotlib**, **Plotly**, and **ggplot2**.

Create consistent, beautiful visualizations across multiple charting libraries and languages with a single, unified color palette.

## Features

✨ **Multi-Library Support**
- ECharts (JavaScript/TypeScript)
- D3 (Language Agnostic - JSON, CSS, JavaScript)
- Matplotlib (Python)
- Plotly (Python)
- ggplot2 (R)

🎨 **Unified Color Palette**
- Consistent visual identity across all libraries
- Extracted from the Devosfera blog design system
- Dark theme optimized for readability

🔧 **Color Customization**
- Override colors with hex codes
- Use predefined color scales (ordinal, sequential, diverging)
- Easy to extend with new themes

📦 **Portable**
- Copy `themes/` folder to any project
- No external dependencies required
- Works across different programming languages

📚 **Well Documented**
- Setup guides for each library
- Working examples for every library
- Clear API documentation

## Quick Start

### ECharts (React/TypeScript)

```typescript
import { useTheme } from 'graph-themes/themes/devosfera/echarts';

export function MyChart() {
  const theme = useTheme();
  const chart = echarts.init(ref.current, 'light');
  chart.setOption({ ...theme, ...chartOptions });
}
```

### D3 (JavaScript)

```javascript
import { colorScaleOrdinal } from 'graph-themes/themes/devosfera/d3/theme.js';

const colors = colorScaleOrdinal();
d3.selectAll('circle').attr('fill', (d, i) => colors(i));
```

### Matplotlib (Python)

```python
from graph_themes.matplotlib import apply_theme

apply_theme()
plt.plot([1, 2, 3], [1, 4, 9])
plt.show()
```

### Plotly (Python)

```python
from graph_themes.plotly import get_template
import plotly.graph_objects as go

template = get_template()
fig = go.Figure(template=template)
```

### ggplot2 (R)

```r
source('graph-themes/themes/devosfera/ggplot/theme.R')

ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point() +
  theme_devosfera()
```

## Installation

### Option 1: Copy to Your Project

```bash
# Clone or download the repository
git clone https://github.com/yourusername/graph-themes.git

# Copy themes folder to your project
cp -r graph-themes/themes ./your-project/
```

### Option 2: NPM (JavaScript/TypeScript)

```bash
npm install graph-themes
```

### Option 3: PyPI (Python)

```bash
pip install graph-themes
```

## Directory Structure

```
graph-themes/
├── themes/
│   ├── core/                    # Core utilities and types
│   │   ├── colors.json         # Base color palette
│   │   ├── types.ts            # TypeScript type definitions
│   │   └── utils.ts            # Utility functions
│   │
│   └── devosfera/              # Devosfera theme
│       ├── echarts/            # ECharts implementation
│       ├── d3/                 # D3 implementation (JSON, CSS, JS)
│       ├── matplotlib/         # Matplotlib implementation
│       ├── plotly/             # Plotly implementation
│       └── ggplot/             # ggplot2 implementation
│
├── docs/                        # Documentation
├── examples/                    # Working examples
└── tests/                       # Test files
```

## Color Palette

The Devosfera theme includes:

- **Primary Colors**: Blue (#3b82f6), Purple (#a855f7)
- **Neutral Colors**: White, light gray, dark gray, background
- **Chart Colors**: 8 vibrant colors optimized for data visualization
- **Sequential Scale**: Blue gradient for continuous data
- **Diverging Scale**: Pink-to-blue for diverging data

## Color Customization

### Using Hex Codes

```typescript
// ECharts
const theme = useTheme({
  colorOverrides: {
    color1: '#ff0000',
    color2: '#00ff00',
  },
});
```

```python
# Matplotlib
from graph_themes.matplotlib import apply_theme
apply_theme(colors=['#ff0000', '#00ff00', '#0000ff'])
```

### Using Color Scales

```python
# Plotly
from graph_themes.plotly import get_template
template = get_template(color_scale='sequential')
```

## Documentation

- [Getting Started](docs/getting-started.md)
- [Available Themes](docs/themes.md)
- [Supported Libraries](docs/libraries.md)
- [Color Customization](docs/color-overrides.md)
- [Adding New Themes](docs/adding-themes.md)
- [Adding New Libraries](docs/adding-libraries.md)

## Examples

See the `examples/` directory for working examples:

- `echarts-demo.tsx` - ECharts with React
- `d3-demo.html` - D3 visualization
- `matplotlib-demo.py` - Matplotlib plots
- `plotly-demo.py` - Plotly interactive charts
- `ggplot-demo.R` - ggplot2 plots

## Contributing

We welcome contributions! To add a new theme or library:

1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Follow the [Adding Themes](docs/adding-themes.md) or [Adding Libraries](docs/adding-libraries.md) guide
3. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) for details

## Author

Created by Khalid Talakshi

## Support

For issues, questions, or suggestions, please open an issue on GitHub.
