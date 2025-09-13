import type { BorderStyleType, TextAlignType } from '../../../core/types/core-editor.types';

/**
 * Base typography styling properties that can be reused across all text-based components
 * @interface BaseTypographyStyles
 */
export interface BaseTypographyStyles {
  // Font properties
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontStyle?: 'normal' | 'italic';
  lineHeight?: number;
  letterSpacing?: number;

  // Text appearance
  color?: string;
  textAlign?: TextAlignType;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  textDecoration?: 'none' | 'underline' | 'line-through' | 'overline';

  // Text effects
  textShadow?: string;
  opacity?: number;
}

/**
 * Base spacing styling properties for margin and padding
 * @interface BaseSpacingStyles
 */
export interface BaseSpacingStyles {
  // Margin
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;

  // Padding
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
}

/**
 * Base border styling properties
 * @interface BaseBorderStyles
 */
export interface BaseBorderStyles {
  borderColor?: string;
  borderWidth?: number;
  borderStyle?: BorderStyleType;
  borderRadius?: number;
}

/**
 * Base state styling properties for hover, focus, and active states
 * @interface BaseStateStyles
 */
export interface BaseStateStyles {
  // Background colors
  backgroundColor?: string;
  hoverBackgroundColor?: string;
  focusBackgroundColor?: string;
  activeBackgroundColor?: string;

  // Border colors for states
  hoverBorderColor?: string;
  focusBorderColor?: string;
  activeBorderColor?: string;

  // Text colors for states
  hoverTextColor?: string;
  focusTextColor?: string;
  activeTextColor?: string;

  // Effects
  boxShadow?: string;
  focusBoxShadow?: string;
  hoverBoxShadow?: string;
  activeBoxShadow?: string;

  // Outline (mainly for focus states)
  focusOutline?: string;
}

/**
 * Base container/block styling properties
 * @interface BaseContainerStyles
 */
export interface BaseContainerStyles extends BaseSpacingStyles, BaseBorderStyles, BaseStateStyles {
  // Dimensions
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;

  // Background
  backgroundImage?: string;
  backgroundSize?: 'cover' | 'contain' | 'auto';
  backgroundPosition?: string;

  // Layout
  display?: 'block' | 'flex' | 'inline-block';
  flexDirection?: 'row' | 'column';
  alignItems?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justifyContent?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  gap?: number;

  // Effects
  transform?: string;
  transition?: string;

  // Responsive
  mobileWidth?: number;
  tabletWidth?: number;
  desktopWidth?: number;
}

/**
 * Base input field styling properties
 * @interface BaseInputStyles
 */
export interface BaseInputStyles
  extends BaseTypographyStyles,
    BaseStateStyles,
    BaseBorderStyles,
    BaseSpacingStyles {
  // Placeholder
  placeholderColor?: string;
  placeholderFontStyle?: 'normal' | 'italic';
  placeholderText?: string;

  // Input behavior
  caretColor?: string;
  selectionBackgroundColor?: string;
  selectionColor?: string;

  // Dimensions
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;

  // Input-specific properties
  autoComplete?: string;
  maxLength?: number;
  pattern?: string;
}

/**
 * Unit type for measurements
 */
export type Unit = 'px' | 'rem' | 'em' | '%';

/**
 * Value with unit for measurements that support different units
 */
export interface ValueWithUnit {
  value: number;
  unit: Unit;
}

/**
 * Enhanced typography styles with unit support
 */
export interface EnhancedTypographyStyles
  extends Omit<BaseTypographyStyles, 'fontSize' | 'letterSpacing'> {
  fontSize?: ValueWithUnit;
  letterSpacing?: ValueWithUnit;
}

/**
 * Enhanced spacing styles with unit support
 */
export interface EnhancedSpacingStyles {
  marginTop?: ValueWithUnit;
  marginRight?: ValueWithUnit;
  marginBottom?: ValueWithUnit;
  marginLeft?: ValueWithUnit;
  paddingTop?: ValueWithUnit;
  paddingRight?: ValueWithUnit;
  paddingBottom?: ValueWithUnit;
  paddingLeft?: ValueWithUnit;
}
