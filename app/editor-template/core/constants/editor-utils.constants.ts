/**
 * Constants for editor utility functions
 *
 * Contains configuration values for editor operations including:
 * - Performance optimization settings
 * - Pixel to percentage conversion settings
 * - Canvas boundary constraints
 * - Progress calculation limits
 */

/**
 * Performance optimization constants for throttling and debouncing
 */
export const PERFORMANCE_SETTINGS = {
  /** Default throttle delay for 60fps performance (~16ms) */
  DEFAULT_THROTTLE_DELAY: 16,
  /** Default debounce delay for input operations */
  DEFAULT_DEBOUNCE_DELAY: 500,
} as const;

/**
 * Pixel to percentage conversion settings
 */
export const CONVERSION_SETTINGS = {
  /** Default scale factor for pixel to percentage conversion (30% sensitivity) */
  DEFAULT_SCALE_FACTOR: 0.3,
  /** Percentage multiplier for coordinate calculations */
  PERCENTAGE_MULTIPLIER: 100,
} as const;

/**
 * Canvas boundary and positioning constants
 */
export const CANVAS_BOUNDARIES = {
  /** Maximum percentage value for positioning and sizing (100%) */
  MAX_PERCENTAGE: 100,
  /** Minimum position value */
  MIN_POSITION: 0,
  /** Minimum size value (1%) */
  MIN_SIZE: 1,
} as const;

/**
 * Progress calculation constants
 */
export const PROGRESS_CALCULATION = {
  /** Maximum progress percentage */
  MAX_PROGRESS: 100,
  /** Minimum progress percentage */
  MIN_PROGRESS: 0,
  /** Progress calculation base for percentage conversion */
  PERCENTAGE_BASE: 100,
} as const;
