/**
 * Canvas layout and positioning constants constants
 */

/**
 * Canvas positioning limits and constraints
 */
export const CANVAS_POSITIONING = {
  MAX_X_POSITION: 95,
  MAX_Y_POSITION: 95,
  MIN_POSITION: 0,
} as const;

/**
 * Theme default values
 */
export const THEME_DEFAULTS = {
  PRIMARY_COLOR: '#3b82f6',
  SECONDARY_COLOR: '#6b7280',
  TEXT_COLOR: '#1f2937',
  BACKGROUND_COLOR: '#ffffff',
  FONT_FAMILY: 'system-ui, -apple-system, sans-serif',
  FONT_SIZE: '16px',
  FONT_WEIGHT: '400',
  BORDER_RADIUS: '8px',
  SPACING: '16px',
  SHADOW: '0 4px 6px rgba(0, 0, 0, 0.1)',
} as const;

/**
 * Drop messages constants
 */
export const DROP_MESSAGES = {
  DROP_FIELD_HERE: 'Drop field here to create container',
  DROP_TO_CREATE: 'Drop field to create container',
} as const;

/**
 * Error messages constants
 */
export const ERROR_MESSAGES = {
  CONTAINER_CREATION_ERROR: 'Error adding container from field',
} as const;
