/**
 * Media Styler Constants
 *
 * Contains configuration values for the MediaStyler component including:
 * - UI text and labels
 * - Default values for styling properties
 * - CSS property names
 * - Form configuration
 * - Input constraints
 */

/**
 * UI labels and text
 */
export const UI_LABELS = {
  /** Main section title */
  SECTION_TITLE: 'Logo/Image Styling',
  /** Dimensions section title */
  DIMENSIONS_SECTION: 'Dimensions',
  /** Width property label */
  WIDTH: 'Width',
  /** Height property label */
  HEIGHT: 'Height',
  /** Border radius property label */
  BORDER_RADIUS: 'Border Radius',
  /** Opacity property label */
  OPACITY: 'Opacity',
} as const;

/**
 * CSS property names
 */
export const CSS_PROPERTIES = {
  /** Width CSS property */
  WIDTH: 'width',
  /** Height CSS property */
  HEIGHT: 'height',
  /** Border radius CSS property */
  BORDER_RADIUS: 'borderRadius',
  /** Opacity CSS property */
  OPACITY: 'opacity',
} as const;

/**
 * Default values for styling properties
 */
export const DEFAULT_VALUES = {
  /** Default width in pixels */
  WIDTH: 100,
  /** Default height in pixels */
  HEIGHT: 100,
  /** Default border radius in pixels */
  BORDER_RADIUS: 0,
  /** Default opacity value */
  OPACITY: 1,
  /** Default empty string value */
  EMPTY_STRING: '',
} as const;

/**
 * Input constraints and configuration
 */
export const INPUT_CONFIG = {
  /** Minimum opacity value */
  OPACITY_MIN: 0,
  /** Maximum opacity value */
  OPACITY_MAX: 1,
  /** Opacity step increment */
  OPACITY_STEP: 0.1,
} as const;

/**
 * HTML input types
 */
export const INPUT_TYPES = {
  /** Number input type */
  NUMBER: 'number',
} as const;

/**
 * CSS units
 */
export const CSS_UNITS = {
  /** Pixel unit */
  PIXELS: 'px',
} as const;

/**
 * Form configuration
 */
export const FORM_CONFIG = {
  /** Empty label for hidden labels */
  EMPTY_LABEL: '',
} as const;
