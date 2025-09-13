/**
 * Progress Components Constants
 *
 * Contains configuration values for progress components including:
 * - Default colors and styling values
 * - UI text and labels
 * - CSS values and properties
 * - Input constraints and configuration
 * - Form configuration
 */

/**
 * Default color values
 */
export const DEFAULT_COLORS = {
  /** Primary progress color (indigo) */
  PRIMARY: '#4F46E5',
  /** Background/track color (light gray) */
  BACKGROUND: '#E6E8EC',
  /** Border color (medium gray) */
  BORDER: '#d1d5db',
  /** White color */
  WHITE: '#ffffff',
  /** Black color */
  BLACK: '#000000',
  /** Text color (dark gray) */
  TEXT: '#374151',
} as const;

/**
 * Default dimension values
 */
export const DEFAULT_DIMENSIONS = {
  /** Default progress bar height */
  HEIGHT: 20,
  /** Default border radius */
  BORDER_RADIUS: 8,
  /** Default border width */
  BORDER_WIDTH: 0,
  /** Default font size for percentage */
  PERCENTAGE_FONT_SIZE: 12,
  /** Default font size for label */
  LABEL_FONT_SIZE: 14,
  /** Default animation speed */
  ANIMATION_SPEED: 1,
  /** Default opacity */
  OPACITY: 1,
  /** Default step for opacity */
  OPACITY_STEP: 0.1,
} as const;

/**
 * UI text and labels
 */
export const UI_LABELS = {
  /** Progress bar styling section title */
  PROGRESS_BAR_STYLING: 'Progress Bar Styling',
  /** Progress percentage styling section title */
  PROGRESS_PERCENTAGE_STYLING: 'Progress Percentage Styling',
  /** Appearance section title */
  APPEARANCE: 'Appearance',
  /** Size & shape section title */
  SIZE_SHAPE: 'Size & Shape',
  /** Effects section title */
  EFFECTS: 'Effects',
  /** Text display section title */
  TEXT_DISPLAY: 'Text Display',
  /** Label styling section title */
  LABEL_STYLING: 'Label Styling',
  /** Colors section title */
  COLORS: 'Colors',
  /** Typography section title */
  TYPOGRAPHY: 'Typography',
  /** Filling color label */
  FILLING_COLOR: 'Filling Color',
  /** Default color label */
  DEFAULT_COLOR: 'Default Color',
  /** Border color label */
  BORDER_COLOR: 'Border Color',
  /** Text color label */
  TEXT_COLOR: 'Text Color',
  /** Background color label */
  BACKGROUND_COLOR: 'Background Color',
  /** Height label */
  HEIGHT: 'Height',
  /** Border radius label */
  BORDER_RADIUS: 'Border Radius',
  /** Border width label */
  BORDER_WIDTH: 'Border Width',
  /** Gradient label */
  GRADIENT: 'Gradient',
  /** Animation label */
  ANIMATION: 'Animation',
  /** Animation speed label */
  ANIMATION_SPEED: 'Animation Speed',
  /** Opacity label */
  OPACITY: 'Opacity',
  /** Show percentage label */
  SHOW_PERCENTAGE: 'Show Percentage',
  /** Position label */
  POSITION: 'Position',
  /** Color label */
  COLOR: 'Color',
  /** Font size label */
  FONT_SIZE: 'Font Size',
  /** Font family label */
  FONT_FAMILY: 'Font Family',
  /** Font weight label */
  FONT_WEIGHT: 'Font Weight',
  /** Font style label */
  FONT_STYLE: 'Font Style',
  /** Text shadow label */
  TEXT_SHADOW: 'Text Shadow',
  /** Text align label */
  TEXT_ALIGN: 'Text Align',
} as const;

/**
 * Toggle button text
 */
export const TOGGLE_TEXT = {
  /** On state text */
  ON: 'On',
  /** Off state text */
  OFF: 'Off',
} as const;

/**
 * CSS property names
 */
export const CSS_PROPERTIES = {
  /** Primary color property */
  PRIMARY_COLOR: 'primaryColor',
  /** Background color property */
  BACKGROUND_COLOR: 'backgroundColor',
  /** Border color property */
  BORDER_COLOR: 'borderColor',
  /** Border radius property */
  BORDER_RADIUS: 'borderRadius',
  /** Border width property */
  BORDER_WIDTH: 'borderWidth',
  /** Height property */
  HEIGHT: 'height',
  /** Gradient property */
  GRADIENT: 'gradient',
  /** Animated property */
  ANIMATED: 'animated',
  /** Animation speed property */
  ANIMATION_SPEED: 'animationSpeed',
  /** Opacity property */
  OPACITY: 'opacity',
  /** Show percentage property */
  SHOW_PERCENTAGE: 'showPercentage',
  /** Percentage position property */
  PERCENTAGE_POSITION: 'percentagePosition',
  /** Percentage color property */
  PERCENTAGE_COLOR: 'percentageColor',
  /** Percentage font size property */
  PERCENTAGE_FONT_SIZE: 'percentageFontSize',
  /** Percentage font family property */
  PERCENTAGE_FONT_FAMILY: 'percentageFontFamily',
  /** Percentage font weight property */
  PERCENTAGE_FONT_WEIGHT: 'percentageFontWeight',
  /** Percentage font style property */
  PERCENTAGE_FONT_STYLE: 'percentageFontStyle',
  /** Percentage text shadow property */
  PERCENTAGE_TEXT_SHADOW: 'percentageTextShadow',
  /** Label color property */
  LABEL_COLOR: 'labelColor',
  /** Label font size property */
  LABEL_FONT_SIZE: 'labelFontSize',
  /** Color property */
  COLOR: 'color',
  /** Font family property */
  FONT_FAMILY: 'fontFamily',
  /** Font size property */
  FONT_SIZE: 'fontSize',
  /** Font weight property */
  FONT_WEIGHT: 'fontWeight',
  /** Text align property */
  TEXT_ALIGN: 'textAlign',
} as const;

/**
 * CSS values
 */
export const CSS_VALUES = {
  /** Relative positioning */
  POSITION_RELATIVE: 'relative',
  /** Absolute positioning */
  POSITION_ABSOLUTE: 'absolute',
  /** Hidden overflow */
  OVERFLOW_HIDDEN: 'hidden',
  /** Block display */
  DISPLAY_BLOCK: 'block',
  /** None display */
  DISPLAY_NONE: 'none',
  /** Flex display */
  DISPLAY_FLEX: 'flex',
  /** Center alignment */
  ALIGN_CENTER: 'center',
  /** Center justify */
  JUSTIFY_CENTER: 'center',
  /** Solid border style */
  BORDER_SOLID: 'solid',
  /** Normal font style */
  FONT_STYLE_NORMAL: 'normal',
  /** Italic font style */
  FONT_STYLE_ITALIC: 'italic',
  /** Transform translate center */
  TRANSFORM_CENTER: 'translate(-50%, -50%)',
  /** Transform translate left */
  TRANSFORM_LEFT: 'translateY(-50%)',
  /** Transform translate right */
  TRANSFORM_RIGHT: 'translate(-100%, -50%)',
  /** Top 50% position */
  TOP_50: '50%',
  /** Left 10% position */
  LEFT_10: '10%',
  /** Left 50% position */
  LEFT_50: '50%',
  /** Left 90% position */
  LEFT_90: '90%',
  /** Z-index 10 */
  Z_INDEX_10: 10,
} as const;

/**
 * HTML input types
 */
export const INPUT_TYPES = {
  /** Number input type */
  NUMBER: 'number',
  /** Text input type */
  TEXT: 'text',
} as const;

/**
 * CSS units
 */
export const CSS_UNITS = {
  /** Pixel unit */
  PIXELS: 'px',
  /** Seconds unit */
  SECONDS: 's',
} as const;

/**
 * Form configuration
 */
export const FORM_CONFIG = {
  /** Empty label for hidden labels */
  EMPTY_LABEL: '',
  /** Default font family */
  DEFAULT_FONT_FAMILY: 'system-ui, -apple-system, sans-serif',
  /** Default font weight */
  DEFAULT_FONT_WEIGHT: '600',
} as const;

/**
 * Input constraints
 */
export const INPUT_CONSTRAINTS = {
  /** Minimum opacity value */
  OPACITY_MIN: 0,
  /** Maximum opacity value */
  OPACITY_MAX: 1,
  /** Minimum border radius */
  BORDER_RADIUS_MIN: 0,
  /** Minimum border width */
  BORDER_WIDTH_MIN: 0,
  /** Animation speed step */
  ANIMATION_SPEED_STEP: 0.1,
} as const;

/**
 * Button configuration
 */
export const BUTTON_CONFIG = {
  /** Primary button variant */
  VARIANT_PRIMARY: 'primary',
  /** Secondary button variant */
  VARIANT_SECONDARY: 'secondary',
  /** Medium button size */
  SIZE_MEDIUM: 'medium',
} as const;

/**
 * Position options
 */
export const POSITION_OPTIONS = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
] as const;

/**
 * Font style options
 */
export const FONT_STYLE_OPTIONS = [
  { label: 'Normal', value: 'normal' },
  { label: 'Italic', value: 'italic' },
] as const;

/**
 * Placeholder text
 */
export const PLACEHOLDERS = {
  /** Text shadow placeholder */
  TEXT_SHADOW: '0px 1px 2px rgba(0,0,0,0.5)',
} as const;

/**
 * Help text
 */
export const HELP_TEXT = {
  /** Border radius help text */
  BORDER_RADIUS: 'Set to 0 for sharp, square edges',
} as const;
