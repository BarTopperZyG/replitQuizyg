/**
 * Question Styling Utilities
 *
 * Centralized utility functions for generating consistent styles across
 * all question renderer components. These utilities eliminate style duplication
 * and provide standardized styling patterns.
 *
 * @module QuestionStylingUtils
 */

import {
  QUESTION_ANIMATIONS,
  QUESTION_BREAKPOINTS,
  QUESTION_COLORS,
  QUESTION_DIMENSIONS,
  QUESTION_TYPOGRAPHY,
} from '../constants/question-renderer.constants';
import type { QuestionFieldStyles } from '../types/question-styles.types';

/**
 * Interface for theme styles from context
 */
export interface ThemeStyles {
  fontFamily?: string;
  textColor?: string;
  backgroundColor?: string;
  primaryColor?: string;
  fontWeight?: string;
}

/**
 * Interface for computed question text styles
 */
export interface QuestionTextStyles {
  fontFamily?: string;
  fontSize: string;
  fontWeight: string;
  fontStyle: string;
  lineHeight: number;
  letterSpacing: string;
  color?: string;
  textAlign: string;
  textTransform: string;
  textDecoration: string;
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
  paddingTop: string;
  paddingRight: string;
  paddingBottom: string;
  paddingLeft: string;
  textShadow: string;
  opacity: number;
}

/**
 * Interface for computed input field styles
 */
export interface InputFieldStyles {
  fontFamily?: string;
  fontSize: string;
  fontWeight: string;
  fontStyle: string;
  textAlign: string;
  letterSpacing: string;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  width: string;
  height: string;
  minWidth: string;
  minHeight: string;
  maxWidth: string;
  maxHeight: string;
  borderRadius: string;
  borderWidth: string;
  borderStyle: string;
  paddingTop: string;
  paddingRight: string;
  paddingBottom: string;
  paddingLeft: string;
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
  boxShadow: string;
  opacity: number;
}

/**
 * Interface for computed container block styles
 */
export interface BlockStyles {
  width: string;
  height: string;
  minWidth: string;
  minHeight: string;
  maxWidth: string;
  maxHeight: string;
  backgroundColor: string;
  backgroundImage: string;
  backgroundSize: string;
  backgroundPosition: string;
  borderColor: string;
  borderWidth: string;
  borderStyle: string;
  borderRadius: string;
  paddingTop: string;
  paddingRight: string;
  paddingBottom: string;
  paddingLeft: string;
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
  display: string;
  flexDirection: 'row' | 'column';
  alignItems: string;
  justifyContent: string;
  gap: string;
  boxShadow: string;
  transform: string;
  transition: string;
}

/**
 * Calculates responsive font size based on container height
 *
 * @param containerHeight - Height of the container
 * @param isInput - Whether this is for an input field (smaller sizes)
 * @returns Appropriate font size string
 */
export function calculateResponsiveFontSize(containerHeight: number, isInput = false): string {
  if (isInput) {
    if (containerHeight < 30) return QUESTION_TYPOGRAPHY.FONT_SIZE_SMALL;
    if (containerHeight < 40) return QUESTION_TYPOGRAPHY.FONT_SIZE_MEDIUM;
    return QUESTION_TYPOGRAPHY.FONT_SIZE_LARGE;
  }

  if (containerHeight < QUESTION_BREAKPOINTS.SMALL_CONTAINER)
    return QUESTION_TYPOGRAPHY.FONT_SIZE_SMALL;
  if (containerHeight < QUESTION_BREAKPOINTS.MEDIUM_CONTAINER)
    return QUESTION_TYPOGRAPHY.FONT_SIZE_MEDIUM;
  return QUESTION_TYPOGRAPHY.FONT_SIZE_EXTRA_LARGE;
}

/**
 * Generates question text styles with customization support
 *
 * @param containerHeight - Height of the container for responsive sizing
 * @param themeStyles - Theme styles from context
 * @param customStyles - Custom question text styles
 * @returns Computed question text styles
 */
export function generateQuestionTextStyles(
  containerHeight: number,
  themeStyles?: ThemeStyles,
  customStyles?: QuestionFieldStyles['questionText']
): QuestionTextStyles {
  const baseStyles = {
    fontFamily: themeStyles?.fontFamily,
    fontSize: calculateResponsiveFontSize(containerHeight),
    color: themeStyles?.textColor,
  };

  return {
    ...baseStyles,
    fontFamily: customStyles?.fontFamily || baseStyles.fontFamily,
    fontSize: customStyles?.fontSize ? `${customStyles.fontSize}px` : baseStyles.fontSize,
    fontWeight: customStyles?.fontWeight?.toString() || QUESTION_TYPOGRAPHY.FONT_WEIGHT_NORMAL,
    fontStyle: customStyles?.fontStyle || 'normal',
    lineHeight: customStyles?.lineHeight || QUESTION_TYPOGRAPHY.LINE_HEIGHT_DEFAULT,
    letterSpacing: customStyles?.letterSpacing ? `${customStyles.letterSpacing}px` : 'normal',
    color: customStyles?.color || baseStyles.color,
    textAlign: customStyles?.textAlign || 'left',
    textTransform: customStyles?.textTransform || 'none',
    textDecoration: customStyles?.textDecoration || 'none',
    marginTop: customStyles?.marginTop ? `${customStyles.marginTop}px` : '0',
    marginRight: customStyles?.marginRight ? `${customStyles.marginRight}px` : '0',
    marginBottom: customStyles?.marginBottom ? `${customStyles.marginBottom}px` : '0',
    marginLeft: customStyles?.marginLeft ? `${customStyles.marginLeft}px` : '0',
    paddingTop: customStyles?.paddingTop ? `${customStyles.paddingTop}px` : '0',
    paddingRight: customStyles?.paddingRight ? `${customStyles.paddingRight}px` : '0',
    paddingBottom: customStyles?.paddingBottom ? `${customStyles.paddingBottom}px` : '0',
    paddingLeft: customStyles?.paddingLeft ? `${customStyles.paddingLeft}px` : '0',
    textShadow: customStyles?.textShadow || 'none',
    opacity: customStyles?.opacity !== undefined ? customStyles.opacity : 1,
  };
}

/**
 * Generates input field styles with customization support
 *
 * @param containerHeight - Height of the container for responsive sizing
 * @param themeStyles - Theme styles from context
 * @param customStyles - Custom input field styles
 * @returns Computed input field styles
 */
export function generateInputFieldStyles(
  containerHeight: number,
  themeStyles?: ThemeStyles,
  customStyles?: QuestionFieldStyles['inputField']
): InputFieldStyles {
  const baseStyles = {
    fontFamily: themeStyles?.fontFamily,
    fontSize: calculateResponsiveFontSize(containerHeight, true),
    color: themeStyles?.textColor,
    backgroundColor: themeStyles?.backgroundColor || QUESTION_COLORS.BACKGROUND_DEFAULT,
    borderColor: QUESTION_COLORS.BORDER_INPUT,
  };

  return {
    ...baseStyles,
    backgroundColor: customStyles?.backgroundColor || baseStyles.backgroundColor,
    color: customStyles?.textColor || baseStyles.color,
    borderColor: customStyles?.borderColor || baseStyles.borderColor,
    fontFamily: customStyles?.fontFamily || baseStyles.fontFamily,
    fontSize: customStyles?.fontSize ? `${customStyles.fontSize}px` : baseStyles.fontSize,
    fontWeight: customStyles?.fontWeight?.toString() || QUESTION_TYPOGRAPHY.FONT_WEIGHT_NORMAL,
    fontStyle: customStyles?.fontStyle || 'normal',
    textAlign: customStyles?.textAlign || 'left',
    letterSpacing: customStyles?.letterSpacing ? `${customStyles.letterSpacing}px` : 'normal',
    width: customStyles?.width ? `${customStyles.width}px` : '100%',
    height: customStyles?.height ? `${customStyles.height}px` : 'auto',
    minWidth: customStyles?.minWidth ? `${customStyles.minWidth}px` : 'auto',
    minHeight: customStyles?.minHeight ? `${customStyles.minHeight}px` : 'auto',
    maxWidth: customStyles?.maxWidth ? `${customStyles.maxWidth}px` : 'none',
    maxHeight: customStyles?.maxHeight ? `${customStyles.maxHeight}px` : 'none',
    borderRadius: customStyles?.borderRadius
      ? `${customStyles.borderRadius}px`
      : `${QUESTION_DIMENSIONS.INPUT_BORDER_RADIUS}px`,
    borderWidth: customStyles?.borderWidth ? `${customStyles.borderWidth}px` : '1px',
    borderStyle: customStyles?.borderStyle || 'solid',
    paddingTop: customStyles?.paddingTop
      ? `${customStyles.paddingTop}px`
      : `${QUESTION_DIMENSIONS.INPUT_PADDING_VERTICAL}px`,
    paddingRight: customStyles?.paddingRight
      ? `${customStyles.paddingRight}px`
      : `${QUESTION_DIMENSIONS.INPUT_PADDING_HORIZONTAL}px`,
    paddingBottom: customStyles?.paddingBottom
      ? `${customStyles.paddingBottom}px`
      : `${QUESTION_DIMENSIONS.INPUT_PADDING_VERTICAL}px`,
    paddingLeft: customStyles?.paddingLeft
      ? `${customStyles.paddingLeft}px`
      : `${QUESTION_DIMENSIONS.INPUT_PADDING_HORIZONTAL}px`,
    marginTop: customStyles?.marginTop ? `${customStyles.marginTop}px` : '0',
    marginRight: customStyles?.marginRight ? `${customStyles.marginRight}px` : '0',
    marginBottom: customStyles?.marginBottom ? `${customStyles.marginBottom}px` : '0',
    marginLeft: customStyles?.marginLeft ? `${customStyles.marginLeft}px` : '0',
    boxShadow: customStyles?.boxShadow || 'none',
    opacity: customStyles?.opacity !== undefined ? customStyles.opacity : 1,
  };
}

/**
 * Generates container block styles with customization support
 *
 * @param layout - Layout direction ('horizontal' or 'vertical')
 * @param questionInputSpacing - Spacing between question and input
 * @param customStyles - Custom question block styles
 * @returns Computed container block styles
 */
export function generateBlockStyles(
  layout: string = 'vertical',
  questionInputSpacing: number = QUESTION_DIMENSIONS.QUESTION_INPUT_SPACING,
  customStyles?: QuestionFieldStyles['questionBlock']
): BlockStyles {
  return {
    width: customStyles?.width ? `${customStyles.width}px` : '100%',
    height: customStyles?.height ? `${customStyles.height}px` : 'auto',
    minWidth: customStyles?.minWidth ? `${customStyles.minWidth}px` : 'auto',
    minHeight: customStyles?.minHeight ? `${customStyles.minHeight}px` : 'auto',
    maxWidth: customStyles?.maxWidth ? `${customStyles.maxWidth}px` : 'none',
    maxHeight: customStyles?.maxHeight ? `${customStyles.maxHeight}px` : 'none',
    backgroundColor: customStyles?.backgroundColor || 'transparent',
    backgroundImage: customStyles?.backgroundImage
      ? `url(${customStyles.backgroundImage})`
      : 'none',
    backgroundSize: customStyles?.backgroundSize || 'auto',
    backgroundPosition: customStyles?.backgroundPosition || 'center',
    borderColor: customStyles?.borderColor || 'transparent',
    borderWidth: customStyles?.borderWidth ? `${customStyles.borderWidth}px` : '0',
    borderStyle: customStyles?.borderStyle || 'solid',
    borderRadius: customStyles?.borderRadius ? `${customStyles.borderRadius}px` : '0',
    paddingTop: customStyles?.paddingTop
      ? `${customStyles.paddingTop}px`
      : `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    paddingRight: customStyles?.paddingRight
      ? `${customStyles.paddingRight}px`
      : `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    paddingBottom: customStyles?.paddingBottom
      ? `${customStyles.paddingBottom}px`
      : `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    paddingLeft: customStyles?.paddingLeft
      ? `${customStyles.paddingLeft}px`
      : `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    marginTop: customStyles?.marginTop ? `${customStyles.marginTop}px` : '0',
    marginRight: customStyles?.marginRight ? `${customStyles.marginRight}px` : '0',
    marginBottom: customStyles?.marginBottom ? `${customStyles.marginBottom}px` : '0',
    marginLeft: customStyles?.marginLeft ? `${customStyles.marginLeft}px` : '0',
    display: customStyles?.display || (layout === 'horizontal' ? 'flex' : 'block'),
    flexDirection:
      layout === 'horizontal'
        ? 'row'
        : (customStyles?.flexDirection as 'row' | 'column') || 'column',
    alignItems: customStyles?.alignItems || 'flex-start',
    justifyContent: customStyles?.justifyContent || 'flex-start',
    gap: customStyles?.gap ? `${customStyles.gap}px` : `${questionInputSpacing}px`,
    boxShadow: customStyles?.boxShadow || 'none',
    transform: customStyles?.transform || 'none',
    transition: customStyles?.transition || 'none',
  };
}

/**
 * Generates placeholder styles for input fields
 *
 * @param customStyles - Custom input field styles
 * @param fallbackColor - Fallback color if no custom color provided
 * @returns Placeholder styles object
 */
export function generatePlaceholderStyles(
  customStyles?: QuestionFieldStyles['inputField'],
  fallbackColor?: string
): {
  color: string;
  fontStyle: string;
  opacity: number;
} {
  return {
    color: customStyles?.placeholderColor || fallbackColor || QUESTION_COLORS.TEXT_PLACEHOLDER,
    fontStyle: customStyles?.placeholderFontStyle || 'normal',
    opacity: QUESTION_ANIMATIONS.PLACEHOLDER_OPACITY_DEFAULT,
  };
}

/**
 * Generates CSS string for placeholder styling
 *
 * @param inputId - Unique ID for the input element
 * @param placeholderStyles - Placeholder styles object
 * @returns CSS string for placeholder styling
 */
export function generatePlaceholderCSS(
  inputId: string,
  placeholderStyles: { color: string; fontStyle: string; opacity: number }
): string {
  return `
    #${inputId}::placeholder {
      color: ${placeholderStyles.color} !important;
      font-style: ${placeholderStyles.fontStyle} !important;
      opacity: ${placeholderStyles.opacity} !important;
    }
    #${inputId}:focus::placeholder {
      opacity: ${QUESTION_ANIMATIONS.PLACEHOLDER_OPACITY_FOCUS} !important;
    }
  `;
}

/**
 * Generates standard container styles for question components
 *
 * @param containerHeight - Height of the container
 * @param themeStyles - Theme styles from context
 * @returns Standard container styles
 */
export function generateStandardContainerStyles(
  containerHeight: number,
  themeStyles?: ThemeStyles
): React.CSSProperties {
  return {
    width: '100%',
    height: `${containerHeight}px`,
    minHeight: `${containerHeight}px`,
    padding: `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    backgroundColor: themeStyles?.backgroundColor || QUESTION_COLORS.BACKGROUND_DEFAULT,
    borderRadius: `${QUESTION_DIMENSIONS.CONTAINER_BORDER_RADIUS}px`,
    border: `1px solid ${QUESTION_COLORS.BORDER_DEFAULT}`,
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'space-between',
    boxSizing: 'border-box' as const,
  };
}

/**
 * Generates radio option styles
 *
 * @param isPreview - Whether in preview mode
 * @param isSelected - Whether the option is selected
 * @param themeStyles - Theme styles from context
 * @returns Radio option styles object
 */
export function generateRadioOptionStyles(
  isPreview: boolean,
  isSelected: boolean,
  themeStyles?: ThemeStyles
): {
  container: React.CSSProperties;
  input: React.CSSProperties;
  label: React.CSSProperties;
} {
  return {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: `${QUESTION_DIMENSIONS.OPTION_GAP}px`,
      padding: `${QUESTION_DIMENSIONS.OPTION_PADDING}px ${QUESTION_DIMENSIONS.OPTION_PADDING + 4}px`,
      borderRadius: '6px',
      cursor: isPreview ? 'pointer' : 'default',
      transition: QUESTION_ANIMATIONS.HOVER_TRANSITION,
      border: '1px solid transparent',
      backgroundColor: isSelected ? QUESTION_COLORS.SELECTION_BACKGROUND : 'transparent',
      borderColor: isSelected ? QUESTION_COLORS.SELECTION_BORDER : 'transparent',
    },
    input: {
      width: `${QUESTION_DIMENSIONS.RADIO_INPUT_SIZE}px`,
      height: `${QUESTION_DIMENSIONS.RADIO_INPUT_SIZE}px`,
      cursor: isPreview ? 'pointer' : 'default',
      accentColor: themeStyles?.primaryColor || QUESTION_COLORS.SELECTION_BORDER,
    },
    label: {
      fontSize: QUESTION_TYPOGRAPHY.FONT_SIZE_MEDIUM,
      color: themeStyles?.textColor || '#000000',
      cursor: isPreview ? 'pointer' : 'default',
      userSelect: 'none' as const,
      flex: '1',
    },
  };
}

/**
 * Generates suggestions dropdown styles
 *
 * @returns Suggestions dropdown styles
 */
export function generateSuggestionsStyles(): React.CSSProperties {
  return {
    position: 'absolute' as const,
    top: '100%',
    left: '0',
    right: '0',
    backgroundColor: QUESTION_COLORS.BACKGROUND_DEFAULT,
    border: `1px solid ${QUESTION_COLORS.BORDER_DEFAULT}`,
    borderTop: 'none',
    borderRadius: '0 0 6px 6px',
    maxHeight: `${QUESTION_DIMENSIONS.SUGGESTIONS_MAX_HEIGHT}px`,
    overflowY: 'auto' as const,
    zIndex: 1000,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  };
}

/**
 * Generates suggestion item styles
 *
 * @param themeStyles - Theme styles from context
 * @returns Suggestion item styles
 */
export function generateSuggestionItemStyles(themeStyles?: ThemeStyles): React.CSSProperties {
  return {
    padding: `${QUESTION_DIMENSIONS.OPTION_GAP}px ${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    cursor: 'pointer',
    borderBottom: `1px solid ${QUESTION_COLORS.BORDER_DEFAULT}`,
    fontSize: QUESTION_TYPOGRAPHY.FONT_SIZE_MEDIUM,
    color: themeStyles?.textColor || '#000000',
    backgroundColor: 'transparent',
    transition: QUESTION_ANIMATIONS.HOVER_TRANSITION,
  };
}

/**
 * Generate styles for inline input fields in multi-input components
 *
 * @param value - Current field value
 * @param placeholder - Field placeholder text
 * @param isPreview - Whether the component is in preview mode
 * @param isPlaceholder - Whether the current value is a placeholder
 * @param themeStyles - Optional theme styling overrides
 * @returns CSSProperties object for inline input fields
 */
export function generateInlineInputStyles(
  value: string,
  placeholder?: string,
  isPreview: boolean = false,
  isPlaceholder: boolean = false,
  themeStyles?: { textColor?: string }
): React.CSSProperties {
  return {
    display: 'inline-block',
    minWidth: `${QUESTION_DIMENSIONS.INLINE_INPUT_MIN_WIDTH}px`,
    maxWidth: `${QUESTION_DIMENSIONS.INLINE_INPUT_MAX_WIDTH}px`,
    width: `${Math.max(
      QUESTION_DIMENSIONS.INLINE_INPUT_MIN_WIDTH,
      (value.length || placeholder?.length || 8) * 8 + 20
    )}px`,
    margin: '0 4px',
    fontSize: QUESTION_TYPOGRAPHY.FONT_SIZE_SMALL,
    padding: '2px 6px',
    border: `1px solid ${QUESTION_COLORS.BORDER_INPUT}`,
    borderRadius: `${QUESTION_DIMENSIONS.INPUT_BORDER_RADIUS}px`,
    backgroundColor: isPreview
      ? QUESTION_COLORS.BACKGROUND_DEFAULT
      : QUESTION_COLORS.BACKGROUND_DISABLED,
    color: isPlaceholder
      ? QUESTION_COLORS.TEXT_PLACEHOLDER
      : themeStyles?.textColor || QUESTION_COLORS.TEXT_PRIMARY,
    fontStyle: isPlaceholder ? 'italic' : 'normal',
  };
}

/**
 * Generate styles for inline select fields in multi-input components
 *
 * @param isPreview - Whether the component is in preview mode
 * @param isPlaceholder - Whether the current value is a placeholder
 * @param themeStyles - Optional theme styling overrides
 * @returns CSSProperties object for inline select fields
 */
export function generateInlineSelectStyles(
  isPreview: boolean = false,
  isPlaceholder: boolean = false,
  themeStyles?: { textColor?: string }
): React.CSSProperties {
  return {
    display: 'inline-block',
    minWidth: '100px',
    maxWidth: `${QUESTION_DIMENSIONS.INLINE_INPUT_MAX_WIDTH}px`,
    margin: '0 4px',
    fontSize: QUESTION_TYPOGRAPHY.FONT_SIZE_SMALL,
    padding: '2px 6px',
    border: `1px solid ${QUESTION_COLORS.BORDER_INPUT}`,
    borderRadius: `${QUESTION_DIMENSIONS.INPUT_BORDER_RADIUS}px`,
    backgroundColor: isPreview
      ? QUESTION_COLORS.BACKGROUND_DEFAULT
      : QUESTION_COLORS.BACKGROUND_DISABLED,
    color: isPlaceholder
      ? QUESTION_COLORS.TEXT_PLACEHOLDER
      : themeStyles?.textColor || QUESTION_COLORS.TEXT_PRIMARY,
  };
}

/**
 * Generate styles for multi-input question container
 *
 * @returns CSSProperties object for question container
 */
export function generateMultiInputQuestionContainerStyles(): React.CSSProperties {
  return {
    width: '100%',
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    gap: `${QUESTION_DIMENSIONS.CONTAINER_PADDING}px`,
    minHeight: `${QUESTION_DIMENSIONS.MIN_CONTAINER_HEIGHT + 20}px`,
  };
}

/**
 * Generate styles for multi-input question text with inline inputs
 *
 * @param themeStyles - Optional theme styling overrides
 * @returns CSSProperties object for question text
 */
export function generateMultiInputQuestionTextStyles(themeStyles?: {
  textColor?: string;
}): React.CSSProperties {
  return {
    lineHeight: '1.6',
    fontSize: QUESTION_TYPOGRAPHY.FONT_SIZE_MEDIUM,
    color: themeStyles?.textColor || QUESTION_COLORS.TEXT_PRIMARY,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '4px',
  };
}

/**
 * Generate styles for text spans with pre-wrap whitespace handling
 *
 * @returns CSSProperties object for text spans
 */
export function generatePreWrapTextStyles(): React.CSSProperties {
  return {
    whiteSpace: 'pre-wrap',
  };
}

/**
 * Generate styles for required symbol indicators
 *
 * @returns CSSProperties object for required symbols
 */
export function generateRequiredSymbolStyles(): React.CSSProperties {
  return {
    color: QUESTION_COLORS.REQUIRED_INDICATOR,
    marginLeft: '4px',
  };
}
