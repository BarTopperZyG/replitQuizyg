/**
 * Constants for validation utilities
 *
 * Contains default values and settings for field validation including:
 * - Default validation timing settings
 * - Default field length constraints
 * - Common validation thresholds
 */

/**
 * Default timing settings for validation operations
 */
export const VALIDATION_TIMING = {
  /** Default debounce delay for validation in milliseconds */
  DEFAULT_DEBOUNCE_MS: 300,
} as const;

/**
 * Default field length constraints
 */
export const FIELD_CONSTRAINTS = {
  /** Default minimum password length */
  DEFAULT_PASSWORD_MIN_LENGTH: 8,
  /** Default minimum text field length */
  DEFAULT_TEXT_MIN_LENGTH: 1,
  /** Default maximum text field length */
  DEFAULT_TEXT_MAX_LENGTH: 255,
} as const;
