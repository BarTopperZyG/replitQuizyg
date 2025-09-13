/**
 * Progress Components Utility Functions
 *
 * Contains utility functions for:
 * - Style value retrieval and parsing
 * - Color change handlers
 * - Toggle handlers
 * - Style object generation
 * - Value validation and formatting
 */

import type { TextFieldStyles } from '../../../core/types/core-editor.types';
import type { HSBColor } from '../../../core/utils/color-utils';
import { hsbObjectToHex } from '../../../core/utils/color-utils';
import { BUTTON_CONFIG, CSS_VALUES, TOGGLE_TEXT } from '../constants/progress.constants';
import type { ProgressBarSidebarStyles } from '../types/progress-field.types';

/**
 * Gets a style value from the styles object with a fallback default
 * @param styles - The styles object
 * @param property - The property name
 * @param defaultValue - The default value to use if property is not found
 * @returns The style value or default
 */
export function getStyleValue<T extends string | number | boolean>(
  styles: Partial<ProgressBarSidebarStyles> | null,
  property: keyof ProgressBarSidebarStyles,
  defaultValue: T
): T {
  return (styles?.[property] as T) ?? defaultValue;
}

/**
 * Gets a text field style value with a fallback default
 * @param styles - The text field styles object
 * @param property - The property name
 * @param defaultValue - The default value to use if property is not found
 * @returns The style value or default
 */
export function getTextFieldStyleValue(
  styles: TextFieldStyles | null,
  property: keyof TextFieldStyles,
  defaultValue: string | number = ''
): string | number {
  return styles?.[property] ?? defaultValue;
}

/**
 * Parses an integer value with a fallback
 * @param value - The string value to parse
 * @param fallback - The fallback value if parsing fails
 * @returns Parsed integer or fallback
 */
export function parseIntWithFallback(value: string, fallback: number): number {
  const parsed = parseInt(value);
  return isNaN(parsed) ? parsed : fallback;
}

/**
 * Parses a float value with a fallback
 * @param value - The string value to parse
 * @param fallback - The fallback value if parsing fails
 * @returns Parsed float or fallback
 */
export function parseFloatWithFallback(value: string, fallback: number): number {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? parsed : fallback;
}

/**
 * Creates a color change handler for progress bar styles
 * @param setColor - State setter for the color
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @returns Color change handler function
 */
export function createColorChangeHandler(
  setColor: (color: HSBColor) => void,
  onStyleChange: (
    property: keyof ProgressBarSidebarStyles,
    value: string | number | boolean
  ) => void,
  property: keyof ProgressBarSidebarStyles
): (color: HSBColor) => void {
  return (color: HSBColor) => {
    setColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange(property, hexValue);
  };
}

/**
 * Creates a color change handler for text field styles
 * @param setColor - State setter for the color
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @returns Color change handler function
 */
export function createTextFieldColorChangeHandler(
  setColor: (color: HSBColor) => void,
  onStyleChange: (property: keyof TextFieldStyles, value: string | number) => void,
  property: keyof TextFieldStyles
): (color: HSBColor) => void {
  return (color: HSBColor) => {
    setColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange(property, hexValue);
  };
}

/**
 * Creates a toggle handler for boolean properties
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @param currentValue - The current value
 * @returns Toggle handler function
 */
export function createToggleHandler(
  onStyleChange: (
    property: keyof ProgressBarSidebarStyles,
    value: string | number | boolean
  ) => void,
  property: keyof ProgressBarSidebarStyles,
  currentValue: boolean
): () => void {
  return () => {
    onStyleChange(property, !currentValue);
  };
}

/**
 * Creates an integer input change handler
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @param fallback - Fallback value for invalid input
 * @returns Input change handler function
 */
export function createIntInputHandler(
  onStyleChange: (
    property: keyof ProgressBarSidebarStyles,
    value: string | number | boolean
  ) => void,
  property: keyof ProgressBarSidebarStyles,
  fallback: number
): (value: string) => void {
  return (value: string) => {
    const numValue = parseInt(value);
    onStyleChange(property, isNaN(numValue) ? fallback : numValue);
  };
}

/**
 * Creates a float input change handler
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @param fallback - Fallback value for invalid input
 * @returns Input change handler function
 */
export function createFloatInputHandler(
  onStyleChange: (
    property: keyof ProgressBarSidebarStyles,
    value: string | number | boolean
  ) => void,
  property: keyof ProgressBarSidebarStyles,
  fallback: number
): (value: string) => void {
  return (value: string) => {
    const numValue = parseFloat(value);
    onStyleChange(property, isNaN(numValue) ? fallback : numValue);
  };
}

/**
 * Creates an integer input change handler for text field styles
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @param fallback - Fallback value for invalid input
 * @returns Input change handler function
 */
export function createTextFieldIntInputHandler(
  onStyleChange: (property: keyof TextFieldStyles, value: string | number) => void,
  property: keyof TextFieldStyles,
  fallback: number
): (value: string) => void {
  return (value: string) => {
    const numValue = parseInt(value);
    onStyleChange(property, isNaN(numValue) ? fallback : numValue);
  };
}

/**
 * Creates a float input change handler for text field styles
 * @param onStyleChange - Style change callback
 * @param property - The CSS property name
 * @param fallback - Fallback value for invalid input
 * @returns Input change handler function
 */
export function createTextFieldFloatInputHandler(
  onStyleChange: (property: keyof TextFieldStyles, value: string | number) => void,
  property: keyof TextFieldStyles,
  fallback: number
): (value: string) => void {
  return (value: string) => {
    const numValue = parseFloat(value);
    onStyleChange(property, isNaN(numValue) ? fallback : numValue);
  };
}

/**
 * Gets toggle button text based on boolean value
 * @param value - The boolean value
 * @returns 'On' or 'Off' text
 */
export function getToggleText(value: boolean): string {
  return value ? TOGGLE_TEXT.ON : TOGGLE_TEXT.OFF;
}

/**
 * Gets toggle button variant based on boolean value
 * @param value - The boolean value
 * @returns Button variant
 */
export function getToggleVariant(value: boolean): 'primary' | 'secondary' {
  return value
    ? (BUTTON_CONFIG.VARIANT_PRIMARY as 'primary')
    : (BUTTON_CONFIG.VARIANT_SECONDARY as 'secondary');
}

/**
 * Creates container styles for progress bar
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @param fontSize - Calculated font size
 * @returns Container styles object
 */
export function createContainerStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>,
  fontSize: string | number
): React.CSSProperties {
  return {
    fontSize: customStyles?.labelFontSize || fontSize,
    fontFamily: customStyles?.labelFontFamily || (themeStyles?.fontFamily as string),
    backgroundColor:
      customStyles?.containerBackgroundColor || (themeStyles?.backgroundColor as string),
    padding: customStyles?.containerPadding ? `${customStyles.containerPadding}px` : undefined,
    borderRadius:
      customStyles?.containerBorderRadius !== undefined
        ? `${customStyles.containerBorderRadius}px`
        : (themeStyles?.borderRadius as string),
    opacity: customStyles?.opacity,
  };
}

/**
 * Creates label styles for progress bar
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @returns Label styles object
 */
export function createLabelStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>
): React.CSSProperties {
  return {
    color: customStyles?.labelColor || (themeStyles?.textColor as string),
    fontSize: customStyles?.labelFontSize ? `${customStyles.labelFontSize}px` : undefined,
    fontWeight: customStyles?.labelFontWeight || (themeStyles?.fontWeight as string),
    fontFamily: customStyles?.labelFontFamily || (themeStyles?.fontFamily as string),
    display:
      customStyles?.labelPosition === 'none' ? CSS_VALUES.DISPLAY_NONE : CSS_VALUES.DISPLAY_BLOCK,
  };
}

/**
 * Creates progress container styles
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @returns Progress container styles object
 */
export function createProgressContainerStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>
): React.CSSProperties {
  return {
    backgroundColor: customStyles?.backgroundColor || (themeStyles?.backgroundColor as string),
    height: customStyles?.height ? `${customStyles.height}px` : undefined,
    borderRadius:
      customStyles?.borderRadius !== undefined
        ? `${customStyles.borderRadius}px`
        : (themeStyles?.borderRadius as string),
    borderWidth: customStyles?.borderWidth ? `${customStyles.borderWidth}px` : undefined,
    borderColor: customStyles?.borderColor || (themeStyles?.secondaryColor as string),
    borderStyle: customStyles?.borderWidth ? CSS_VALUES.BORDER_SOLID : undefined,
    boxShadow: customStyles?.boxShadow || (themeStyles?.shadow as string),
    position: CSS_VALUES.POSITION_RELATIVE,
    overflow: CSS_VALUES.OVERFLOW_HIDDEN,
  };
}

/**
 * Creates progress bar fill styles with gradient support
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @returns Progress bar fill styles object
 */
export function createProgressBarStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>
): React.CSSProperties {
  let background = customStyles?.primaryColor || themeStyles?.primaryColor;

  if (customStyles?.gradient && customStyles?.secondaryColor) {
    const direction =
      customStyles?.gradientDirection === 'vertical'
        ? 'to bottom'
        : customStyles?.gradientDirection === 'diagonal'
          ? 'to bottom right'
          : 'to right';
    background = `linear-gradient(${direction}, ${customStyles.primaryColor}, ${customStyles.secondaryColor})`;
  }

  return {
    background: background as string,
    borderRadius:
      customStyles?.borderRadius !== undefined
        ? `${customStyles.borderRadius}px`
        : (themeStyles?.borderRadius as string),
    animationDuration: customStyles?.animationSpeed ? `${customStyles.animationSpeed}s` : undefined,
  };
}

/**
 * Creates percentage text styles with positioning
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @returns Percentage text styles object
 */
export function createPercentageStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>
): React.CSSProperties {
  return {
    color: customStyles?.percentageColor || (themeStyles?.textColor as string),
    fontSize: customStyles?.percentageFontSize ? `${customStyles.percentageFontSize}px` : undefined,
    fontFamily: customStyles?.percentageFontFamily || (themeStyles?.fontFamily as string),
    fontWeight: customStyles?.percentageFontWeight || (themeStyles?.fontWeight as string),
    fontStyle: customStyles?.percentageFontStyle,
    textShadow: customStyles?.percentageTextShadow,
    position: CSS_VALUES.POSITION_ABSOLUTE,
    top: CSS_VALUES.TOP_50,
    zIndex: CSS_VALUES.Z_INDEX_10,
    left:
      customStyles?.percentagePosition === 'left'
        ? CSS_VALUES.LEFT_10
        : customStyles?.percentagePosition === 'right'
          ? CSS_VALUES.LEFT_90
          : CSS_VALUES.LEFT_50,
    transform:
      customStyles?.percentagePosition === 'left'
        ? CSS_VALUES.TRANSFORM_LEFT
        : customStyles?.percentagePosition === 'right'
          ? CSS_VALUES.TRANSFORM_RIGHT
          : CSS_VALUES.TRANSFORM_CENTER,
  };
}

/**
 * Creates percentage-only container styles
 * @param customStyles - Custom styles object
 * @param themeStyles - Theme styles object
 * @param fontSize - Font size value
 * @returns Percentage container styles object
 */
export function createPercentageOnlyStyles(
  customStyles: Partial<ProgressBarSidebarStyles>,
  themeStyles: Record<string, unknown>,
  fontSize: string | number
): React.CSSProperties {
  return {
    display: CSS_VALUES.DISPLAY_FLEX,
    alignItems: CSS_VALUES.ALIGN_CENTER,
    justifyContent: CSS_VALUES.JUSTIFY_CENTER,
    fontSize: customStyles?.percentageFontSize ? `${customStyles.percentageFontSize}px` : fontSize,
    color:
      customStyles?.percentageColor ||
      customStyles?.labelColor ||
      (themeStyles?.textColor as string),
    fontFamily: customStyles?.labelFontFamily || (themeStyles?.fontFamily as string),
  };
}

/**
 * Filters out undefined values from a style object to avoid React warnings
 * @param styles - The styles object
 * @returns Filtered styles object
 */
export function filterUndefinedStyles(styles: React.CSSProperties): React.CSSProperties {
  return Object.fromEntries(
    Object.entries(styles).filter(([, value]) => value !== undefined)
  ) as React.CSSProperties;
}
