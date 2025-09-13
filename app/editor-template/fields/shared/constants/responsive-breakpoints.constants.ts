/**
 * Responsive breakpoint constants for consistent sizing across field components
 */

/**
 * Font size breakpoints based on container dimensions
 * Format: [containerMinDimension, fontSize]
 */
export const FONT_SIZE_BREAKPOINTS = {
  text: [
    [40, 10],
    [60, 12],
    [80, 14],
    [100, 16],
    [120, 18],
    [150, 20],
    [200, 24],
    [Number.MAX_VALUE, 28],
  ] as const,

  button: [
    [20, 8],
    [30, 10],
    [40, 11],
    [50, 12],
    [70, 14],
    [90, 16],
    [120, 18],
    [Number.MAX_VALUE, 20],
  ] as const,

  input: [
    [30, 10],
    [50, 12],
    [70, 14],
    [100, 16],
    [130, 18],
    [Number.MAX_VALUE, 20],
  ] as const,

  progress: [
    [25, 10],
    [40, 12],
    [60, 14],
    [Number.MAX_VALUE, 16],
  ] as const,
} as const;

/**
 * Container area breakpoints for responsive behavior
 * Based on container width * height
 */
export const RESPONSIVE_BREAKPOINTS = {
  XS: 0,
  SM: 2500, // ~50x50px
  MD: 10000, // ~100x100px
  LG: 40000, // ~200x200px
  XL: 90000, // ~300x300px
} as const;

/**
 * Progress bar specific breakpoints
 */
export const PROGRESS_BREAKPOINTS = {
  HEIGHT_SMALL_THRESHOLD: 25,
  HEIGHT_MEDIUM_THRESHOLD: 40,
  HEIGHT_LARGE_THRESHOLD: 60,
  LABEL_MIN_HEIGHT: 45,
  PERCENTAGE_MIN_WIDTH: 40,
} as const;

/**
 * Media component breakpoints
 */
export const MEDIA_BREAKPOINTS = {
  URL_TRUNCATE_LENGTH: 30,
  PREVIEW_MIN_WIDTH: 50,
  PREVIEW_MIN_HEIGHT: 50,
} as const;
