/**
 * Screen navigator constants
 */

/**
 * Navigation arrow symbols
 */
export const NAVIGATION_SYMBOLS = {
  PREVIOUS: '←',
  NEXT: '→',
} as const;

/**
 * Accessibility titles for navigation buttons
 */
export const NAVIGATION_TITLES = {
  SINGLE_PAGE: 'Single page',
  PREVIOUS_PAGE: 'Previous page',
  NEXT_PAGE: 'Next page',
} as const;

/**
 * Text labels for navigation display
 */
export const NAVIGATION_TEXT = {
  PAGE_PREFIX: 'Page',
  PAGE_SEPARATOR: ' of ',
  SCREENS_TOTAL: ' screens total',
} as const;

/**
 * Navigation boundary and limit values
 */
export const NAVIGATION_LIMITS = {
  FIRST_SCREEN_INDEX: 0,
  MIN_SCREENS_FOR_NAVIGATION: 1,
} as const;
