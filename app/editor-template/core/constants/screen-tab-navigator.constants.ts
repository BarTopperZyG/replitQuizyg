/**
 * Screen tab navigator constants
 */

/**
 * Text labels for tab navigation
 */
export const TAB_TEXT = {
  SCREEN_PREFIX: 'Screen',
  SCREENS_TOTAL_SUFFIX: ' screens total',
  SWITCH_TO_SCREEN_PREFIX: 'Switch to Screen',
} as const;

/**
 * Limits and thresholds for tab behavior
 */
export const TAB_LIMITS = {
  MIN_SCREEN_COUNT: 1,
  SINGLE_SCREEN_COUNT: 1,
} as const;

/**
 * CSS class names for tab styling
 */
export const TAB_STYLES = {
  ACTIVE_TAB: 'activeTab',
} as const;
