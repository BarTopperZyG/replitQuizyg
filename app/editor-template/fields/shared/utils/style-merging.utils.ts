/**
 * Style merging utilities for consistent style composition across field components
 */

import type { CSSProperties } from 'react';
import type { BaseStyles } from '../types/base-styles.types';

/**
 * Merges multiple style objects with proper precedence
 * Later styles override earlier ones
 * @param styles - Array of style objects to merge
 * @returns Merged style object
 */
export function mergeStyles(...styles: (CSSProperties | undefined | null)[]): CSSProperties {
  return styles.reduce<CSSProperties>((merged, style) => {
    if (!style) return merged;
    return { ...merged, ...style };
  }, {});
}

/**
 * Converts base style properties to CSS properties
 * @param baseStyles - Base style configuration
 * @returns CSS properties object
 */
export function baseStylesToCSS(baseStyles: Partial<BaseStyles>): CSSProperties {
  const {
    fontSize,
    fontWeight,
    fontFamily,
    fontStyle,
    color,
    textAlign,
    textTransform,
    letterSpacing,
    lineHeight,
    textDecoration,
    textShadow,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    borderTopWidth,
    borderRightWidth,
    borderBottomWidth,
    borderLeftWidth,
    borderTopStyle,
    borderRightStyle,
    borderBottomStyle,
    borderLeftStyle,
    borderTopColor,
    borderRightColor,
    borderBottomColor,
    borderLeftColor,
    borderRadius,
    backgroundColor,
    opacity,
    boxShadow,
    transition,
    cursor,
    overflow,
    transform,
    zIndex,
  } = baseStyles;

  const cssProps: CSSProperties = {};

  // Typography
  if (fontSize !== undefined) cssProps.fontSize = fontSize;
  if (fontWeight !== undefined) cssProps.fontWeight = fontWeight;
  if (fontFamily !== undefined) cssProps.fontFamily = fontFamily;
  if (fontStyle !== undefined) cssProps.fontStyle = fontStyle;
  if (color !== undefined) cssProps.color = color;
  if (textAlign !== undefined) cssProps.textAlign = textAlign;
  if (textTransform !== undefined) cssProps.textTransform = textTransform;
  if (letterSpacing !== undefined) cssProps.letterSpacing = letterSpacing;
  if (lineHeight !== undefined) cssProps.lineHeight = lineHeight;
  if (textDecoration !== undefined) cssProps.textDecoration = textDecoration;
  if (textShadow !== undefined) cssProps.textShadow = textShadow;

  // Spacing
  if (paddingTop !== undefined) cssProps.paddingTop = paddingTop;
  if (paddingRight !== undefined) cssProps.paddingRight = paddingRight;
  if (paddingBottom !== undefined) cssProps.paddingBottom = paddingBottom;
  if (paddingLeft !== undefined) cssProps.paddingLeft = paddingLeft;
  if (marginTop !== undefined) cssProps.marginTop = marginTop;
  if (marginRight !== undefined) cssProps.marginRight = marginRight;
  if (marginBottom !== undefined) cssProps.marginBottom = marginBottom;
  if (marginLeft !== undefined) cssProps.marginLeft = marginLeft;

  // Borders
  if (borderTopWidth !== undefined) cssProps.borderTopWidth = borderTopWidth;
  if (borderRightWidth !== undefined) cssProps.borderRightWidth = borderRightWidth;
  if (borderBottomWidth !== undefined) cssProps.borderBottomWidth = borderBottomWidth;
  if (borderLeftWidth !== undefined) cssProps.borderLeftWidth = borderLeftWidth;
  if (borderTopStyle !== undefined) cssProps.borderTopStyle = borderTopStyle;
  if (borderRightStyle !== undefined) cssProps.borderRightStyle = borderRightStyle;
  if (borderBottomStyle !== undefined) cssProps.borderBottomStyle = borderBottomStyle;
  if (borderLeftStyle !== undefined) cssProps.borderLeftStyle = borderLeftStyle;
  if (borderTopColor !== undefined) cssProps.borderTopColor = borderTopColor;
  if (borderRightColor !== undefined) cssProps.borderRightColor = borderRightColor;
  if (borderBottomColor !== undefined) cssProps.borderBottomColor = borderBottomColor;
  if (borderLeftColor !== undefined) cssProps.borderLeftColor = borderLeftColor;
  if (borderRadius !== undefined) cssProps.borderRadius = borderRadius;

  // States and effects
  if (backgroundColor !== undefined) cssProps.backgroundColor = backgroundColor;
  if (opacity !== undefined) cssProps.opacity = opacity;
  if (boxShadow !== undefined) cssProps.boxShadow = boxShadow;
  if (transition !== undefined) cssProps.transition = transition;
  if (cursor !== undefined) cssProps.cursor = cursor;
  if (overflow !== undefined) cssProps.overflow = overflow;
  if (transform !== undefined) cssProps.transform = transform;
  if (zIndex !== undefined) cssProps.zIndex = zIndex;

  return cssProps;
}

/**
 * Applies responsive styles based on container dimensions and breakpoint
 * @param baseStyles - Base style configuration
 * @param responsiveStyles - Responsive style overrides by breakpoint
 * @param breakpoint - Current responsive breakpoint
 * @returns Merged responsive styles
 */
export function applyResponsiveStyles(
  baseStyles: CSSProperties,
  responsiveStyles: Record<string, CSSProperties>,
  breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
): CSSProperties {
  const breakpointStyles = responsiveStyles[breakpoint] || {};
  return mergeStyles(baseStyles, breakpointStyles);
}

/**
 * Creates theme-aware styles with fallbacks
 * @param styles - Base styles
 * @param themeStyles - Theme-specific style overrides
 * @param fallbackStyles - Fallback styles when theme is unavailable
 * @returns Theme-aware styles
 */
export function createThemeAwareStyles(
  styles: CSSProperties,
  themeStyles?: CSSProperties,
  fallbackStyles?: CSSProperties
): CSSProperties {
  return mergeStyles(fallbackStyles, styles, themeStyles);
}

/**
 * Validates and sanitizes CSS property values
 * @param styles - Style object to validate
 * @returns Sanitized style object
 */
export function validateStyles(styles: CSSProperties): CSSProperties {
  const sanitized: CSSProperties = {};

  for (const [key, value] of Object.entries(styles)) {
    if (value !== undefined && value !== null && value !== '') {
      sanitized[key as keyof CSSProperties] = value;
    }
  }

  return sanitized;
}
