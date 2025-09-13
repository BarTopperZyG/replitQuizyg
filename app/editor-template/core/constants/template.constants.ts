/**
 * Template operation constants for consistent template management
 */

/**
 * Template operation types
 */
export const TEMPLATE_OPERATIONS = {
  REPLACE: 'replace',
  MERGE: 'merge',
  CREATE: 'create',
  UPDATE: 'update',
} as const;

/**
 * Template storage keys for localStorage
 */
export const TEMPLATE_STORAGE_KEYS = {
  CONTAINER_TEMPLATES: 'quiz-editor-container-templates',
  CURRENT_TEMPLATE_ID: 'quiz-editor-current-template-id',
  AUTO_SAVE_ENABLED: 'quiz-editor-auto-save-enabled',
} as const;

/**
 * Template naming and formatting
 */
export const TEMPLATE_NAMING = {
  DEFAULT_NAME: 'My Template',
  NAME_SEPARATOR: ' - ',
  SPACE_CHARACTER: ' ',
  DESCRIPTION_SINGLE: 'Template with 1 container',
  DESCRIPTION_PREFIX: 'Template with',
  DESCRIPTION_MULTIPLE: 'containers',
} as const;

/**
 * Template validation and limits
 */
export const TEMPLATE_LIMITS = {
  MAX_CONTAINERS: 50,
  MAX_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 500,
  MIN_CONTAINERS_FOR_SAVE: 1,
} as const;

/**
 * Template error messages
 */
export const TEMPLATE_ERROR_MESSAGES = {
  NOT_FOUND: 'Template not found. The template may have been deleted. Please start a new template.',
  NO_CONTAINERS: 'Cannot save template: No containers found',
  SAVE_FAILED_PREFIX: 'Failed to save template: ',
  CREATE_FAILED_PREFIX: 'Failed to create new template: ',
  LOAD_FAILED_PREFIX: 'Failed to load template: ',
  INVALID_DATA: 'Invalid template data',
  LIMIT_EXCEEDED: 'Template container limit exceeded',
} as const;

/**
 * Template success messages
 */
export const TEMPLATE_SUCCESS_MESSAGES = {
  SAVE_SUCCESS: 'Template saved successfully!',
  CREATE_SUCCESS: 'Template created successfully!',
  LOAD_SUCCESS: 'Template loaded successfully!',
  DELETE_SUCCESS: 'Template deleted successfully!',
  UPDATE_SUCCESS: 'Template updated successfully!',
} as const;

/**
 * Template ID generation
 */
export const TEMPLATE_ID = {
  PREFIX: 'template',
  SEPARATOR: '_',
  CONTAINER_PREFIX: 'container',
  FIELD_ASSIGNMENT_PREFIX: 'field-assignment',
} as const;
