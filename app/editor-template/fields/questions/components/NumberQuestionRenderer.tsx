import { useCallback, useMemo } from 'react';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import styles from '../styles/QuestionRenderer.module.scss';
import type { QuestionFieldStyles } from '../types/question-styles.types';
import { HtmlInputType } from '../../shared/constants/html-input-types.constants';

/**
 * Number Question Field Data Structure
 *
 * The renderer supports multiple data formats for number input questions:
 *
 * 1. Simple String Format:
 *    field.value = "Enter your age"
 *
 * 2. Rich Object Format:
 *    field.value = {
 *      question: "How old are you?",
 *      placeholder: "Enter your age",
 *      defaultValue: "25",
 *      type: "NUMBER",
 *      min_value: 0,
 *      max_value: 120
 *    }
 *
 * 3. Auto-Detection from DisplayName:
 *    displayName = "Age Question (Type: NUMBER)"
 *    displayName = "Count Field (Type: NUMBER)"
 *
 * Supported Features:
 * - Number input with validation
 * - Min/max value constraints
 * - Step increments
 * - Integer vs decimal support
 * - Custom placeholder text
 * - Default values
 * - Required field validation
 * - Error messaging
 * - Help text
 *
 * Styling Features:
 * - Question text styling (typography, colors, spacing)
 * - Input field styling (colors, dimensions, borders, focus states)
 * - Placeholder styling (color, font style, opacity)
 * - Default value styling (uses input field styles)
 * - Container block styling (layout, background, effects)
 * - Error message and help text styling
 * - Number controls styling (increment/decrement buttons)
 */

const NUMBER_QUESTION_RENDERER_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Enter a number',
  DEFAULT_PLACEHOLDER: 'Enter a number...',
  DEFAULT_REQUIRED_SYMBOL: '*',
  DEFAULT_ERROR_MESSAGE: 'Please enter a valid number',
  DEFAULT_HELP_TEXT: 'Please provide a numeric value',
  DEFAULT_MIN_VALUE: undefined,
  DEFAULT_MAX_VALUE: undefined,
  DEFAULT_STEP: 1,
} as const;

interface NumberQuestionRendererProps {
  /** The JSON field data containing question information */
  field: JsonField;
  /** Container height for responsive sizing */
  containerHeight: number;
  /** Custom question styles */
  questionStyles?: QuestionFieldStyles | null;
  /** Whether the field is in preview mode */
  isPreview?: boolean;
  /** Whether the field is required */
  isRequired?: boolean;
  /** Custom validation error message */
  errorMessage?: string;
  /** Custom help text */
  helpText?: string;
  /** Input value change handler */
  onValueChange?: (value: number | null) => void;
  /** Input validation handler */
  onValidate?: (value: number | null) => boolean;
}

/**
 * Number question renderer component with comprehensive styling support
 *
 * Renders number input questions with validation, min/max constraints, and
 * separate styling for question text, input field, and container block.
 * Supports validation, error messages, help text, placeholders, default values,
 * and responsive design. Uses the question styling system for full customization.
 *
 * @component
 * @param {NumberQuestionRendererProps} props - Component props
 * @returns {JSX.Element} Styled number question with input field
 *
 * @example
 * ```tsx
 * // Age question
 * <NumberQuestionRenderer
 *   field={{
 *     path: 'user.age',
 *     value: {
 *       question: 'How old are you?',
 *       placeholder: 'Enter your age',
 *       defaultValue: '25',
 *       min_value: 0,
 *       max_value: 120
 *     },
 *     displayName: 'Age Question (Type: NUMBER)'
 *   }}
 *   containerHeight={150}
 *   isRequired={true}
 * />
 *
 * // Count question with decimal support
 * <NumberQuestionRenderer
 *   field={{
 *     path: 'product.rating',
 *     value: {
 *       question: 'Rate this product',
 *       placeholder: 'Enter rating (1.0 - 5.0)',
 *       type: 'NUMBER',
 *       min_value: 1.0,
 *       max_value: 5.0,
 *       step: 0.1
 *     },
 *     displayName: 'Rating Question (Type: NUMBER)'
 *   }}
 *   containerHeight={150}
 * />
 * ```
 */
export function NumberQuestionRenderer({
  field,
  containerHeight,
  questionStyles = null,
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
}: NumberQuestionRendererProps) {
  const { themeStyles } = useFieldAssignment();

  // Extract question data from field
  const questionData = useMemo(() => {
    let questionText: string = NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT;
    let placeholder: string = NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_PLACEHOLDER;
    let defaultValue: number | null = null;
    let minValue: number | undefined = NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_MIN_VALUE;
    let maxValue: number | undefined = NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_MAX_VALUE;
    let step: number = NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_STEP;

    // Extract from string value
    if (typeof field.value === 'string') {
      questionText = field.value;
    }
    // Extract from object value
    else if (field.value && typeof field.value === 'object') {
      const valueObj = field.value as {
        question?: string;
        placeholder?: string;
        defaultValue?: string | number;
        type?: string;
        min_value?: number;
        max_value?: number;
        step?: number;
        // Support for full question objects from JSON
        title?: string;
        message?: string;
      };

      // Extract question text from various possible fields
      if (valueObj.question && typeof valueObj.question === 'string') {
        questionText = valueObj.question;
      } else if (valueObj.title && typeof valueObj.title === 'string') {
        questionText = valueObj.title;
      } else if (valueObj.message && typeof valueObj.message === 'string') {
        questionText = valueObj.message;
      }

      if (valueObj.placeholder && typeof valueObj.placeholder === 'string') {
        placeholder = valueObj.placeholder;
      }

      // Handle default value (can be string or number)
      if (valueObj.defaultValue !== undefined) {
        if (typeof valueObj.defaultValue === 'number') {
          defaultValue = valueObj.defaultValue;
        } else if (typeof valueObj.defaultValue === 'string') {
          const parsed = parseFloat(valueObj.defaultValue);
          if (!isNaN(parsed)) {
            defaultValue = parsed;
          }
        }
      }

      // Extract validation constraints
      if (typeof valueObj.min_value === 'number') {
        minValue = valueObj.min_value;
      }
      if (typeof valueObj.max_value === 'number') {
        maxValue = valueObj.max_value;
      }
      if (typeof valueObj.step === 'number') {
        step = valueObj.step;
      }
    }

    // Fallback to displayName for question text
    if (questionText === NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT) {
      questionText = field.displayName || NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT;
    }

    const result = {
      questionText,
      placeholder,
      defaultValue,
      minValue,
      maxValue,
      step,
    };

    return result;
  }, [field.value, field.displayName, field.path]);

  // Get layout configuration
  const layout = questionStyles?.layout || 'vertical';
  const questionInputSpacing = questionStyles?.questionInputSpacing || 8;

  // Build question text styles
  const questionTextStyles = useMemo(() => {
    const baseStyles = {
      fontFamily: themeStyles?.fontFamily,
      fontSize: containerHeight < 60 ? '14px' : containerHeight < 100 ? '16px' : '18px',
      color: themeStyles?.textColor,
    };

    const customStyles = questionStyles?.questionText || {};

    return {
      ...baseStyles,
      fontFamily: customStyles.fontFamily || baseStyles.fontFamily,
      fontSize: customStyles.fontSize ? `${customStyles.fontSize}px` : baseStyles.fontSize,
      fontWeight: customStyles.fontWeight || 'normal',
      fontStyle: customStyles.fontStyle || 'normal',
      lineHeight: customStyles.lineHeight || 1.5,
      letterSpacing: customStyles.letterSpacing ? `${customStyles.letterSpacing}px` : 'normal',
      color: customStyles.color || baseStyles.color,
      textAlign: customStyles.textAlign || 'left',
      textTransform: customStyles.textTransform || 'none',
      textDecoration: customStyles.textDecoration || 'none',
      marginTop: customStyles.marginTop ? `${customStyles.marginTop}px` : '0',
      marginRight: customStyles.marginRight ? `${customStyles.marginRight}px` : '0',
      marginBottom: customStyles.marginBottom ? `${customStyles.marginBottom}px` : '0',
      marginLeft: customStyles.marginLeft ? `${customStyles.marginLeft}px` : '0',
      paddingTop: customStyles.paddingTop ? `${customStyles.paddingTop}px` : '0',
      paddingRight: customStyles.paddingRight ? `${customStyles.paddingRight}px` : '0',
      paddingBottom: customStyles.paddingBottom ? `${customStyles.paddingBottom}px` : '0',
      paddingLeft: customStyles.paddingLeft ? `${customStyles.paddingLeft}px` : '0',
      textShadow: customStyles.textShadow || 'none',
      opacity: customStyles.opacity !== undefined ? customStyles.opacity : 1,
    };
  }, [containerHeight, themeStyles, questionStyles?.questionText]);

  // Build input field styles
  const inputFieldStyles = useMemo(() => {
    const baseStyles = {
      fontFamily: themeStyles?.fontFamily,
      fontSize: containerHeight < 30 ? '12px' : containerHeight < 40 ? '14px' : '16px',
      color: themeStyles?.textColor,
      backgroundColor: themeStyles?.backgroundColor || '#ffffff',
      borderColor: '#cccccc',
    };

    const customStyles = questionStyles?.inputField || {};

    return {
      ...baseStyles,
      backgroundColor: customStyles.backgroundColor || baseStyles.backgroundColor,
      color: customStyles.textColor || baseStyles.color,
      borderColor: customStyles.borderColor || baseStyles.borderColor,
      fontFamily: customStyles.fontFamily || baseStyles.fontFamily,
      fontSize: customStyles.fontSize ? `${customStyles.fontSize}px` : baseStyles.fontSize,
      fontWeight: customStyles.fontWeight || 'normal',
      fontStyle: customStyles.fontStyle || 'normal',
      textAlign: customStyles.textAlign || 'left',
      letterSpacing: customStyles.letterSpacing ? `${customStyles.letterSpacing}px` : 'normal',
      width: customStyles.width ? `${customStyles.width}px` : '100%',
      height: customStyles.height ? `${customStyles.height}px` : 'auto',
      minWidth: customStyles.minWidth ? `${customStyles.minWidth}px` : 'auto',
      minHeight: customStyles.minHeight ? `${customStyles.minHeight}px` : 'auto',
      maxWidth: customStyles.maxWidth ? `${customStyles.maxWidth}px` : 'none',
      maxHeight: customStyles.maxHeight ? `${customStyles.maxHeight}px` : 'none',
      borderRadius: customStyles.borderRadius ? `${customStyles.borderRadius}px` : '4px',
      borderWidth: customStyles.borderWidth ? `${customStyles.borderWidth}px` : '1px',
      borderStyle: customStyles.borderStyle || 'solid',
      paddingTop: customStyles.paddingTop ? `${customStyles.paddingTop}px` : '8px',
      paddingRight: customStyles.paddingRight ? `${customStyles.paddingRight}px` : '12px',
      paddingBottom: customStyles.paddingBottom ? `${customStyles.paddingBottom}px` : '8px',
      paddingLeft: customStyles.paddingLeft ? `${customStyles.paddingLeft}px` : '12px',
      marginTop: customStyles.marginTop ? `${customStyles.marginTop}px` : '0',
      marginRight: customStyles.marginRight ? `${customStyles.marginRight}px` : '0',
      marginBottom: customStyles.marginBottom ? `${customStyles.marginBottom}px` : '0',
      marginLeft: customStyles.marginLeft ? `${customStyles.marginLeft}px` : '0',
      boxShadow: customStyles.boxShadow || 'none',
      opacity: customStyles.opacity !== undefined ? customStyles.opacity : 1,
    };
  }, [containerHeight, themeStyles, questionStyles?.inputField]);

  // Build container block styles
  const blockStyles = useMemo(() => {
    const customStyles = questionStyles?.questionBlock || {};

    return {
      width: customStyles.width ? `${customStyles.width}px` : '100%',
      height: customStyles.height ? `${customStyles.height}px` : 'auto',
      minWidth: customStyles.minWidth ? `${customStyles.minWidth}px` : 'auto',
      minHeight: customStyles.minHeight ? `${customStyles.minHeight}px` : 'auto',
      maxWidth: customStyles.maxWidth ? `${customStyles.maxWidth}px` : 'none',
      maxHeight: customStyles.maxHeight ? `${customStyles.maxHeight}px` : 'none',
      backgroundColor: customStyles.backgroundColor || 'transparent',
      backgroundImage: customStyles.backgroundImage
        ? `url(${customStyles.backgroundImage})`
        : 'none',
      backgroundSize: customStyles.backgroundSize || 'auto',
      backgroundPosition: customStyles.backgroundPosition || 'center',
      borderColor: customStyles.borderColor || 'transparent',
      borderWidth: customStyles.borderWidth ? `${customStyles.borderWidth}px` : '0',
      borderStyle: customStyles.borderStyle || 'solid',
      borderRadius: customStyles.borderRadius ? `${customStyles.borderRadius}px` : '0',
      paddingTop: customStyles.paddingTop ? `${customStyles.paddingTop}px` : '16px',
      paddingRight: customStyles.paddingRight ? `${customStyles.paddingRight}px` : '16px',
      paddingBottom: customStyles.paddingBottom ? `${customStyles.paddingBottom}px` : '16px',
      paddingLeft: customStyles.paddingLeft ? `${customStyles.paddingLeft}px` : '16px',
      marginTop: customStyles.marginTop ? `${customStyles.marginTop}px` : '0',
      marginRight: customStyles.marginRight ? `${customStyles.marginRight}px` : '0',
      marginBottom: customStyles.marginBottom ? `${customStyles.marginBottom}px` : '0',
      marginLeft: customStyles.marginLeft ? `${customStyles.marginLeft}px` : '0',
      display: customStyles.display || (layout === 'horizontal' ? 'flex' : 'block'),
      flexDirection:
        layout === 'horizontal'
          ? 'row'
          : (customStyles.flexDirection as 'row' | 'column') || 'column',
      alignItems: customStyles.alignItems || 'flex-start',
      justifyContent: customStyles.justifyContent || 'flex-start',
      gap: customStyles.gap ? `${customStyles.gap}px` : `${questionInputSpacing}px`,
      boxShadow: customStyles.boxShadow || 'none',
      transform: customStyles.transform || 'none',
      transition: customStyles.transition || 'none',
    };
  }, [questionStyles?.questionBlock, layout, questionInputSpacing]);

  // Handle input change
  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const stringValue = event.target.value;
      let numericValue: number | null = null;

      if (stringValue !== '') {
        const parsed = parseFloat(stringValue);
        if (!isNaN(parsed)) {
          numericValue = parsed;
        }
      }

      if (onValueChange) {
        onValueChange(numericValue);
      }
      if (onValidate) {
        onValidate(numericValue);
      }
    },
    [onValueChange, onValidate]
  );

  // Build placeholder text (use custom placeholder from styles or extracted placeholder)
  const placeholderText = questionStyles?.inputField?.placeholderText || questionData.placeholder;

  // Required indicator
  const showRequired = isRequired || questionStyles?.questionText?.required;
  const requiredSymbol =
    questionStyles?.questionText?.requiredSymbol ||
    NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_REQUIRED_SYMBOL;
  const requiredColor = questionStyles?.questionText?.requiredColor || '#dc2626';

  // Error and help text settings
  const showErrorMessage = questionStyles?.errorMessage?.display !== false;
  const showHelpText = questionStyles?.helpText?.display !== false;
  const finalErrorMessage =
    errorMessage || NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_ERROR_MESSAGE;
  const finalHelpText = helpText || NUMBER_QUESTION_RENDERER_CONSTANTS.DEFAULT_HELP_TEXT;

  // Build placeholder styles
  const placeholderStyles = useMemo(() => {
    const customStyles = questionStyles?.inputField || {};
    return {
      color: customStyles.placeholderColor || inputFieldStyles.color || '#999999',
      fontStyle: customStyles.placeholderFontStyle || 'normal',
      opacity: 0.6,
    };
  }, [questionStyles?.inputField, inputFieldStyles.color]);

  // Create CSS for placeholder styling
  const placeholderCSS = useMemo(() => {
    const inputId = `number-question-input-${field.path.replace(/\./g, '-')}`;
    return `
      #${inputId}::placeholder {
        color: ${placeholderStyles.color} !important;
        font-style: ${placeholderStyles.fontStyle} !important;
        opacity: ${placeholderStyles.opacity} !important;
      }
      #${inputId}:focus::placeholder {
        opacity: 0.4 !important;
      }
    `;
  }, [placeholderStyles, field.path]);

  return (
    <div className={styles.questionContainer} style={blockStyles}>
      {/* Dynamic placeholder styling */}
      <style>{placeholderCSS}</style>

      {/* Question Text */}
      <div className={styles.questionText} style={questionTextStyles}>
        {questionData.questionText}
        {showRequired && (
          <span className={styles.requiredIndicator} style={{ color: requiredColor }}>
            {` ${requiredSymbol}`}
          </span>
        )}
      </div>

      {/* Number Input Field */}
      <input
        id={`number-question-input-${field.path.replace(/\./g, '-')}`}
        type={HtmlInputType.NUMBER}
        className={styles.questionInput}
        placeholder={placeholderText}
        defaultValue={questionData.defaultValue !== null ? questionData.defaultValue : undefined}
        min={questionData.minValue}
        max={questionData.maxValue}
        step={questionData.step}
        style={inputFieldStyles}
        disabled={!isPreview}
        onChange={handleInputChange}
        data-testid={`number-question-input-${field.path}`}
        data-question-type='number'
      />

      {/* Error Message */}
      {showErrorMessage && errorMessage && (
        <div
          className={styles.errorMessage}
          style={{
            color: questionStyles?.errorMessage?.color || '#ef4444',
            fontSize: questionStyles?.errorMessage?.fontSize
              ? `${questionStyles.errorMessage.fontSize}px`
              : '14px',
            fontStyle: questionStyles?.errorMessage?.fontStyle || 'normal',
          }}
        >
          {finalErrorMessage}
        </div>
      )}

      {/* Help Text */}
      {showHelpText && helpText && (
        <div
          className={styles.helpText}
          style={{
            color: questionStyles?.helpText?.color || '#6b7280',
            fontSize: questionStyles?.helpText?.fontSize
              ? `${questionStyles.helpText.fontSize}px`
              : '12px',
            fontStyle: questionStyles?.helpText?.fontStyle || 'italic',
          }}
        >
          {finalHelpText}
        </div>
      )}

      {/* Validation Info */}
      {(questionData.minValue !== undefined || questionData.maxValue !== undefined) && (
        <div
          className={styles.validationInfo}
          style={{
            color: questionStyles?.helpText?.color || '#6b7280',
            fontSize: '11px',
            fontStyle: 'italic',
            marginTop: '4px',
          }}
        >
          {questionData.minValue !== undefined && questionData.maxValue !== undefined
            ? `Range: ${questionData.minValue} - ${questionData.maxValue}`
            : questionData.minValue !== undefined
              ? `Minimum: ${questionData.minValue}`
              : `Maximum: ${questionData.maxValue}`}
        </div>
      )}
    </div>
  );
}

// Export for backward compatibility and specific use cases
export const NumberQuestionRendererComponent = NumberQuestionRenderer;
