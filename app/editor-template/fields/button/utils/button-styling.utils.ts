/**
 * Button Styling Utility Functions
 *
 * Contains utility functions for:
 * - Responsive font size calculation
 * - Responsive padding calculation
 * - Button style generation
 * - Container dimension calculations
 */

import type { ButtonStyles } from '../../../core/types/core-editor.types';
import type { ThemeStyles } from '../../../theme/types/theme.types';
import {
  CALCULATION_FACTORS,
  CSS_DEFAULTS,
  FONT_SIZE_BREAKPOINTS,
  FONT_SIZES,
  LAYOUT_THRESHOLDS,
  PADDING_BREAKPOINTS,
  PADDING_VALUES,
} from '../constants/button-renderer.constants';

/**
 * Calculates responsive font size based on container dimensions
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @returns Calculated font size in pixels
 */
export function calculateResponsiveFontSize(
  containerWidth: number,
  containerHeight: number
): number {
  const minDimension = Math.min(containerWidth, containerHeight);

  if (minDimension < FONT_SIZE_BREAKPOINTS.EXTRA_SMALL) return FONT_SIZES.EXTRA_SMALL;
  if (minDimension < FONT_SIZE_BREAKPOINTS.SMALL) return FONT_SIZES.SMALL;
  if (minDimension < FONT_SIZE_BREAKPOINTS.MEDIUM_SMALL) return FONT_SIZES.MEDIUM_SMALL;
  if (minDimension < FONT_SIZE_BREAKPOINTS.MEDIUM) return FONT_SIZES.MEDIUM;
  if (minDimension < FONT_SIZE_BREAKPOINTS.MEDIUM_LARGE) return FONT_SIZES.MEDIUM_LARGE;
  if (minDimension < FONT_SIZE_BREAKPOINTS.LARGE) return FONT_SIZES.LARGE;

  return Math.min(FONT_SIZES.MAX, Math.floor(minDimension * CALCULATION_FACTORS.FONT_SIZE_FACTOR));
}

/**
 * Calculates responsive padding based on container dimensions
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @returns Calculated padding in pixels
 */
export function calculateResponsivePadding(
  containerWidth: number,
  containerHeight: number
): number {
  const minDimension = Math.min(containerWidth, containerHeight);

  if (minDimension < PADDING_BREAKPOINTS.SMALL) return PADDING_VALUES.EXTRA_SMALL;
  if (minDimension < PADDING_BREAKPOINTS.MEDIUM) return PADDING_VALUES.SMALL;
  if (minDimension < PADDING_BREAKPOINTS.LARGE) return PADDING_VALUES.MEDIUM;

  return PADDING_VALUES.LARGE;
}

/**
 * Generates complete button styles object
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @param customStyles - Custom button styles from field assignment
 * @param themeStyles - Global theme styles
 * @returns Complete React CSS properties object
 */
export function generateButtonStyles(
  containerWidth: number,
  containerHeight: number,
  customStyles?: ButtonStyles | null,
  themeStyles?: ThemeStyles
): React.CSSProperties {
  const defaultFontSize = calculateResponsiveFontSize(containerWidth, containerHeight);
  const responsivePadding = calculateResponsivePadding(containerWidth, containerHeight);

  return {
    boxSizing: CSS_DEFAULTS.BOX_SIZING,
    width: customStyles?.width
      ? `${Math.min(customStyles.width, containerWidth)}px`
      : CSS_DEFAULTS.WIDTH,
    height: customStyles?.height
      ? `${Math.min(customStyles.height, containerHeight)}px`
      : CSS_DEFAULTS.HEIGHT,
    maxWidth: `${containerWidth}px`,
    maxHeight: `${containerHeight}px`,
    minWidth: CSS_DEFAULTS.MIN_WIDTH,
    minHeight: CSS_DEFAULTS.MIN_HEIGHT,
    fontSize: customStyles?.fontSize
      ? `${Math.min(customStyles.fontSize, defaultFontSize)}px`
      : `${defaultFontSize}px`,
    backgroundColor: getBackgroundColor(customStyles, themeStyles),
    color: customStyles?.textColor || themeStyles?.textColor || undefined,
    borderColor: customStyles?.borderColor || themeStyles?.secondaryColor || undefined,
    borderRadius: getBorderRadius(customStyles, themeStyles),
    borderWidth: getBorderWidth(customStyles?.borderWidth, containerWidth, containerHeight),
    borderStyle: customStyles?.borderStyle || undefined,
    fontFamily: customStyles?.fontFamily || themeStyles?.fontFamily || undefined,
    fontWeight: customStyles?.fontWeight || themeStyles?.fontWeight || undefined,
    fontStyle: customStyles?.fontStyle || undefined,
    textAlign: customStyles?.textAlign || CSS_DEFAULTS.TEXT_ALIGN,
    textTransform: customStyles?.textTransform || undefined,
    letterSpacing: customStyles?.letterSpacing ? `${customStyles.letterSpacing}px` : undefined,
    overflow: CSS_DEFAULTS.OVERFLOW,
    textOverflow: CSS_DEFAULTS.TEXT_OVERFLOW,
    whiteSpace:
      containerWidth < LAYOUT_THRESHOLDS.NOWRAP_WIDTH_THRESHOLD
        ? CSS_DEFAULTS.WHITE_SPACE_NOWRAP
        : undefined,
    paddingTop: getPadding(customStyles?.paddingTop, containerHeight, responsivePadding),
    paddingRight: getPadding(customStyles?.paddingRight, containerWidth, responsivePadding),
    paddingBottom: getPadding(customStyles?.paddingBottom, containerHeight, responsivePadding),
    paddingLeft: getPadding(customStyles?.paddingLeft, containerWidth, responsivePadding),
    margin: CSS_DEFAULTS.MARGIN,
    boxShadow: customStyles?.boxShadow || themeStyles?.shadow || undefined,
    textShadow: customStyles?.textShadow || undefined,
    opacity: customStyles?.opacity !== undefined ? customStyles.opacity : undefined,
    cursor: customStyles?.cursor || undefined,
  } as React.CSSProperties;
}

/**
 * Determines background color from custom styles and theme
 * @param customStyles - Custom button styles
 * @param themeStyles - Global theme styles
 * @returns Background color value or undefined
 */
function getBackgroundColor(
  customStyles?: ButtonStyles | null,
  themeStyles?: ThemeStyles
): string | undefined {
  if (customStyles?.backgroundColor !== undefined) {
    return customStyles.backgroundColor === 'transparent'
      ? 'transparent'
      : customStyles.backgroundColor;
  }
  return themeStyles?.primaryColor || undefined;
}

/**
 * Determines border radius from custom styles and theme
 * @param customStyles - Custom button styles
 * @param themeStyles - Global theme styles
 * @returns Border radius value or undefined
 */
function getBorderRadius(
  customStyles?: ButtonStyles | null,
  themeStyles?: ThemeStyles
): string | undefined {
  if (customStyles?.borderRadius !== undefined) {
    return `${customStyles.borderRadius}px`;
  }
  return themeStyles?.borderRadius || undefined;
}

/**
 * Calculates border width with container constraints
 * @param borderWidth - Custom border width
 * @param containerWidth - Container width
 * @param containerHeight - Container height
 * @returns Border width value or undefined
 */
function getBorderWidth(
  borderWidth?: number,
  containerWidth?: number,
  containerHeight?: number
): string | undefined {
  if (!borderWidth || !containerWidth || !containerHeight) return undefined;

  const maxBorderWidth = Math.floor(
    Math.min(containerWidth, containerHeight) * CALCULATION_FACTORS.BORDER_WIDTH_FACTOR
  );
  return `${Math.min(borderWidth, maxBorderWidth)}px`;
}

/**
 * Calculates padding with container constraints
 * @param customPadding - Custom padding value
 * @param containerDimension - Container dimension (width or height)
 * @param defaultPadding - Default responsive padding
 * @returns Padding value as string
 */
function getPadding(
  customPadding?: number,
  containerDimension?: number,
  defaultPadding?: number
): string {
  if (customPadding !== undefined && containerDimension !== undefined) {
    const maxPadding = Math.floor(containerDimension * CALCULATION_FACTORS.PADDING_FACTOR);
    return `${Math.min(customPadding, maxPadding)}px`;
  }
  return `${defaultPadding || 0}px`;
}
