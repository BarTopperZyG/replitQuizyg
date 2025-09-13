/**
 * Question Renderer Constants
 *
 * Centralized constants for all question renderer components.
 * This file consolidates magic values, strings, numbers, and styling constants
 * used across all question renderer components to ensure consistency and maintainability.
 *
 * @module QuestionRendererConstants
 */

/**
 * Common text constants used across all question renderers
 */
export const QUESTION_TEXT_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Question',
  DEFAULT_PLACEHOLDER: 'Enter your answer...',
  DEFAULT_REQUIRED_SYMBOL: '*',
  DEFAULT_ERROR_MESSAGE: 'This field is required',
  DEFAULT_HELP_TEXT: 'Please provide your response',
  DEFAULT_VALIDATION_INFO: 'Please complete this field',
} as const;

/**
 * Autocomplete-specific constants
 */
export const AUTOCOMPLETE_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Start typing...',
  DEFAULT_PLACEHOLDER: 'Type to search...',
  DEFAULT_ERROR_MESSAGE: 'Please select or enter a value',
  DEFAULT_HELP_TEXT: 'Start typing to see suggestions',
  DEFAULT_VALIDATION_INFO: 'Type to see available options',
  NO_OPTIONS_MESSAGE: 'No suggestions available',
  MIN_SEARCH_LENGTH: 1,
} as const;

/**
 * Dropdown-specific constants
 */
export const DROPDOWN_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Select an option',
  DEFAULT_PLACEHOLDER: 'Choose an option...',
  DEFAULT_ERROR_MESSAGE: 'Please select an option',
  DEFAULT_HELP_TEXT: 'Please select one of the available options',
  DEFAULT_VALIDATION_INFO: 'Selection required',
  NO_OPTIONS_MESSAGE: 'No options available',
} as const;

/**
 * Number input-specific constants
 */
export const NUMBER_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Enter a number',
  DEFAULT_PLACEHOLDER: 'Enter a number...',
  DEFAULT_ERROR_MESSAGE: 'Please enter a valid number',
  DEFAULT_HELP_TEXT: 'Please provide a numeric value',
  DEFAULT_MIN_VALUE: undefined,
  DEFAULT_MAX_VALUE: undefined,
  DEFAULT_STEP: 1,
} as const;

/**
 * Radio button-specific constants
 */
export const RADIO_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Select an option',
  DEFAULT_ERROR_MESSAGE: 'Please select an option',
  DEFAULT_HELP_TEXT: 'Choose one of the available options',
  DEFAULT_VALIDATION_INFO: 'Single selection required',
  NO_OPTIONS_MESSAGE: 'No options available',
} as const;

/**
 * Multi-input-specific constants
 */
export const MULTI_INPUT_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Complete the sentence',
  DEFAULT_ERROR_MESSAGE: 'Please fill in all required fields',
  DEFAULT_HELP_TEXT: 'Fill in the blanks to complete your answer',
  FIELD_PATTERN: /\[(\w+):(\w+)\]/g,
} as const;

/**
 * Text input-specific constants
 */
export const TEXT_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Question',
  DEFAULT_PLACEHOLDER: 'Enter your answer...',
  DEFAULT_ERROR_MESSAGE: 'This field is required',
  DEFAULT_HELP_TEXT: 'Please provide your response',
} as const;

/**
 * Color constants for consistent theming
 */
export const QUESTION_COLORS = {
  REQUIRED_INDICATOR: '#d32f2f',
  ERROR_TEXT: '#ef4444',
  HELP_TEXT: '#6b7280',
  BORDER_DEFAULT: '#e1e1e1',
  BORDER_INPUT: '#cccccc',
  BACKGROUND_DEFAULT: '#ffffff',
  BACKGROUND_DISABLED: '#f5f5f5',
  TEXT_PRIMARY: '#000000',
  TEXT_PLACEHOLDER: '#999999',
  TEXT_PLACEHOLDER_HOVER: '#666666',
  SELECTION_BACKGROUND: '#f0f8ff',
  SELECTION_BORDER: '#007bff',
  HOVER_BACKGROUND: '#f5f5f5',
} as const;

/**
 * Spacing and dimension constants
 */
export const QUESTION_DIMENSIONS = {
  CONTAINER_PADDING: 16,
  CONTAINER_BORDER_RADIUS: 8,
  INPUT_BORDER_RADIUS: 4,
  INPUT_PADDING_VERTICAL: 8,
  INPUT_PADDING_HORIZONTAL: 12,
  QUESTION_INPUT_SPACING: 8,
  OPTION_GAP: 12,
  OPTION_PADDING: 8,
  MIN_INPUT_HEIGHT: 40,
  MIN_CONTAINER_HEIGHT: 60,
  RADIO_INPUT_SIZE: 18,
  INLINE_INPUT_MIN_WIDTH: 80,
  INLINE_INPUT_MAX_WIDTH: 150,
  SUGGESTIONS_MAX_HEIGHT: 200,
} as const;

/**
 * Typography constants
 */
export const QUESTION_TYPOGRAPHY = {
  FONT_SIZE_SMALL: '12px',
  FONT_SIZE_MEDIUM: '14px',
  FONT_SIZE_LARGE: '16px',
  FONT_SIZE_EXTRA_LARGE: '18px',
  LINE_HEIGHT_DEFAULT: 1.5,
  LINE_HEIGHT_RELAXED: 1.6,
  FONT_WEIGHT_NORMAL: 'normal',
  FONT_WEIGHT_BOLD: 'bold',
} as const;

/**
 * Animation and transition constants
 */
export const QUESTION_ANIMATIONS = {
  TRANSITION_DURATION: '0.2s',
  TRANSITION_EASING: 'ease',
  HOVER_TRANSITION: 'background-color 0.2s ease',
  PLACEHOLDER_OPACITY_DEFAULT: 0.6,
  PLACEHOLDER_OPACITY_FOCUS: 0.4,
} as const;

/**
 * Z-index constants for layering
 */
export const QUESTION_Z_INDEX = {
  SUGGESTIONS_DROPDOWN: 1000,
  MODAL_OVERLAY: 2000,
  TOOLTIP: 3000,
} as const;

/**
 * Breakpoint constants for responsive design
 */
export const QUESTION_BREAKPOINTS = {
  SMALL_CONTAINER: 60,
  MEDIUM_CONTAINER: 100,
  LARGE_CONTAINER: 150,
  EXTRA_LARGE_CONTAINER: 200,
} as const;

/**
 * Input type specific placeholder text
 */
export const INPUT_PLACEHOLDERS = {
  EMAIL: 'Enter your email address...',
  NUMBER: 'Enter a number...',
  PHONE: 'Enter your phone number...',
  PASSWORD: 'Enter your password...',
  TEXT: 'Enter your answer...',
  URL: 'Enter a URL...',
  DATE: 'Select a date...',
  TIME: 'Select a time...',
} as const;

/**
 * Validation message templates
 */
export const VALIDATION_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_NUMBER: 'Please enter a valid number',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_URL: 'Please enter a valid URL',
  MIN_LENGTH: 'Minimum {min} characters required',
  MAX_LENGTH: 'Maximum {max} characters allowed',
  MIN_VALUE: 'Minimum value is {min}',
  MAX_VALUE: 'Maximum value is {max}',
  RANGE_VALUE: 'Value must be between {min} and {max}',
} as const;

/**
 * Common CSS class names
 */
export const QUESTION_CSS_CLASSES = {
  CONTAINER: 'questionContainer',
  TEXT_CONTAINER: 'questionTextContainer',
  INPUT_CONTAINER: 'inputContainer',
  ERROR_CONTAINER: 'errorContainer',
  HELP_CONTAINER: 'helpContainer',
  VALIDATION_CONTAINER: 'validationContainer',
  REQUIRED_SYMBOL: 'requiredSymbol',
  QUESTION_INPUT: 'questionInput',
  QUESTION_TEXT: 'questionText',
  RADIO_GROUP: 'radioGroup',
  RADIO_OPTION: 'radioOption',
} as const;

/**
 * Timeout and delay constants
 */
export const QUESTION_TIMINGS = {
  SUGGESTION_HIDE_DELAY: 200,
  DEBOUNCE_SEARCH: 300,
  TOOLTIP_SHOW_DELAY: 500,
  ANIMATION_DURATION: 200,
} as const;
