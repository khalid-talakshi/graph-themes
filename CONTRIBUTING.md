# Contributing to Graph Themes

Thank you for your interest in contributing! This guide will help you add new themes or libraries to the project.

## Adding a New Theme

A theme is a complete color palette and styling system that can be applied to multiple charting libraries.

### Steps

1. **Create theme directory**
   ```bash
   mkdir -p themes/{theme-name}
   ```

2. **Create color palette** (`themes/{theme-name}/colors.json`)
   ```json
   {
     "name": "Your Theme Name",
     "description": "Theme description",
     "primary": { ... },
     "neutral": { ... },
     "chart": { ... }
   }
   ```

3. **Implement for each library**
   - `echarts/index.ts` - ECharts theme
   - `d3/theme.json` - D3 colors
   - `matplotlib/theme.py` - Matplotlib utilities
   - `plotly/theme.py` - Plotly utilities
   - `ggplot/theme.R` - ggplot2 theme

4. **Add documentation** (`docs/themes.md`)
   - Theme description
   - Use cases
   - Color palette overview

5. **Add examples** (`examples/{theme-name}-*.{ext}`)
   - One example per library

6. **Add tests** (`tests/{theme-name}/`)
   - Test color validation
   - Test theme application

7. **Update README**
   - Add theme to list
   - Update color palette section

## Adding a New Library

A library is a charting tool that can use any theme.

### Steps

1. **Create library directory** (in each theme)
   ```bash
   mkdir -p themes/devosfera/{library-name}
   ```

2. **Implement theme**
   - Create main theme file(s)
   - Add utilities/helpers
   - Follow library conventions

3. **Add documentation** (`docs/libraries.md`)
   - Library name and version
   - Installation instructions
   - Basic usage example

4. **Add example** (`examples/{library-name}-demo.{ext}`)
   - Working, runnable example
   - Shows basic usage
   - Shows color customization

5. **Add tests** (`tests/{library-name}/`)
   - Test theme application
   - Test color overrides
   - Test edge cases

6. **Update README**
   - Add to features list
   - Add to quick start
   - Add to installation section

## Code Style

### TypeScript/JavaScript
- Use ESLint configuration
- Format with Prettier
- Explicit type annotations
- JSDoc comments for public APIs

### Python
- Follow PEP 8
- Type hints for function signatures
- Docstrings for all functions
- Use `black` for formatting

### R
- Follow tidyverse style guide
- Roxygen2 documentation
- Clear function names
- Comments for complex logic

## Testing

### TypeScript
```bash
npm test
```

### Python
```bash
pytest tests/
```

### R
```r
devtools::test()
```

## Commit Messages

Follow conventional commits:

```
feat: add new theme or library
fix: bug fix
docs: documentation updates
test: add or update tests
refactor: code refactoring
```

Example:
```
feat: add nord theme with all library implementations
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-theme`
3. Make your changes
4. Add tests
5. Update documentation
6. Commit with conventional messages
7. Push to your fork
8. Open a pull request

## Design Principles

When creating themes or libraries, follow these principles:

1. **Consistency** - Theme should work well across all libraries
2. **Accessibility** - Ensure sufficient color contrast (WCAG AA)
3. **Portability** - No external dependencies if possible
4. **Simplicity** - Easy to use and understand
5. **Extensibility** - Easy to customize colors

## Color Guidelines

- Use perceptually uniform color spaces (OKLCH preferred)
- Ensure 4.5:1 contrast ratio for text
- Test with color blindness simulators
- Provide sequential and diverging scales
- Document color choices

## Documentation Guidelines

- Write clear, concise documentation
- Include code examples
- Show before/after comparisons
- Explain design decisions
- Link to related resources

## Questions?

Open an issue or discussion on GitHub. We're here to help!
