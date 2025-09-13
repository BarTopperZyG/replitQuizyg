/**
 * Input Styler Utility Functions
 *
 * Contains utility functions for:
 * - Style value extraction with defaults
 * - Color conversion and handling
 * - Form value parsing and validation
 */

import type { HSBColor } from '../../../core/utils/color-utils';
import { hexToHsb, hsbObjectToHex } from '../../../core/utils/color-utils';
import {
  DEFAULT_COLORS,
  DEFAULT_DIMENSIONS,
  DEFAULT_STYLES,
} from '../constants/input-styler.constants';

/**
 * Gets a style value from the styles object with a fallback default
 * @param inputStyles - The input styles object
 * @param property - The property name to retrieve
 * @param defaultValue - The default value if property doesn't exist
 * @returns The style value or default
 */
export function getStyleValue(
  inputStyles: Record<string, unknown> | null,
  property: string,
  defaultValue: string | number | boolean = ''
): string | number | boolean {
  const value = inputStyles?.[property];
  if (value === null || value === undefined) {
    return defaultValue;
  }
  return value as string | number | boolean;
}

/**
 * Gets initial color state for color pickers
 * @param inputStyles - The input styles object
 * @returns Object containing HSB color states for all color properties
 */
export function getInitialColorStates(inputStyles: Record<string, unknown> | null) {
  return {
    backgroundColor: hexToHsb(
      String(getStyleValue(inputStyles, 'backgroundColor', DEFAULT_COLORS.BACKGROUND))
    ),
    textColor: hexToHsb(String(getStyleValue(inputStyles, 'textColor', DEFAULT_COLORS.TEXT))),
    borderColor: hexToHsb(String(getStyleValue(inputStyles, 'borderColor', DEFAULT_COLORS.BORDER))),
  };
}

/**
 * Creates a color change handler function
 * @param setColorState - State setter for the color
 * @param onStyleChange - Callback to notify parent of style changes
 * @param propertyName - The CSS property name being changed
 * @returns Color change handler function
 */
export function createColorChangeHandler(
  setColorState: (color: HSBColor) => void,
  onStyleChange: (property: string, value: string) => void,
  propertyName: string
) {
  return (color: HSBColor) => {
    setColorState(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange(propertyName, hexValue);
  };
}

/**
 * Parses integer input with fallback
 * @param value - The string value to parse
 * @param fallback - The fallback value if parsing fails
 * @returns Parsed integer or fallback
 */
export function parseIntWithFallback(value: string, fallback: number): number {
  return parseInt(value) || fallback;
}

/**
 * Creates a number input change handler
 * @param onStyleChange - Callback to notify parent of style changes
 * @param propertyName - The CSS property name being changed
 * @param fallback - The fallback value if parsing fails
 * @returns Number input change handler function
 */
export function createNumberInputHandler(
  onStyleChange: (property: string, value: string | number | boolean) => void,
  propertyName: string,
  fallback: number
) {
  return (value: string) => {
    const numericValue = parseIntWithFallback(value, fallback);
    onStyleChange(propertyName, numericValue);
  };
}

/**
 * Gets default values for all styling properties
 * @returns Object containing all default styling values
 */
export function getDefaultStyleValues() {
  return {
    backgroundColor: DEFAULT_COLORS.BACKGROUND,
    textColor: DEFAULT_COLORS.TEXT,
    borderColor: DEFAULT_COLORS.BORDER,
    borderWidth: DEFAULT_DIMENSIONS.BORDER_WIDTH,
    borderStyle: DEFAULT_STYLES.BORDER_STYLE,
    height: DEFAULT_DIMENSIONS.HEIGHT,
    borderRadius: DEFAULT_DIMENSIONS.BORDER_RADIUS,
    fontSize: DEFAULT_DIMENSIONS.FONT_SIZE,
  };
}
