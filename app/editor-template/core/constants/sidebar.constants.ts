/**
 * Sidebar component constants
 */

/**
 * Default values for template creation
 */
export const TEMPLATE_DEFAULTS = {
  ID_PREFIX: 'template-',
  TITLE_NEW: 'New Template',
  TITLE_AUTO_SAVED: 'Auto-saved Template',
  BRAND: 'QuizYG',
  DESCRIPTION_PREFIX: 'Template with',
  CONTAINERS_SUFFIX: ' containers',
  FIELD_ASSIGNMENTS_SUFFIX: ' field assignments',
} as const;

/**
 * Success and status notification messages
 */
export const NOTIFICATION_MESSAGES = {
  TEMPLATE_CREATED_SUCCESS: 'Template created successfully!',
  TEMPLATE_UPDATED_SUCCESS: 'Template updated successfully!',
  CONTAINERS_SAVED_SUCCESS: (count: number) => `${count} containers saved successfully!`,
  CONTAINERS_UPDATED_SUCCESS: (count: number) => `${count} containers updated successfully!`,
} as const;

/**
 * Positioning and sizing limits for containers
 */
export const POSITION_LIMITS = {
  MIN_VALUE: 0,
  MAX_PERCENTAGE: 100,
  MIN_SIZE_PERCENTAGE: 1,
  STEP_SIZE: 1,
} as const;

/**
 * Auto-save configuration settings
 */
export const AUTO_SAVE_CONFIG = {
  DELAY_MS: 100,
  SESSION_STORAGE_KEY: 'selected-template',
} as const;

/**
 * Button configuration for sidebar actions
 */
export const BUTTON_CONFIG = {
  SAVE_VARIANT: 'primary',
  SAVE_SIZE: 'slim',
  SAVE_LABEL: 'Save template',
  SAVE_TEXT: 'Save',
} as const;

/**
 * Inline styles for question navigation container
 */
export const QUESTION_NAVIGATION_STYLES = {
  CONTAINER: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    margin: '16px',
    padding: '12px',
    background: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #e9ecef',
  },
  BUTTON_BASE: {
    padding: '8px 16px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    fontWeight: '500',
    fontSize: '13px',
  },
  BUTTON_ENABLED: {
    background: '#ffffff',
    cursor: 'pointer',
  },
  BUTTON_DISABLED: {
    background: '#f3f4f6',
    cursor: 'not-allowed',
  },
  QUESTION_TEXT: {
    fontWeight: '600',
    color: '#374151',
    fontSize: '14px',
    minWidth: '120px',
    textAlign: 'center' as const,
  },
} as const;

/**
 * Text labels for question navigation
 */
export const QUESTION_NAVIGATION_TEXT = {
  PREVIOUS: '← Previous',
  NEXT: 'Next →',
  QUESTION_PREFIX: 'Question',
  QUESTION_SEPARATOR: ' of ',
} as const;

/**
 * UI constants
 */
export const UI_CONSTANTS = {
  PERCENTAGE_SUFFIX: '%',
  SPACE_BETWEEN_ALIGNMENT: 'space-between',
} as const;

/**
 * Field constraints
 */
export const FIELD_CONSTRAINTS = {
  STEP: 1,
  MIN_POSITION: 0,
  MIN_SIZE: 1,
  MIN_Z_INDEX: 0,
  MAX_Z_INDEX: 999,
} as const;

/**
 * Tab configuration
 */
export const TAB_CONFIG = {
  ACTIVE_CLASS_SUFFIX: 'Active',
  TABS: [
    { value: 'properties', label: 'Properties' },
    { value: 'json', label: 'JSON' },
    { value: 'components', label: 'Components' },
  ],
} as const;
