/**
 * Constants for hook functionality and state management
 *
 * Contains configuration values for custom hooks including:
 * - Session storage keys and timing constants
 * - Template loading and initialization settings
 * - State management defaults
 */

/**
 * Session storage configuration for template management
 */
export const SESSION_STORAGE = {
  /** Key for storing selected template data */
  SELECTED_TEMPLATE_KEY: 'selected-template',
} as const;

/**
 * Timing constants for template loading operations
 */
export const TEMPLATE_LOADING_TIMING = {
  /** Delay before removing session storage to allow auto-save logic to check */
  SESSION_CLEANUP_DELAY: 500,
} as const;

/**
 * Default state values for editor initialization
 */
export const EDITOR_STATE_DEFAULTS = {
  /** Default containers array */
  CONTAINERS: [] as const,
  /** Default selected container ID */
  SELECTED_CONTAINER_ID: null,
  /** Default dragging state */
  IS_DRAGGING: false,
  /** Default template ID */
  CURRENT_TEMPLATE_ID: null,
};
