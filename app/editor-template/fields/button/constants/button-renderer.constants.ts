/**
 * Button Renderer Constants
 *
 * Contains configuration values for button rendering including:
 * - Responsive font size breakpoints
 * - Padding calculation breakpoints
 * - CSS property defaults
 * - Layout calculation factors
 */

/**
 * Font size breakpoints for responsive button text
 */
export const FONT_SIZE_BREAKPOINTS = {
  /** Minimum dimension threshold for 8px font */
  EXTRA_SMALL: 20,
  /** Minimum dimension threshold for 10px font */
  SMALL: 30,
  /** Minimum dimension threshold for 11px font */
  MEDIUM_SMALL: 40,
  /** Minimum dimension threshold for 12px font */
  MEDIUM: 50,
  /** Minimum dimension threshold for 13px font */
  MEDIUM_LARGE: 70,
  /** Minimum dimension threshold for 14px font */
  LARGE: 100,
} as const;

/**
 * Font sizes corresponding to breakpoints
 */
export const FONT_SIZES = {
  /** Extra small font size */
  EXTRA_SMALL: 8,
  /** Small font size */
  SMALL: 10,
  /** Medium small font size */
  MEDIUM_SMALL: 11,
  /** Medium font size */
  MEDIUM: 12,
  /** Medium large font size */
  MEDIUM_LARGE: 13,
  /** Large font size */
  LARGE: 14,
  /** Maximum font size */
  MAX: 16,
} as const;

/**
 * Padding breakpoints for responsive button spacing
 */
export const PADDING_BREAKPOINTS = {
  /** Minimum dimension threshold for small padding */
  SMALL: 30,
  /** Minimum dimension threshold for medium padding */
  MEDIUM: 50,
  /** Minimum dimension threshold for large padding */
  LARGE: 80,
} as const;

/**
 * Padding values corresponding to breakpoints
 */
export const PADDING_VALUES = {
  /** Extra small padding */
  EXTRA_SMALL: 2,
  /** Small padding */
  SMALL: 4,
  /** Medium padding */
  MEDIUM: 6,
  /** Large padding */
  LARGE: 8,
} as const;

/**
 * CSS property default values
 */
export const CSS_DEFAULTS = {
  /** Default box sizing */
  BOX_SIZING: 'border-box',
  /** Default width */
  WIDTH: '100%',
  /** Default height */
  HEIGHT: '100%',
  /** Default minimum width */
  MIN_WIDTH: '0',
  /** Default minimum height */
  MIN_HEIGHT: '0',
  /** Default margin */
  MARGIN: '0',
  /** Default text alignment */
  TEXT_ALIGN: 'center',
  /** Default overflow behavior */
  OVERFLOW: 'hidden',
  /** Default text overflow behavior */
  TEXT_OVERFLOW: 'ellipsis',
  /** Default white space behavior for narrow buttons */
  WHITE_SPACE_NOWRAP: 'nowrap',
} as const;

/**
 * Calculation factors for responsive sizing
 */
export const CALCULATION_FACTORS = {
  /** Factor for calculating font size from container dimension */
  FONT_SIZE_FACTOR: 0.16,
  /** Factor for calculating border width from container dimension */
  BORDER_WIDTH_FACTOR: 0.05,
  /** Factor for calculating padding from container dimension */
  PADDING_FACTOR: 0.2,
} as const;

/**
 * Layout thresholds
 */
export const LAYOUT_THRESHOLDS = {
  /** Container width threshold for nowrap text behavior */
  NOWRAP_WIDTH_THRESHOLD: 80,
} as const;

/**
 * UI text constants for button component
 */
export const UI_TEXT = {
  /** Prefix text for preview mode titles */
  PREVIEW_PREFIX: 'Preview: ',
} as const;

/**
 * Example data constants for JSDoc documentation
 */
export const EXAMPLE_DATA = {
  /** Example button field path */
  BUTTON_PATH: 'quiz.continueButton',
  /** Example button value */
  BUTTON_VALUE: 'Continue',
  /** Example button display name */
  BUTTON_DISPLAY_NAME: 'Continue Button',
  /** Example container width */
  CONTAINER_WIDTH: 150,
  /** Example container height */
  CONTAINER_HEIGHT: 40,
} as const;
