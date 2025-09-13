/**
 * Animation timing and configuration constants
 * Centralizes animation-related magic numbers across the editor
 */

/**
 * Animation duration constants in milliseconds
 */
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 600,
  VALIDATION: 600,
  SCREEN_TRANSITION: 300,
  FIELD_ANIMATION: 300,
} as const;

/**
 * Animation delay constants in milliseconds
 */
export const ANIMATION_DELAYS = {
  NONE: 0,
  SHORT: 50,
  MEDIUM: 100,
  LONG: 200,
} as const;

/**
 * Animation easing constants
 */
export const ANIMATION_EASING = {
  EASE: 'ease',
  LINEAR: 'linear',
  EASE_IN_OUT: 'ease-in-out',
  EASE_OUT: 'ease-out',
  EASE_IN: 'ease-in',
  BOUNCE: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  SPRING: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
} as const;

/**
 * CSS class name constants for animations
 */
export const ANIMATION_CLASSES = {
  FIELD_ENTER: 'fieldEnter',
  FIELD_EXIT: 'fieldExit',
  FIELD_SLIDE_ENTER: 'fieldSlideEnter',
  FIELD_SLIDE_EXIT: 'fieldSlideExit',
  FIELD_SCALE_ENTER: 'fieldScaleEnter',
  FIELD_SCALE_EXIT: 'fieldScaleExit',
  SCREEN_ENTER_LEFT: 'screenEnterLeft',
  SCREEN_ENTER_RIGHT: 'screenEnterRight',
  CONTAINER_BOUNCE: 'containerBounce',
  ANIMATE_NONE: 'animateNone',
  ANIMATE_FAST: 'animateFast',
  ANIMATE_SLOW: 'animateSlow',
  VALIDATION_SUCCESS: 'validationSuccess',
  VALIDATION_ERROR: 'validationError',
  SCREEN_TRANSITION: 'screenTransition',
} as const;
