/**
 * Input Renderer Constants
 *
 * Contains configuration values for input rendering including:
 * - Input type detection keywords
 * - HTML input type mappings
 * - Responsive font size breakpoints
 * - CSS default values
 * - Theme default values
 * - Validation settings
 * - Example data for documentation
 */

/**
 * Keywords for detecting input types from field paths
 */
export const INPUT_TYPE_KEYWORDS = {
  /** Keywords that indicate email input */
  EMAIL: ['email'],
  /** Keywords that indicate phone/telephone input */
  PHONE: ['phone', 'tel'],
  /** Keywords that indicate number input */
  NUMBER: ['number', 'age'],
  /** Keywords that indicate date input */
  DATE: ['date'],
  /** Keywords that indicate time input */
  TIME: ['time'],
  /** Keywords that indicate password input */
  PASSWORD: ['password'],
} as const;

/**
 * HTML input type values
 */
export const HTML_INPUT_TYPES = {
  /** Email input type */
  EMAIL: 'email',
  /** Telephone input type */
  TEL: 'tel',
  /** Number input type */
  NUMBER: 'number',
  /** Date input type */
  DATE: 'date',
  /** Time input type */
  TIME: 'time',
  /** Password input type */
  PASSWORD: 'password',
  /** Text input type (default) */
  TEXT: 'text',
} as const;

/**
 * CSS default values for input styling
 */
export const CSS_DEFAULTS = {
  /** Default width */
  WIDTH: '100%',
  /** Default height */
  HEIGHT: '100%',
  /** Default minimum height */
  MIN_HEIGHT: '24px',
} as const;

/**
 * Theme default values
 */
export const THEME_DEFAULTS = {
  /** Default font family */
  FONT_FAMILY: 'system-ui, -apple-system, sans-serif',
  /** Default text color */
  TEXT_COLOR: '#000000',
  /** Default background color */
  BACKGROUND_COLOR: '#ffffff',
  /** Default border color */
  BORDER_COLOR: '#d1d5db',
  /** Default font weight */
  FONT_WEIGHT: '400',
} as const;

/**
 * Validation settings
 */
export const VALIDATION_SETTINGS = {
  /** Default debounce delay for validation */
  DEBOUNCE_DELAY_MS: 500,
  /** Default minimum length for text validation */
  DEFAULT_MIN_LENGTH: 1,
  /** Default maximum length for text validation */
  DEFAULT_MAX_LENGTH: 255,
} as const;

/**
 * CSS class names for validation states
 */
export const VALIDATION_CLASSES = {
  /** Success validation class */
  SUCCESS: 'validation-success',
  /** Error validation class */
  ERROR: 'validation-error',
} as const;

/**
 * Example data constants for JSDoc documentation
 */
export const EXAMPLE_DATA = {
  /** Example input field path */
  INPUT_PATH: 'quiz.userInput',
  /** Example input value */
  INPUT_VALUE: 'Enter your name',
  /** Example input display name */
  INPUT_DISPLAY_NAME: 'User Name Input',
  /** Example container width */
  CONTAINER_WIDTH: 300,
  /** Example container height */
  CONTAINER_HEIGHT: 40,
} as const;
