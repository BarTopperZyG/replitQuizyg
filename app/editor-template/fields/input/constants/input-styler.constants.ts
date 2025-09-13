/**
 * Input Styler Constants
 *
 * Contains configuration values for input styling UI including:
 * - Default color values
 * - Default dimension values
 * - UI text labels
 * - CSS property names
 * - Units and style options
 */

/**
 * Default color values for input styling
 */
export const DEFAULT_COLORS = {
  /** Default background color (white) */
  BACKGROUND: '#ffffff',
  /** Default text color (black) */
  TEXT: '#000000',
  /** Default border color (light gray) */
  BORDER: '#cccccc',
} as const;

/**
 * Default dimension values for input styling
 */
export const DEFAULT_DIMENSIONS = {
  /** Default border width in pixels */
  BORDER_WIDTH: 1,
  /** Default height in pixels */
  HEIGHT: 40,
  /** Default border radius in pixels */
  BORDER_RADIUS: 4,
  /** Default font size in pixels */
  FONT_SIZE: 14,
} as const;

/**
 * CSS property names used in styling
 */
export const CSS_PROPERTIES = {
  /** Background color property */
  BACKGROUND_COLOR: 'backgroundColor',
  /** Text color property */
  TEXT_COLOR: 'textColor',
  /** Border color property */
  BORDER_COLOR: 'borderColor',
  /** Border width property */
  BORDER_WIDTH: 'borderWidth',
  /** Border style property */
  BORDER_STYLE: 'borderStyle',
  /** Height property */
  HEIGHT: 'height',
  /** Border radius property */
  BORDER_RADIUS: 'borderRadius',
  /** Font size property */
  FONT_SIZE: 'fontSize',
} as const;

/**
 * Default style values
 */
export const DEFAULT_STYLES = {
  /** Default border style */
  BORDER_STYLE: 'solid',
} as const;

/**
 * UI text labels for styling controls
 */
export const UI_LABELS = {
  /** Main section title */
  SECTION_TITLE: 'Input Field Styling',
  /** Colors section title */
  COLORS_SECTION: 'Colors',
  /** Dimensions section title */
  DIMENSIONS_SECTION: 'Dimensions',
  /** Background color label */
  BACKGROUND_COLOR: 'Background Color',
  /** Text color label */
  TEXT_COLOR: 'Text Color',
  /** Border width label */
  BORDER_WIDTH: 'Border Width',
  /** Border style label */
  BORDER_STYLE: 'Border Style',
  /** Border color label */
  BORDER_COLOR: 'Border Color',
  /** Height label */
  HEIGHT: 'Height',
  /** Border radius label */
  BORDER_RADIUS: 'Border Radius',
  /** Font size label */
  FONT_SIZE: 'Font Size',
} as const;

/**
 * CSS units and suffixes
 */
export const CSS_UNITS = {
  /** Pixel unit */
  PIXELS: 'px',
} as const;

/**
 * HTML input types for form fields
 */
export const INPUT_TYPES = {
  /** Number input type */
  NUMBER: 'number',
} as const;

/**
 * Form field configuration
 */
export const FORM_CONFIG = {
  /** Empty label for hidden labels */
  EMPTY_LABEL: '',
  /** Fallback value for parseInt failures */
  FALLBACK_ZERO: 0,
} as const;
