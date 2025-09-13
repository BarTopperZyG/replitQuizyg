/**
 * Input Styling Utility Functions
 *
 * Contains utility functions for:
 * - Input type detection from field paths
 * - Responsive font size calculation
 * - Input style generation
 * - Validation rule creation
 */

import type { InputStyles } from '../../../core/types/core-editor.types';
import type { ValidationRule } from '../../../core/utils/validation.utils';
import { VALIDATION_PRESETS } from '../../../core/utils/validation.utils';
import type { ThemeStyles } from '../../../theme/types/theme.types';
import { calculateResponsiveFontSize } from '../../shared/utils/responsive-sizing.utils';
import {
  CSS_DEFAULTS,
  HTML_INPUT_TYPES,
  INPUT_TYPE_KEYWORDS,
  THEME_DEFAULTS,
  VALIDATION_SETTINGS,
} from '../constants/input-renderer.constants';

/**
 * Determines the HTML input type based on field path
 * @param fieldPath - The field path to analyze
 * @returns The appropriate HTML input type
 */
export function determineInputType(fieldPath: string): string {
  const path = fieldPath.toLowerCase();

  if (INPUT_TYPE_KEYWORDS.EMAIL.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.EMAIL;
  }
  if (INPUT_TYPE_KEYWORDS.PHONE.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.TEL;
  }
  if (INPUT_TYPE_KEYWORDS.NUMBER.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.NUMBER;
  }
  if (INPUT_TYPE_KEYWORDS.DATE.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.DATE;
  }
  if (INPUT_TYPE_KEYWORDS.TIME.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.TIME;
  }
  if (INPUT_TYPE_KEYWORDS.PASSWORD.some(keyword => path.includes(keyword))) {
    return HTML_INPUT_TYPES.PASSWORD;
  }

  return HTML_INPUT_TYPES.TEXT;
}

/**
 * Calculates responsive font size for input fields
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @returns Font size in pixels
 */
export function calculateInputResponsiveFontSize(
  containerWidth: number,
  containerHeight: number
): number {
  return calculateResponsiveFontSize(containerWidth, containerHeight, 'input');
}

/**
 * Gets validation rules based on input type
 * @param inputType - The HTML input type
 * @returns Array of validation rules
 */
export function getValidationRulesForInputType(inputType: string): ValidationRule[] {
  switch (inputType) {
    case HTML_INPUT_TYPES.EMAIL:
      return VALIDATION_PRESETS.EMAIL_FIELD(true);
    case HTML_INPUT_TYPES.TEL:
      return VALIDATION_PRESETS.TEXT_FIELD(true);
    case HTML_INPUT_TYPES.NUMBER:
      return VALIDATION_PRESETS.NUMBER_FIELD(true);
    default:
      return VALIDATION_PRESETS.TEXT_FIELD(
        false,
        VALIDATION_SETTINGS.DEFAULT_MIN_LENGTH,
        VALIDATION_SETTINGS.DEFAULT_MAX_LENGTH
      );
  }
}

/**
 * Creates theme default styles
 * @param themeStyles - Global theme styles
 * @returns CSS properties object with theme defaults
 */
export function createThemeDefaultStyles(themeStyles?: ThemeStyles): React.CSSProperties {
  return {
    fontFamily: themeStyles?.fontFamily || THEME_DEFAULTS.FONT_FAMILY,
    color: themeStyles?.textColor || THEME_DEFAULTS.TEXT_COLOR,
    backgroundColor: themeStyles?.backgroundColor || THEME_DEFAULTS.BACKGROUND_COLOR,
    borderColor: themeStyles?.secondaryColor || THEME_DEFAULTS.BORDER_COLOR,
    borderRadius: themeStyles?.borderRadius || undefined,
    fontWeight: themeStyles?.fontWeight || THEME_DEFAULTS.FONT_WEIGHT,
  };
}

/**
 * Generates complete input styles by merging base, theme, and custom styles
 * @param customStyles - Custom input styles from field assignment
 * @param themeStyles - Global theme styles
 * @param containerWidth - Container width for responsive font sizing
 * @param containerHeight - Container height for responsive font sizing
 * @returns Complete React CSS properties object
 */
export function generateInputStyles(
  customStyles?: InputStyles | null,
  themeStyles?: ThemeStyles,
  containerWidth?: number,
  containerHeight?: number
): React.CSSProperties {
  // Calculate responsive font size
  const defaultFontSize =
    containerWidth && containerHeight
      ? calculateInputResponsiveFontSize(containerWidth, containerHeight)
      : 14;

  // Base styles
  const baseStyles: React.CSSProperties = {
    fontSize: customStyles?.fontSize ? `${customStyles.fontSize}px` : `${defaultFontSize}px`,
  };

  // Theme defaults
  const themeDefaults = createThemeDefaultStyles(themeStyles);

  // Merge base and theme styles
  const finalStyles: React.CSSProperties = {
    ...baseStyles,
    ...themeDefaults,
  };

  // Apply custom styles if they exist
  if (!customStyles) {
    return finalStyles;
  }

  return {
    ...finalStyles,
    width: customStyles.width ? `${customStyles.width}px` : undefined,
    height: customStyles.height ? `${customStyles.height}px` : undefined,
    backgroundColor: getBackgroundColor(customStyles, finalStyles.backgroundColor),
    color: customStyles.textColor || finalStyles.color,
    borderColor: customStyles.borderColor || finalStyles.borderColor,
    borderRadius: getBorderRadius(customStyles, finalStyles.borderRadius?.toString()),
    borderWidth: customStyles.borderWidth ? `${customStyles.borderWidth}px` : undefined,
    borderStyle: customStyles.borderStyle,
    fontFamily: customStyles.fontFamily || finalStyles.fontFamily,
    fontWeight: customStyles.fontWeight || finalStyles.fontWeight,
    fontStyle: customStyles.fontStyle,
    textAlign: customStyles.textAlign as React.CSSProperties['textAlign'],
    letterSpacing: customStyles.letterSpacing ? `${customStyles.letterSpacing}px` : undefined,
    paddingTop: customStyles.paddingTop ? `${customStyles.paddingTop}px` : undefined,
    paddingRight: customStyles.paddingRight ? `${customStyles.paddingRight}px` : undefined,
    paddingBottom: customStyles.paddingBottom ? `${customStyles.paddingBottom}px` : undefined,
    paddingLeft: customStyles.paddingLeft ? `${customStyles.paddingLeft}px` : undefined,
    boxShadow: customStyles.boxShadow || themeStyles?.shadow || undefined,
    opacity: customStyles.opacity,
  };
}

/**
 * Creates container styles
 * @returns CSS properties for input container
 */
export function createContainerStyles(): React.CSSProperties {
  return {
    width: CSS_DEFAULTS.WIDTH,
    height: CSS_DEFAULTS.HEIGHT,
    minHeight: CSS_DEFAULTS.MIN_HEIGHT,
  };
}

/**
 * Determines background color from custom styles
 * @param customStyles - Custom input styles
 * @param fallbackColor - Fallback background color
 * @returns Background color value
 */
function getBackgroundColor(customStyles: InputStyles, fallbackColor?: string): string | undefined {
  if (customStyles.backgroundColor !== undefined) {
    return customStyles.backgroundColor === 'transparent'
      ? 'transparent'
      : customStyles.backgroundColor;
  }
  return fallbackColor;
}

/**
 * Determines border radius from custom styles
 * @param customStyles - Custom input styles
 * @param fallbackRadius - Fallback border radius
 * @returns Border radius value
 */
function getBorderRadius(customStyles: InputStyles, fallbackRadius?: string): string | undefined {
  if (customStyles.borderRadius !== undefined) {
    return `${customStyles.borderRadius}px`;
  }
  return fallbackRadius;
}
