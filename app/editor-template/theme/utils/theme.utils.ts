/**
 * Theme domain utility functions
 */

import type { ThemeStyles, ColorPalette } from '../types/theme.types';
import { DEFAULT_THEME_VALUES } from '../constants/styling-constants';

/**
 * Converts theme styles to CSS custom properties (CSS variables)
 * @param themeStyles - Theme styles object
 * @returns Object with CSS custom properties
 */
export function convertToCustomProperties(themeStyles: ThemeStyles | null): Record<string, string> {
  const styles = themeStyles || {};

  return {
    '--theme-primary-color': styles.primaryColor || DEFAULT_THEME_VALUES.primaryColor,
    '--theme-secondary-color': styles.secondaryColor || DEFAULT_THEME_VALUES.secondaryColor,
    '--theme-text-color': styles.textColor || DEFAULT_THEME_VALUES.textColor,
    '--theme-background-color': styles.backgroundColor || DEFAULT_THEME_VALUES.backgroundColor,
    '--theme-font-family': styles.fontFamily || DEFAULT_THEME_VALUES.fontFamily,
    '--theme-font-size': styles.fontSize || DEFAULT_THEME_VALUES.fontSize,
    '--theme-font-weight': styles.fontWeight || DEFAULT_THEME_VALUES.fontWeight,
    '--theme-border-radius': styles.borderRadius || DEFAULT_THEME_VALUES.borderRadius,
    '--theme-spacing': styles.spacing || DEFAULT_THEME_VALUES.spacing,
    '--theme-shadow': styles.shadow || DEFAULT_THEME_VALUES.shadow,
  };
}

/**
 * Converts a value between px and % units
 * @param value - Value to convert (e.g., "16px" or "10%")
 * @param fromUnit - Source unit
 * @param toUnit - Target unit
 * @returns Converted value
 */
export function convertUnit(value: string, fromUnit: 'px' | '%', toUnit: 'px' | '%'): string {
  if (fromUnit === toUnit) return value;

  const numericValue = parseFloat(value);
  if (isNaN(numericValue)) return value;

  if (fromUnit === 'px' && toUnit === '%') {
    // Convert px to % (approximate conversion based on common viewport)
    return `${Math.round(numericValue * 0.1)}%`;
  } else if (fromUnit === '%' && toUnit === 'px') {
    // Convert % to px (approximate conversion based on common viewport)
    return `${Math.round(numericValue * 10)}px`;
  }

  return value;
}

/**
 * Converts all theme values from one unit to another
 * @param themeStyles - Theme styles object
 * @param newUnit - Target unit
 * @returns Theme styles with converted units
 */
export function convertThemeUnit(themeStyles: ThemeStyles, newUnit: 'px' | '%'): ThemeStyles {
  const currentUnit = themeStyles.unit || 'px';
  if (currentUnit === newUnit) return themeStyles;

  const convertedStyles: ThemeStyles = { ...themeStyles, unit: newUnit };

  // Convert size-based properties
  if (themeStyles.fontSize) {
    convertedStyles.fontSize = convertUnit(themeStyles.fontSize, currentUnit, newUnit);
  }
  if (themeStyles.borderRadius) {
    convertedStyles.borderRadius = convertUnit(themeStyles.borderRadius, currentUnit, newUnit);
  }
  if (themeStyles.spacing) {
    convertedStyles.spacing = convertUnit(themeStyles.spacing, currentUnit, newUnit);
  }

  return convertedStyles;
}

/**
 * Creates a color palette from theme colors
 * @param themeStyles - Theme styles object
 * @returns Color palette object
 */
export function createColorPalette(themeStyles: ThemeStyles): ColorPalette {
  return {
    primary: themeStyles.primaryColor || DEFAULT_THEME_VALUES.primaryColor,
    secondary: themeStyles.secondaryColor || DEFAULT_THEME_VALUES.secondaryColor,
    text: themeStyles.textColor || DEFAULT_THEME_VALUES.textColor,
    background: themeStyles.backgroundColor || DEFAULT_THEME_VALUES.backgroundColor,
  };
}

/**
 * Validates if a color string is valid
 * @param color - Color string to validate
 * @returns True if valid color
 */
export function isValidColor(color: string): boolean {
  if (!color) return false;

  // Check for hex colors
  if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) return true;

  // Check for rgb/rgba colors
  if (/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/.test(color)) return true;
  if (/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*(0?\.\d+|1|0)\)$/.test(color)) return true;

  // Check for named colors (basic check)
  const namedColors = [
    'red',
    'blue',
    'green',
    'black',
    'white',
    'gray',
    'yellow',
    'orange',
    'purple',
    'pink',
    'brown',
  ];
  if (namedColors.includes(color.toLowerCase())) return true;

  return false;
}

/**
 * Validates if a size value is valid (px or % unit)
 * @param value - Size value to validate
 * @returns True if valid size
 */
export function isValidSize(value: string): boolean {
  if (!value) return false;

  // Check for px values
  if (/^\d+(\.\d+)?px$/.test(value)) return true;

  // Check for % values
  if (/^\d+(\.\d+)?%$/.test(value)) return true;

  // Check for unitless numbers (treated as px)
  if (/^\d+(\.\d+)?$/.test(value)) return true;

  return false;
}

/**
 * Merges theme styles with defaults
 * @param customStyles - Custom theme styles
 * @param defaults - Default theme values
 * @returns Merged theme styles
 */
export function mergeThemeStyles(
  customStyles: ThemeStyles | null,
  defaults: ThemeStyles = DEFAULT_THEME_VALUES
): ThemeStyles {
  if (!customStyles) return defaults;

  return {
    ...defaults,
    ...customStyles,
  };
}

/**
 * Generates CSS string from theme styles
 * @param themeStyles - Theme styles object
 * @returns CSS string with custom properties
 */
export function generateThemeCSS(themeStyles: ThemeStyles | null): string {
  const customProperties = convertToCustomProperties(themeStyles);

  const cssRules = Object.entries(customProperties)
    .map(([property, value]) => `  ${property}: ${value};`)
    .join('\n');

  return `:root {\n${cssRules}\n}`;
}
