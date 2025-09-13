import { useCallback, useEffect, useRef, useState } from 'react';
import { ANIMATION_DURATIONS, ANIMATION_CLASSES } from '../constants/animation.constants';

/**
 * Animation types for field transitions
 */
export enum AnimationType {
  FADE = 'fade',
  SLIDE = 'slide',
  SCALE = 'scale',
  BOUNCE = 'bounce',
  NONE = 'none',
}

/**
 * Animation direction for transitions
 */
export enum AnimationDirection {
  IN = 'in',
  OUT = 'out',
  LEFT = 'left',
  RIGHT = 'right',
  UP = 'up',
  DOWN = 'down',
}

/**
 * Animation speed presets
 */
export enum AnimationSpeed {
  FAST = 'fast',
  NORMAL = 'normal',
  SLOW = 'slow',
}

/**
 * Field animation configuration
 */
export interface AnimationConfig {
  type: AnimationType;
  direction?: AnimationDirection;
  speed?: AnimationSpeed;
  delay?: number;
  duration?: number;
  easing?: string;
}

/**
 * Default animation configurations
 */
export const DEFAULT_ANIMATIONS: Record<string, AnimationConfig> = {
  fieldEnter: {
    type: AnimationType.FADE,
    direction: AnimationDirection.IN,
    speed: AnimationSpeed.NORMAL,
  },
  fieldExit: {
    type: AnimationType.FADE,
    direction: AnimationDirection.OUT,
    speed: AnimationSpeed.NORMAL,
  },
  screenTransition: {
    type: AnimationType.SLIDE,
    direction: AnimationDirection.LEFT,
    speed: AnimationSpeed.NORMAL,
  },
  progressUpdate: {
    type: AnimationType.SCALE,
    speed: AnimationSpeed.FAST,
  },
  validation: {
    type: AnimationType.BOUNCE,
    speed: AnimationSpeed.FAST,
  },
};

/**
 * Generates CSS class names for animations
 * @param config Animation configuration
 * @returns CSS class name
 */
export function getAnimationClassName(config: AnimationConfig): string {
  const { type, direction, speed } = config;

  let className = '';

  switch (type) {
    case AnimationType.FADE:
      className =
        direction === AnimationDirection.IN
          ? ANIMATION_CLASSES.FIELD_ENTER
          : ANIMATION_CLASSES.FIELD_EXIT;
      break;
    case AnimationType.SLIDE:
      if (direction === AnimationDirection.IN) {
        className = ANIMATION_CLASSES.FIELD_SLIDE_ENTER;
      } else if (direction === AnimationDirection.OUT) {
        className = ANIMATION_CLASSES.FIELD_SLIDE_EXIT;
      } else if (direction === AnimationDirection.LEFT) {
        className = ANIMATION_CLASSES.SCREEN_ENTER_LEFT;
      } else if (direction === AnimationDirection.RIGHT) {
        className = ANIMATION_CLASSES.SCREEN_ENTER_RIGHT;
      }
      break;
    case AnimationType.SCALE:
      className =
        direction === AnimationDirection.IN
          ? ANIMATION_CLASSES.FIELD_SCALE_ENTER
          : ANIMATION_CLASSES.FIELD_SCALE_EXIT;
      break;
    case AnimationType.BOUNCE:
      className = ANIMATION_CLASSES.CONTAINER_BOUNCE;
      break;
    case AnimationType.NONE:
      className = ANIMATION_CLASSES.ANIMATE_NONE;
      break;
  }

  // Add speed modifier
  if (speed === AnimationSpeed.FAST) {
    className += ` ${ANIMATION_CLASSES.ANIMATE_FAST}`;
  } else if (speed === AnimationSpeed.SLOW) {
    className += ` ${ANIMATION_CLASSES.ANIMATE_SLOW}`;
  }

  return className.trim();
}

/**
 * Hook for managing field animations
 * @param initialConfig Initial animation configuration
 * @returns Animation utilities
 */
export function useFieldAnimation(initialConfig?: AnimationConfig) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState<AnimationConfig | null>(
    initialConfig || null
  );
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Starts an animation with the given configuration
   */
  const startAnimation = useCallback((config: AnimationConfig) => {
    setCurrentAnimation(config);
    setIsAnimating(true);

    // Clear any existing timeout
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }

    // Set timeout based on animation duration
    const duration =
      config.duration ||
      (config.speed === AnimationSpeed.FAST
        ? ANIMATION_DURATIONS.FAST
        : ANIMATION_DURATIONS.NORMAL);
    animationTimeoutRef.current = setTimeout(
      () => {
        setIsAnimating(false);
        setCurrentAnimation(null);
      },
      duration + (config.delay || 0)
    );
  }, []);

  /**
   * Stops the current animation
   */
  const stopAnimation = useCallback(() => {
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
      animationTimeoutRef.current = null;
    }
    setIsAnimating(false);
    setCurrentAnimation(null);
  }, []);

  /**
   * Gets the current animation class name
   */
  const getAnimationClass = useCallback(() => {
    if (!currentAnimation || !isAnimating) return '';
    return getAnimationClassName(currentAnimation);
  }, [currentAnimation, isAnimating]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  return {
    isAnimating,
    currentAnimation,
    startAnimation,
    stopAnimation,
    getAnimationClass,
  };
}

/**
 * Hook for screen transition animations
 * @returns Screen transition utilities
 */
export function useScreenTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState<AnimationDirection>(
    AnimationDirection.LEFT
  );

  /**
   * Triggers a screen transition
   * @param direction Transition direction
   * @param callback Optional callback after transition
   */
  const triggerTransition = useCallback((direction: AnimationDirection, callback?: () => void) => {
    setTransitionDirection(direction);
    setIsTransitioning(true);

    setTimeout(() => {
      setIsTransitioning(false);
      if (callback) {
        callback();
      }
    }, ANIMATION_DURATIONS.SCREEN_TRANSITION); // Match CSS animation duration
  }, []);

  /**
   * Gets the transition class name
   */
  const getTransitionClass = useCallback(() => {
    if (!isTransitioning) return '';

    switch (transitionDirection) {
      case AnimationDirection.LEFT:
        return ANIMATION_CLASSES.SCREEN_ENTER_LEFT;
      case AnimationDirection.RIGHT:
        return ANIMATION_CLASSES.SCREEN_ENTER_RIGHT;
      default:
        return ANIMATION_CLASSES.SCREEN_TRANSITION;
    }
  }, [isTransitioning, transitionDirection]);

  return {
    isTransitioning,
    triggerTransition,
    getTransitionClass,
  };
}

/**
 * Hook for validation animations
 * @returns Validation animation utilities
 */
export function useValidationAnimation() {
  const [validationState, setValidationState] = useState<'success' | 'error' | null>(null);
  const validationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Triggers a validation animation
   * @param isValid Whether the validation was successful
   */
  const triggerValidation = useCallback((isValid: boolean) => {
    setValidationState(isValid ? 'success' : 'error');

    // Clear any existing timeout
    if (validationTimeoutRef.current) {
      clearTimeout(validationTimeoutRef.current);
    }

    // Reset after animation completes
    validationTimeoutRef.current = setTimeout(() => {
      setValidationState(null);
    }, ANIMATION_DURATIONS.VALIDATION); // Match CSS animation duration
  }, []);

  /**
   * Gets the validation class name
   */
  const getValidationClass = useCallback(() => {
    if (!validationState) return '';
    return validationState === 'success'
      ? ANIMATION_CLASSES.VALIDATION_SUCCESS
      : ANIMATION_CLASSES.VALIDATION_ERROR;
  }, [validationState]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (validationTimeoutRef.current) {
        clearTimeout(validationTimeoutRef.current);
      }
    };
  }, []);

  return {
    validationState,
    triggerValidation,
    getValidationClass,
  };
}

/**
 * Utility function to check if animations should be reduced
 * @returns Whether to reduce animations
 */
export function shouldReduceAnimations(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Creates a delay for animations
 * @param ms Milliseconds to delay
 * @returns Promise that resolves after delay
 */
export function animationDelay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
