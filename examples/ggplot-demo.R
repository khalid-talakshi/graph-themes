# ggplot2 Demo - Devosfera Theme
# Shows how to use the Devosfera theme with ggplot2

library(ggplot2)
library(dplyr)

# Source the theme
source('../themes/devosfera/ggplot/theme.R')

# Demo 1: Line Chart
demo_line_chart <- function() {
  data <- data.frame(
    x = 1:100,
    y1 = sin(seq(0, 10, length.out = 100)),
    y2 = cos(seq(0, 10, length.out = 100)),
    y3 = sin(seq(0, 10, length.out = 100)) * cos(seq(0, 10, length.out = 100))
  )

  data_long <- data %>%
    tidyr::pivot_longer(cols = -x, names_to = 'series', values_to = 'y')

  ggplot(data_long, aes(x = x, y = y, color = series)) +
    geom_line(size = 1) +
    scale_color_devosfera() +
    theme_devosfera() +
    labs(
      title = 'Line Chart with Devosfera Theme',
      x = 'X Axis',
      y = 'Y Axis'
    )
}

# Demo 2: Bar Chart
demo_bar_chart <- function() {
  data <- data.frame(
    category = c('A', 'B', 'C', 'D', 'E', 'F'),
    value = c(30, 50, 40, 60, 55, 70)
  )

  ggplot(data, aes(x = category, y = value, fill = category)) +
    geom_bar(stat = 'identity') +
    scale_fill_devosfera() +
    theme_devosfera() +
    theme(legend.position = 'none') +
    labs(
      title = 'Bar Chart with Devosfera Theme',
      x = 'Categories',
      y = 'Values'
    )
}

# Demo 3: Scatter Chart
demo_scatter_chart <- function() {
  set.seed(42)
  data <- data.frame(
    x = rnorm(100),
    y = rnorm(100),
    group = sample(c('A', 'B', 'C', 'D', 'E'), 100, replace = TRUE)
  )

  ggplot(data, aes(x = x, y = y, color = group)) +
    geom_point(size = 3, alpha = 0.6) +
    scale_color_devosfera() +
    theme_devosfera() +
    labs(
      title = 'Scatter Chart with Devosfera Theme',
      x = 'X Axis',
      y = 'Y Axis'
    )
}

# Demo 4: Histogram
demo_histogram <- function() {
  data <- data.frame(
    value = rnorm(1000, mean = 100, sd = 15)
  )

  ggplot(data, aes(x = value)) +
    geom_histogram(bins = 30, fill = '#3b82f6', alpha = 0.7, color = '#1a1a1a') +
    theme_devosfera() +
    labs(
      title = 'Histogram with Devosfera Theme',
      x = 'Values',
      y = 'Frequency'
    )
}

# Demo 5: Box Plot
demo_box_plot <- function() {
  set.seed(42)
  data <- data.frame(
    group = rep(c('A', 'B', 'C'), each = 100),
    value = c(
      rnorm(100, mean = 100, sd = 15),
      rnorm(100, mean = 110, sd = 20),
      rnorm(100, mean = 95, sd = 10)
    )
  )

  ggplot(data, aes(x = group, y = value, fill = group)) +
    geom_boxplot(alpha = 0.7) +
    scale_fill_devosfera() +
    theme_devosfera() +
    theme(legend.position = 'none') +
    labs(
      title = 'Box Plot with Devosfera Theme',
      x = 'Groups',
      y = 'Values'
    )
}

# Demo 6: Faceted Plot
demo_faceted_plot <- function() {
  set.seed(42)
  data <- data.frame(
    x = rep(1:50, 3),
    y = c(
      sin(seq(0, 10, length.out = 50)),
      cos(seq(0, 10, length.out = 50)),
      sin(seq(0, 10, length.out = 50)) * cos(seq(0, 10, length.out = 50))
    ),
    facet = rep(c('sin(x)', 'cos(x)', 'sin(x)cos(x)'), each = 50)
  )

  ggplot(data, aes(x = x, y = y)) +
    geom_line(color = '#3b82f6', size = 1) +
    facet_wrap(~facet) +
    theme_devosfera() +
    labs(
      title = 'Faceted Plot with Devosfera Theme',
      x = 'X Axis',
      y = 'Y Axis'
    )
}

# Demo 7: Custom Colors
demo_custom_colors <- function() {
  set.seed(42)
  data <- data.frame(
    x = 1:100,
    y1 = sin(seq(0, 10, length.out = 100)),
    y2 = cos(seq(0, 10, length.out = 100)),
    y3 = sin(seq(0, 10, length.out = 100)) * cos(seq(0, 10, length.out = 100)),
    y4 = sin(seq(0, 10, length.out = 100)) + cos(seq(0, 10, length.out = 100)),
    y5 = sin(seq(0, 10, length.out = 100)) - cos(seq(0, 10, length.out = 100))
  )

  data_long <- data %>%
    tidyr::pivot_longer(cols = -x, names_to = 'series', values_to = 'y')

  custom_colors <- c('#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7')

  ggplot(data_long, aes(x = x, y = y, color = series)) +
    geom_line(size = 1) +
    scale_color_manual(values = custom_colors) +
    theme_devosfera() +
    labs(
      title = 'Line Chart with Custom Colors',
      x = 'X Axis',
      y = 'Y Axis'
    )
}

# Run all demos
if (interactive()) {
  print('Running ggplot2 demos...')

  print('1. Line Chart')
  print(demo_line_chart())

  print('2. Bar Chart')
  print(demo_bar_chart())

  print('3. Scatter Chart')
  print(demo_scatter_chart())

  print('4. Histogram')
  print(demo_histogram())

  print('5. Box Plot')
  print(demo_box_plot())

  print('6. Faceted Plot')
  print(demo_faceted_plot())

  print('7. Custom Colors')
  print(demo_custom_colors())

  print('All demos completed!')
}
