import type {
  BaseContainerStyles,
  BaseInputStyles,
  BaseSpacingStyles,
  BaseStateStyles,
  BaseTypographyStyles,
} from '../../shared/types/base-styles.types';

/**
 * Question text styling properties for question labels/prompts
 * Extends base typography and spacing styles with question-specific properties
 * @interface QuestionTextStyles
 */
export interface QuestionTextStyles extends BaseTypographyStyles, BaseSpacingStyles {
  // Question-specific properties
  required?: boolean;
  requiredSymbol?: string;
  requiredColor?: string;
}

/**
 * Placeholder text styling properties
 * @interface PlaceholderStyles
 */
export interface PlaceholderStyles extends BaseTypographyStyles {
  placeholderText?: string;
}

/**
 * Question input styling properties for user input fields
 * Extends base input styles with validation-specific properties
 * @interface QuestionInputStyles
 */
export interface QuestionInputStyles extends BaseInputStyles {
  // Validation states (additional to base hover/focus states)
  validBorderColor?: string;
  validBackgroundColor?: string;
  invalidBorderColor?: string;
  invalidBackgroundColor?: string;

  // Alias for textColor to maintain compatibility
  textColor?: string;
}

/**
 * Question block styling properties for overall container
 * @interface QuestionBlockStyles
 */
export type QuestionBlockStyles = BaseContainerStyles;

/**
 * Combined question field styles interface
 * Composes the 4 main question components using base interfaces
 * @interface QuestionFieldStyles
 */
export interface QuestionFieldStyles {
  // Question label/text styling
  questionText?: QuestionTextStyles;

  // Placeholder text styling
  placeholder?: PlaceholderStyles;

  // User input text styling (the text the user types)
  userInput?: BaseTypographyStyles &
    BaseStateStyles & {
      caretColor?: string;
      selectionBackgroundColor?: string;
      selectionColor?: string;
    };

  // Input field container styling (the input element itself)
  inputField?: QuestionInputStyles;

  // Overall question block container styling
  questionBlock?: QuestionBlockStyles;

  // Additional question-specific properties
  layout?: 'vertical' | 'horizontal';
  questionInputSpacing?: number;
  errorMessage?: {
    color?: string;
    fontSize?: number;
    fontStyle?: 'normal' | 'italic';
    display?: boolean;
  };
  helpText?: {
    color?: string;
    fontSize?: number;
    fontStyle?: 'normal' | 'italic';
    display?: boolean;
  };
}

/**
 * Question styler component props
 * Updated to support the new 4-component structure
 * @interface QuestionStylerProps
 */
export interface QuestionStylerProps {
  questionStyles: QuestionFieldStyles | null;
  onStyleChange: (
    section:
      | 'questionText'
      | 'placeholder'
      | 'userInput'
      | 'inputField'
      | 'questionBlock'
      | 'layout',
    property: string,
    value: string | number | boolean | object
  ) => void;
}
