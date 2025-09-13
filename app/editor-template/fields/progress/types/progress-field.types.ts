/**
 * Progress Field Types
 *
 * Comprehensive TypeScript interfaces for Progress Bar configuration and styling.
 * Provides type definitions for accessibility, animation, labeling, interaction,
 * segments, thresholds, states, validation, borders, tracks, fills, and sidebar styles.
 *
 * Based on extensive progress bar configuration requirements and includes both
 * comprehensive configuration interfaces and simplified sidebar styling interfaces
 * for user-friendly editing experiences.
 *
 * @fileoverview Progress bar type definitions and default configurations
 */

/**
 * Accessibility configuration for progress bars
 *
 * Defines ARIA attributes and RTL support for screen readers and
 * internationalization requirements.
 *
 * @interface ProgressBarA11y
 */
export interface ProgressBarA11y {
  /** ARIA label for the progress bar */
  ariaLabel: string;
  /** Announcement behavior for screen readers */
  announce: 'polite' | 'assertive' | 'off';
  /** ID of element that labels the progress bar */
  ariaLabelledBy: string | null;
  /** ID of element that describes the progress bar */
  ariaDescribedBy: string | null;
  /** Whether to support right-to-left text direction */
  rtlAware: boolean;
}

/**
 * Indeterminate animation configuration
 *
 * Defines animation styles for progress bars with unknown completion time.
 *
 * @interface ProgressBarIndeterminate
 */
export interface ProgressBarIndeterminate {
  /** Animation style type */
  style: 'bar-sweep' | 'pulse' | 'bounce' | 'spin';
  /** Animation speed in milliseconds */
  speed: number;
}

/**
 * Animation configuration for progress bars
 *
 * Controls timing, easing, and accessibility considerations for progress bar animations.
 * Includes support for reduced motion preferences and indeterminate states.
 *
 * @interface ProgressBarAnimation
 */
export interface ProgressBarAnimation {
  /** Whether animation is enabled */
  enabled: boolean;
  /** Animation duration in milliseconds */
  duration: number;
  /** CSS easing function for animation */
  easing: 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out' | 'linear';
  /** Animation delay in milliseconds */
  delay: number;
  /** Whether to respect user's reduced motion preference */
  respectReducedMotion: boolean;
  /** Configuration for indeterminate animations */
  indeterminate: ProgressBarIndeterminate;
}

// Label configuration
export interface ProgressBarTypography {
  size: number;
  weight: number;
  color: string;
}

export interface ProgressBarLabel {
  show: boolean;
  format: 'percent' | 'value' | 'fraction' | 'custom';
  decimals: number;
  unit: string;
  locale: string | 'auto';
  formatter: ((value: number) => string) | null;
  position: 'inside' | 'outside' | 'above' | 'below';
  align: 'left' | 'center' | 'right';
  typography: ProgressBarTypography;
  padding: number;
}

// Interaction configuration
export interface ProgressBarTooltip {
  show: boolean;
  formatter: ((value: number) => string) | null;
}

export interface ProgressBarInteraction {
  scrubbable: boolean;
  keyboardStep: number;
  tooltip: ProgressBarTooltip;
  onChangeDebounce: number;
  onChangeThrottle: number;
}

// Segments configuration
export interface ProgressBarSegmentItem {
  value: number;
  color?: string;
  label?: string;
}

export interface ProgressBarSegments {
  enabled: boolean;
  gap: number;
  cap: 'square' | 'round';
  items: ProgressBarSegmentItem[];
}

// Thresholds configuration
export interface ProgressBarThresholdsConfig {
  enabled: boolean;
  precedence: 'thresholds-overrides-fill' | 'fill-overrides-thresholds';
}

// Custom style configuration for states
export interface ProgressBarCustomStyle {
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  opacity?: number;
  animation?: string;
}

// States configuration
export interface ProgressBarStates {
  error: boolean;
  successOnComplete: boolean;
  completeAt: 'max' | number;
  errorStyle: ProgressBarCustomStyle | null;
  successStyle: ProgressBarCustomStyle | null;
}

// Validation configuration
export interface ProgressBarValidation {
  clamp: boolean;
  strictRange: boolean;
}

// Border configuration
export interface ProgressBarBorder {
  color: string | null;
  width: number;
  style: 'solid' | 'dashed' | 'dotted' | 'double';
}

// Track configuration
export interface ProgressBarTrack {
  color: string;
  opacity: number;
  border: ProgressBarBorder;
  shadow: string | null;
}

// Pattern configuration
export interface ProgressBarPattern {
  type: 'stripes' | 'dots' | 'waves' | 'none';
  angle: number;
  width: number;
  gap: number;
  animated: boolean;
  speed: number;
}

// Fill configuration
export interface ProgressBarFill {
  color: string;
  gradient: string | null;
  pattern: ProgressBarPattern;
  border: ProgressBarBorder;
  blendMode: 'normal' | 'multiply' | 'overlay' | 'screen';
  opacity: number;
}

// Main configuration interface
export interface ProgressBarConfig {
  a11y: ProgressBarA11y;
  animation: ProgressBarAnimation;
  label: ProgressBarLabel;
  interaction: ProgressBarInteraction;
  segments: ProgressBarSegments;
  thresholdsConfig: ProgressBarThresholdsConfig;
  states: ProgressBarStates;
  validation: ProgressBarValidation;
  track: ProgressBarTrack;
  fill: ProgressBarFill;
}

/**
 * Simplified interface for the sidebar editor (commonly edited properties)
 *
 * Contains the most frequently adjusted properties for progress bar styling
 * in the sidebar interface. Provides user-friendly property names and
 * simplified configuration options for common styling tasks.
 *
 * @interface ProgressBarSidebarStyles
 * @example
 * ```tsx
 * const sidebarStyles: ProgressBarSidebarStyles = {
 *   primaryColor: '#4F46E5',
 *   backgroundColor: '#E6E8EC',
 *   height: 20,
 *   borderRadius: 8,
 *   showPercentage: true,
 *   percentagePosition: 'center'
 * };
 * ```
 */
export interface ProgressBarSidebarStyles {
  // Basic styling properties
  /** Filling color for the progress bar */
  primaryColor: string;
  /** Default color for the track background */
  backgroundColor: string;
  /** Border color for the progress bar */
  borderColor: string;
  /** Border radius in pixels - applies to both track and fill for consistency */
  borderRadius: number;
  /** Border width in pixels */
  borderWidth: number;
  /** Height of the progress bar in pixels */
  height: number;

  // Effects styling properties
  /** Whether to apply gradient effect to the fill */
  gradient: boolean;
  /** Whether to animate the progress bar */
  animated: boolean;
  /** Animation speed in seconds */
  animationSpeed: number;
  /** Opacity value between 0 and 1 */
  opacity: number;

  // Percentage display styling
  /** Whether to show percentage text */
  showPercentage: boolean;
  /** Position of percentage text within the progress bar */
  percentagePosition: 'left' | 'center' | 'right';
  /** Color of the percentage text */
  percentageColor: string;
  /** Font family for percentage text */
  percentageFontFamily: string;
  /** Font size for percentage text in pixels */
  percentageFontSize: number;
  /** Font weight for percentage text */
  percentageFontWeight: string | number;
  /** Font style for percentage text */
  percentageFontStyle: 'normal' | 'italic';
  /** Text shadow CSS value for percentage text */
  percentageTextShadow: string;

  // Label text styling
  /** Color of the label text */
  labelColor: string;
  /** Font size for label text in pixels */
  labelFontSize: number;
  /** Font family for label text */
  labelFontFamily?: string;
  /** Font weight for label text */
  labelFontWeight?: string | number;
  /** Position of the label */
  labelPosition?: 'inside' | 'top' | 'bottom' | 'none';

  // Container styling
  /** Background color of the container */
  containerBackgroundColor?: string;
  /** Padding of the container in pixels */
  containerPadding?: number;
  /** Border radius of the container in pixels */
  containerBorderRadius?: number;
  /** Box shadow CSS value */
  boxShadow?: string;

  // Gradient styling
  /** Secondary color for gradient */
  secondaryColor?: string;
  /** Direction of gradient */
  gradientDirection?: 'horizontal' | 'vertical' | 'diagonal';
}

/**
 * Default comprehensive progress bar configuration
 *
 * Provides sensible defaults for all progress bar configuration options.
 * Used as a baseline for creating new progress bar instances with full
 * feature support including accessibility, animations, and interactions.
 *
 * @constant DEFAULT_PROGRESS_BAR_CONFIG
 */
export const DEFAULT_PROGRESS_BAR_CONFIG: ProgressBarConfig = {
  a11y: {
    ariaLabel: 'File upload progress',
    announce: 'polite',
    ariaLabelledBy: null,
    ariaDescribedBy: null,
    rtlAware: true,
  },
  animation: {
    enabled: true,
    duration: 300,
    easing: 'ease-out',
    delay: 0,
    respectReducedMotion: true,
    indeterminate: { style: 'bar-sweep', speed: 900 },
  },
  label: {
    show: true,
    format: 'percent',
    decimals: 0,
    unit: '%',
    locale: 'auto',
    formatter: null,
    position: 'inside',
    align: 'center',
    typography: { size: 12, weight: 600, color: '#ffffff' },
    padding: 4,
  },
  interaction: {
    scrubbable: false,
    keyboardStep: 1,
    tooltip: { show: false, formatter: null },
    onChangeDebounce: 0,
    onChangeThrottle: 0,
  },
  segments: {
    enabled: false,
    gap: 0,
    cap: 'square',
    items: [],
  },
  thresholdsConfig: {
    enabled: true,
    precedence: 'thresholds-overrides-fill',
  },
  states: {
    error: false,
    successOnComplete: true,
    completeAt: 'max',
    errorStyle: null,
    successStyle: null,
  },
  validation: {
    clamp: true,
    strictRange: true,
  },
  track: {
    color: '#E6E8EC',
    opacity: 1,
    border: { color: null, width: 0, style: 'solid' },
    shadow: null,
  },
  fill: {
    color: '#4F46E5',
    gradient: null,
    pattern: {
      type: 'stripes',
      angle: 45,
      width: 6,
      gap: 6,
      animated: true,
      speed: 700,
    },
    border: { color: null, width: 0, style: 'solid' },
    blendMode: 'normal',
    opacity: 1,
  },
};

/**
 * Default sidebar styles for progress bar editor
 *
 * Simplified default configuration optimized for the sidebar editing interface.
 * Contains user-friendly defaults for the most commonly adjusted properties
 * in the progress bar styler component.
 *
 * @constant DEFAULT_SIDEBAR_STYLES
 * @example
 * ```tsx
 * // Use as base for new progress bar styles
 * const customStyles = {
 *   ...DEFAULT_SIDEBAR_STYLES,
 *   primaryColor: '#10B981',
 *   height: 24
 * };
 * ```
 */
export const DEFAULT_SIDEBAR_STYLES: ProgressBarSidebarStyles = {
  // Basic colors (user-friendly names)
  primaryColor: '#4F46E5', // Filling color
  backgroundColor: '#E6E8EC', // Default color
  borderColor: '#d1d5db', // Border color
  borderRadius: 8, // Applies to both track and fill for consistency
  borderWidth: 0,
  height: 20,

  // Effects styling
  gradient: false,
  animated: false,
  animationSpeed: 1,
  opacity: 1,

  // Label styling
  showPercentage: true,
  percentagePosition: 'center',
  percentageColor: '#ffffff',
  percentageFontFamily: 'system-ui, -apple-system, sans-serif',
  percentageFontSize: 12,
  percentageFontWeight: '600',
  percentageFontStyle: 'normal',
  percentageTextShadow: '',

  // Label text
  labelColor: '#374151',
  labelFontSize: 14,
};
