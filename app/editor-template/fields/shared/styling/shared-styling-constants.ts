/**
 * Shared constants and options for field styling components
 */

// Font family options
export const FONT_FAMILY_OPTIONS = [
  { label: 'System Default', value: 'system-ui, -apple-system, sans-serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Helvetica', value: 'Helvetica, sans-serif' },
  { label: 'Times New Roman', value: 'Times New Roman, serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Courier New', value: 'Courier New, monospace' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Trebuchet MS', value: 'Trebuchet MS, sans-serif' },
];

// Font weight options
export const FONT_WEIGHT_OPTIONS = [
  { label: 'Light', value: '300' },
  { label: 'Normal', value: '400' },
  { label: 'Medium', value: '500' },
  { label: 'Semi Bold', value: '600' },
  { label: 'Bold', value: '700' },
  { label: 'Extra Bold', value: '800' },
];

// Text alignment options
export const TEXT_ALIGN_OPTIONS = [
  { label: 'Left', value: 'left' },
  { label: 'Center', value: 'center' },
  { label: 'Right', value: 'right' },
  { label: 'Justify', value: 'justify' },
];

// Text transform options
export const TEXT_TRANSFORM_OPTIONS = [
  { label: 'None', value: 'none' },
  { label: 'Uppercase', value: 'uppercase' },
  { label: 'Lowercase', value: 'lowercase' },
  { label: 'Capitalize', value: 'capitalize' },
];

// Popular color presets for text
export const TEXT_COLOR_PRESETS = [
  '#000000', // Black
  '#333333', // Dark Gray
  '#666666', // Medium Gray
  '#ffffff', // White
  '#ff0000', // Red
  '#00ff00', // Green
  '#0000ff', // Blue
  '#ffff00', // Yellow
  '#ff8800', // Orange
  '#8800ff', // Purple
];

// Popular color presets for backgrounds
export const BACKGROUND_COLOR_PRESETS = [
  '#ffffff', // White
  '#f8f9fa', // Light Gray
  '#e9ecef', // Gray
  '#000000', // Black
  '#ff6b6b', // Light Red
  '#51cf66', // Light Green
  '#339af0', // Light Blue
  '#ffd43b', // Light Yellow
  '#ff922b', // Light Orange
  '#da77f2', // Light Purple
];

// Progress bar color presets
export const PROGRESS_BAR_COLOR_PRESETS = {
  primary: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'],
  secondary: ['#1d4ed8', '#059669', '#d97706', '#dc2626', '#7c3aed', '#0891b2'],
  background: ['#e5e7eb', '#f3f4f6', '#d1d5db', '#9ca3af', '#6b7280', '#374151'],
};

// Button color presets
export const BUTTON_COLOR_PRESETS = [
  '#007ace',
  '#28a745',
  '#dc3545',
  '#ffc107',
  '#6f42c1',
  '#17a2b8',
];

// Input field color presets
export const INPUT_COLOR_PRESETS = [
  '#ffffff',
  '#f8f9fa',
  '#e9ecef',
  '#f0f0f0',
  '#e6f3ff',
  '#f0fff0',
];

// Canvas background color presets
export const CANVAS_BACKGROUND_PRESETS = [
  '#ffffff',
  '#f8f9fa',
  '#e9ecef',
  '#000000',
  '#f0f8ff',
  '#fff8dc',
];

// Theme-related constants for global styling defaults

// Default font size options
export const FONT_SIZE_OPTIONS = [
  { label: 'Extra Small (12px)', value: '12px' },
  { label: 'Small (14px)', value: '14px' },
  { label: 'Medium (16px)', value: '16px' },
  { label: 'Large (18px)', value: '18px' },
  { label: 'Extra Large (20px)', value: '20px' },
  { label: 'Huge (24px)', value: '24px' },
  { label: 'Giant (32px)', value: '32px' },
];

// Font size options in percentages
export const FONT_SIZE_OPTIONS_PERCENT = [
  { label: 'Extra Small (75%)', value: '75%' },
  { label: 'Small (87.5%)', value: '87.5%' },
  { label: 'Medium (100%)', value: '100%' },
  { label: 'Large (112.5%)', value: '112.5%' },
  { label: 'Extra Large (125%)', value: '125%' },
  { label: 'Huge (150%)', value: '150%' },
  { label: 'Giant (200%)', value: '200%' },
];

// Border radius options
export const BORDER_RADIUS_OPTIONS = [
  { label: 'None (0px)', value: '0px' },
  { label: 'Small (4px)', value: '4px' },
  { label: 'Medium (8px)', value: '8px' },
  { label: 'Large (12px)', value: '12px' },
  { label: 'Extra Large (16px)', value: '16px' },
  { label: 'Rounded (50%)', value: '50%' },
];

// Border radius options in percentages
export const BORDER_RADIUS_OPTIONS_PERCENT = [
  { label: 'None (0%)', value: '0%' },
  { label: 'Small (2%)', value: '2%' },
  { label: 'Medium (5%)', value: '5%' },
  { label: 'Large (10%)', value: '10%' },
  { label: 'Extra Large (15%)', value: '15%' },
  { label: 'Rounded (50%)', value: '50%' },
];

// Spacing/padding options
export const SPACING_OPTIONS = [
  { label: 'None (0px)', value: '0px' },
  { label: 'Extra Small (4px)', value: '4px' },
  { label: 'Small (8px)', value: '8px' },
  { label: 'Medium (16px)', value: '16px' },
  { label: 'Large (24px)', value: '24px' },
  { label: 'Extra Large (32px)', value: '32px' },
  { label: 'Huge (48px)', value: '48px' },
];

// Spacing options in percentages
export const SPACING_OPTIONS_PERCENT = [
  { label: 'None (0%)', value: '0%' },
  { label: 'Extra Small (1%)', value: '1%' },
  { label: 'Small (2%)', value: '2%' },
  { label: 'Medium (5%)', value: '5%' },
  { label: 'Large (10%)', value: '10%' },
  { label: 'Extra Large (15%)', value: '15%' },
  { label: 'Huge (20%)', value: '20%' },
];

// Shadow options
export const SHADOW_OPTIONS = [
  { label: 'None', value: 'none' },
  { label: 'Small', value: '0 1px 3px rgba(0, 0, 0, 0.12)' },
  { label: 'Medium', value: '0 4px 6px rgba(0, 0, 0, 0.1)' },
  { label: 'Large', value: '0 10px 15px rgba(0, 0, 0, 0.1)' },
  { label: 'Extra Large', value: '0 20px 25px rgba(0, 0, 0, 0.1)' },
  { label: 'Inner', value: 'inset 0 2px 4px rgba(0, 0, 0, 0.06)' },
];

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

// Border style options
export const BORDER_STYLE_OPTIONS = [
  { label: 'None', value: 'none' },
  { label: 'Solid', value: 'solid' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Double', value: 'double' },
  { label: 'Groove', value: 'groove' },
  { label: 'Ridge', value: 'ridge' },
  { label: 'Inset', value: 'inset' },
  { label: 'Outset', value: 'outset' },
];

// Border width options
export const BORDER_WIDTH_OPTIONS = [
  { label: 'None (0px)', value: '0px' },
  { label: 'Thin (1px)', value: '1px' },
  { label: 'Medium (2px)', value: '2px' },
  { label: 'Thick (3px)', value: '3px' },
  { label: 'Extra Thick (4px)', value: '4px' },
  { label: 'Bold (5px)', value: '5px' },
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
