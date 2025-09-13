/**
 * Media Styler Utility Functions
 *
 * Contains utility functions for:
 * - Style value retrieval with defaults
 * - Input change handlers
 * - Value parsing and validation
 */

import { CSS_PROPERTIES, DEFAULT_VALUES, INPUT_CONFIG } from '../constants/media-styler.constants';

/**
 * Gets a style value from the styles object with a fallback default
 * @param logoStyles - The styles object
 * @param property - The CSS property name
 * @param defaultValue - The default value to use if property is not found
 * @returns The style value or default
 */
export function getStyleValue(
  logoStyles: Record<string, unknown> | null,
  property: string,
  defaultValue: string | number | boolean = DEFAULT_VALUES.EMPTY_STRING
): string | number | boolean {
  const value = logoStyles?.[property] ?? defaultValue;
  return value as string | number | boolean;
}

/**
 * Parses an integer value with a fallback
 * @param value - The string value to parse
 * @param fallback - The fallback value if parsing fails
 * @returns Parsed integer or fallback
 */
export function parseIntWithFallback(value: string, fallback: number): number {
  const parsed = parseInt(value);
  return isNaN(parsed) ? fallback : parsed;
}

/**
 * Parses a float value with a fallback
 * @param value - The string value to parse
 * @param fallback - The fallback value if parsing fails
 * @returns Parsed float or fallback
 */
export function parseFloatWithFallback(value: string, fallback: number): number {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? fallback : parsed;
}

/**
 * Creates a change handler for width property
 * @param onStyleChange - The style change callback
 * @returns Change handler function
 */
export function createWidthChangeHandler(
  onStyleChange: (property: string, value: string | number | boolean) => void
): (value: string) => void {
  return (value: string) => {
    onStyleChange(CSS_PROPERTIES.WIDTH, parseIntWithFallback(value, DEFAULT_VALUES.WIDTH));
  };
}

/**
 * Creates a change handler for height property
 * @param onStyleChange - The style change callback
 * @returns Change handler function
 */
export function createHeightChangeHandler(
  onStyleChange: (property: string, value: string | number | boolean) => void
): (value: string) => void {
  return (value: string) => {
    onStyleChange(CSS_PROPERTIES.HEIGHT, parseIntWithFallback(value, DEFAULT_VALUES.HEIGHT));
  };
}

/**
 * Creates a change handler for border radius property
 * @param onStyleChange - The style change callback
 * @returns Change handler function
 */
export function createBorderRadiusChangeHandler(
  onStyleChange: (property: string, value: string | number | boolean) => void
): (value: string) => void {
  return (value: string) => {
    onStyleChange(
      CSS_PROPERTIES.BORDER_RADIUS,
      parseIntWithFallback(value, DEFAULT_VALUES.BORDER_RADIUS)
    );
  };
}

/**
 * Creates a change handler for opacity property
 * @param onStyleChange - The style change callback
 * @returns Change handler function
 */
export function createOpacityChangeHandler(
  onStyleChange: (property: string, value: string | number | boolean) => void
): (value: string) => void {
  return (value: string) => {
    const opacity = parseFloatWithFallback(value, DEFAULT_VALUES.OPACITY);
    // Clamp opacity between min and max values
    const clampedOpacity = Math.max(
      INPUT_CONFIG.OPACITY_MIN,
      Math.min(INPUT_CONFIG.OPACITY_MAX, opacity)
    );
    onStyleChange(CSS_PROPERTIES.OPACITY, clampedOpacity);
  };
}

/**
 * Gets the width value with default
 * @param logoStyles - The styles object
 * @returns Width value or default
 */
export function getWidthValue(logoStyles: Record<string, unknown> | null): string {
  return String(getStyleValue(logoStyles, CSS_PROPERTIES.WIDTH, DEFAULT_VALUES.WIDTH));
}

/**
 * Gets the height value with default
 * @param logoStyles - The styles object
 * @returns Height value or default
 */
export function getHeightValue(logoStyles: Record<string, unknown> | null): string {
  return String(getStyleValue(logoStyles, CSS_PROPERTIES.HEIGHT, DEFAULT_VALUES.HEIGHT));
}

/**
 * Gets the border radius value with default
 * @param logoStyles - The styles object
 * @returns Border radius value or default
 */
export function getBorderRadiusValue(logoStyles: Record<string, unknown> | null): string {
  return String(
    getStyleValue(logoStyles, CSS_PROPERTIES.BORDER_RADIUS, DEFAULT_VALUES.BORDER_RADIUS)
  );
}

/**
 * Gets the opacity value with default
 * @param logoStyles - The styles object
 * @returns Opacity value or default
 */
export function getOpacityValue(logoStyles: Record<string, unknown> | null): string {
  return String(getStyleValue(logoStyles, CSS_PROPERTIES.OPACITY, DEFAULT_VALUES.OPACITY));
}
