/**
 * Theme-related constants and styling options
 * Imports shared styling constants and adds theme-specific ones
 */

// Re-export commonly used styling constants for theme
export {
  FONT_FAMILY_OPTIONS,
  FONT_WEIGHT_OPTIONS,
  FONT_SIZE_OPTIONS,
  FONT_SIZE_OPTIONS_PERCENT,
  BORDER_RADIUS_OPTIONS,
  BORDER_RADIUS_OPTIONS_PERCENT,
  SPACING_OPTIONS,
  SPACING_OPTIONS_PERCENT,
  SHADOW_OPTIONS,
} from '../../fields/shared/styling/shared-styling-constants';

// Theme color presets (for primary/secondary theme colors)
export const THEME_COLOR_PRESETS = [
  '#3b82f6', // Blue
  '#10b981', // Green
  '#f59e0b', // Yellow
  '#ef4444', // Red
  '#8b5cf6', // Purple
  '#06b6d4', // Cyan
  '#84cc16', // Lime
  '#f97316', // Orange
  '#ec4899', // Pink
  '#6366f1', // Indigo
  '#14b8a6', // Teal
  '#a855f7', // Violet
];

// Default theme values
export const DEFAULT_THEME_VALUES = {
  primaryColor: '#3b82f6',
  secondaryColor: '#6b7280',
  textColor: '#1f2937',
  backgroundColor: '#ffffff',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  fontSize: '16px',
  fontWeight: '400',
  borderRadius: '8px',
  spacing: '16px',
  shadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  unit: 'px' as const,
};
