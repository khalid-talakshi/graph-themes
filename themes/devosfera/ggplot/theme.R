# Devosfera ggplot2 Theme
# Dark theme matching the Devosfera blog design

library(ggplot2)

# Color palette
devosfera_colors <- list(
  primary = list(
    blue = "#3b82f6",
    blue_bright = "#60a5fa",
    purple = "#a855f7"
  ),
  neutral = list(
    white = "#ffffff",
    light_gray = "#f5f5f5",
    gray = "#888888",
    dark_gray = "#333333",
    background = "#111111",
    surface = "#1a1a1a",
    muted = "#1f1f1f"
  ),
  chart = c(
    "#3b82f6",
    "#a855f7",
    "#60a5fa",
    "#ec4899",
    "#f59e0b",
    "#10b981",
    "#06b6d4",
    "#8b5cf6"
  )
)

#' Devosfera ggplot2 Theme
#'
#' Apply the Devosfera dark theme to ggplot2 plots
#'
#' @param base_size Base font size (default: 11)
#' @param base_family Base font family (default: "sans")
#' @param color_palette Color palette to use: "ordinal", "sequential", or "diverging"
#'
#' @return A ggplot2 theme object
#'
#' @examples
#' \dontrun{
#'   library(ggplot2)
#'   ggplot(mtcars, aes(x = wt, y = mpg)) +
#'     geom_point() +
#'     theme_devosfera()
#' }
#'
#' @export
theme_devosfera <- function(base_size = 11, base_family = "sans", color_palette = "ordinal") {
  theme_minimal(base_size = base_size, base_family = base_family) +
    theme(
      # Background
      plot.background = element_rect(
        fill = devosfera_colors$neutral$background,
        color = NA
      ),
      panel.background = element_rect(
        fill = devosfera_colors$neutral$background,
        color = NA
      ),
      panel.grid.major = element_line(
        color = devosfera_colors$neutral$dark_gray,
        size = 0.3
      ),
      panel.grid.minor = element_blank(),

      # Text
      text = element_text(
        color = devosfera_colors$neutral$light_gray,
        family = base_family
      ),
      plot.title = element_text(
        color = devosfera_colors$neutral$light_gray,
        size = base_size + 4,
        face = "bold",
        margin = margin(b = base_size / 2)
      ),
      plot.subtitle = element_text(
        color = devosfera_colors$neutral$gray,
        size = base_size + 1,
        margin = margin(b = base_size / 2)
      ),
      plot.caption = element_text(
        color = devosfera_colors$neutral$gray,
        size = base_size - 1,
        hjust = 1
      ),
      axis.title = element_text(
        color = devosfera_colors$neutral$light_gray,
        size = base_size
      ),
      axis.text = element_text(
        color = devosfera_colors$neutral$gray,
        size = base_size - 1
      ),
      axis.line = element_line(
        color = devosfera_colors$neutral$dark_gray,
        size = 0.3
      ),

      # Legend
      legend.background = element_rect(
        fill = devosfera_colors$neutral$surface,
        color = devosfera_colors$neutral$dark_gray,
        size = 0.3
      ),
      legend.text = element_text(
        color = devosfera_colors$neutral$light_gray,
        size = base_size - 1
      ),
      legend.title = element_text(
        color = devosfera_colors$neutral$light_gray,
        size = base_size,
        face = "bold"
      ),
      legend.position = "right",

      # Facets
      strip.background = element_rect(
        fill = devosfera_colors$neutral$muted,
        color = devosfera_colors$neutral$dark_gray,
        size = 0.3
      ),
      strip.text = element_text(
        color = devosfera_colors$neutral$light_gray,
        size = base_size,
        face = "bold"
      )
    )
}

#' Get Devosfera Color Palette
#'
#' @param palette Palette type: "ordinal", "sequential", or "diverging"
#'
#' @return Vector of hex color codes
#'
#' @examples
#' \dontrun{
#'   colors <- get_devosfera_colors("ordinal")
#'   print(colors)
#' }
#'
#' @export
get_devosfera_colors <- function(palette = "ordinal") {
  palettes <- list(
    ordinal = devosfera_colors$chart,
    sequential = c(
      "#3b82f6",
      "#2563eb",
      "#1d4ed8",
      "#1e40af",
      "#1e3a8a"
    ),
    diverging = c(
      "#ec4899",
      "#f472b6",
      "#f5f5f5",
      "#60a5fa",
      "#3b82f6"
    )
  )

  if (!(palette %in% names(palettes))) {
    warning(paste("Unknown palette:", palette, "- using ordinal"))
    return(palettes$ordinal)
  }

  return(palettes[[palette]])
}

#' Scale Color Discrete (Devosfera)
#'
#' Use Devosfera colors for discrete color scales
#'
#' @param palette Palette type: "ordinal", "sequential", or "diverging"
#' @param ... Additional arguments passed to scale_color_manual
#'
#' @return A ggplot2 scale object
#'
#' @examples
#' \dontrun{
#'   ggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +
#'     geom_point() +
#'     scale_color_devosfera()
#' }
#'
#' @export
scale_color_devosfera <- function(palette = "ordinal", ...) {
  colors <- get_devosfera_colors(palette)
  scale_color_manual(values = colors, ...)
}

#' Scale Fill Discrete (Devosfera)
#'
#' Use Devosfera colors for discrete fill scales
#'
#' @param palette Palette type: "ordinal", "sequential", or "diverging"
#' @param ... Additional arguments passed to scale_fill_manual
#'
#' @return A ggplot2 scale object
#'
#' @examples
#' \dontrun{
#'   ggplot(mtcars, aes(x = factor(cyl), fill = factor(cyl))) +
#'     geom_bar() +
#'     scale_fill_devosfera()
#' }
#'
#' @export
scale_fill_devosfera <- function(palette = "ordinal", ...) {
  colors <- get_devosfera_colors(palette)
  scale_fill_manual(values = colors, ...)
}
