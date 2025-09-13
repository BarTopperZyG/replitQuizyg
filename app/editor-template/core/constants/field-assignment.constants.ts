/**
 * Field Assignment Context Constants
 * Contains constants for field assignment management
 */

/**
 * Default values for template creation
 */
export const TEMPLATE_CREATION_DEFAULTS = {
  DEFAULT_BRAND: 'Custom',
  UNTITLED_QUIZ_TITLE: 'Untitled Quiz',
  AUTO_CREATED_BRAND: 'Auto-created',
} as const;

/**
 * Field path patterns and identifiers
 */
export const FIELD_PATH_PATTERNS = {
  QUESTIONS_PREFIX: 'questions[',
  SCREEN_CONTAINER_ID: 'screen_container_id',
  BRACKET_OPEN: '[',
  BRACKET_CLOSE: ']',
  PATH_SEPARATOR: '.',
} as const;

/**
 * Screen template defaults
 */
export const SCREEN_TEMPLATE_DEFAULTS = {
  BACKGROUND_COLOR: '#ffffff',
  QUESTION_TITLE_TEMPLATE: 'Question',
} as const;

/**
 * Data parsing constants
 */
export const DATA_PARSING = {
  PARSE_INT_RADIX: 10,
  OBJECT_TYPE: 'object',
} as const;

/**
 * Navigation limits
 */
export const NAVIGATION_LIMITS = {
  FIRST_SCREEN_INDEX: 0,
  MIN_SCREEN_COUNT: 1,
} as const;
