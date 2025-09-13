/**
 * Text Question Renderer Component
 *
 * Refactored version demonstrating best practices from the file refactoring checklist.
 * This component handles rendering of text input questions with extracted utilities,
 * constants, and improved performance optimizations.
 *
 * @module TextQuestionRenderer
 */

import { useCallback, useMemo } from 'react';

import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import { HtmlInputType } from '../../shared/constants/html-input-types.constants';

import { QUESTION_TEXT_CONSTANTS, TEXT_CONSTANTS } from '../constants';
import {
  extractTextQuestionData,
  generateInputFieldStyles,
  generatePlaceholderCSS,
  generateQuestionTextStyles,
  generateRequiredSymbolStyles,
  generateStandardContainerStyles,
} from '../utils';

import { QuestionType } from '../constants/question-types.constants';
import styles from '../styles/QuestionRenderer.module.scss';
import type { TextQuestionRendererProps } from '../types';

/**
 * Universal Question Field Data Structure
 *
 * The renderer supports multiple data formats for maximum flexibility:
 *
 * 1. Simple String Format:
 *    field.value = "What is your name?"
 *
 * 2. Rich Object Format:
 *    field.value = {
 *      question: "What is your email address?",
 *      placeholder: "Enter your email",
 *      defaultValue: "user@example.com",
 *      type: "email"
 *    }
 *
 * 3. Auto-Detection from DisplayName:
 *    displayName = "Email Address (Type: EMAIL)"
 *    displayName = "Phone Number (Type: PHONE)"
 *    displayName = "Age (Type: NUMBER)"
 *
 * Supported Question Types:
 * - TEXT: Regular text input
 * - EMAIL: Email input with validation
 * - NUMBER: Numeric input with number controls
 * - PHONE/TEL: Phone number input
 * - PASSWORD: Password input with masked characters
 *
 * Styling Features:
 * - Question text styling (typography, colors, spacing)
 * - Input field styling (colors, dimensions, borders, focus states)
 * - Placeholder styling (color, font style, opacity)
 * - Default value styling (uses input field styles)
 * - Container block styling (layout, background, effects)
 * - Error message and help text styling
 */

/**
 * Universal question renderer component with comprehensive styling support
 *
 * Renders questions for multiple input types (TEXT, NUMBER, EMAIL, PHONE) with
 * separate styling for question text, input field, and container block.
 * Supports validation, error messages, help text, placeholders, default values,
 * and responsive design. Uses the question styling system for full customization.
 *
 * @component
 * @param {TextQuestionRendererProps} props - Component props
 * @returns {JSX.Element} Styled question with input field
 *
 * @example
 * ```tsx
 * // TEXT question
 * <UniversalQuestionRenderer
 *   field={{
 *     path: 'user.name',
 *     value: { question: 'What is your name?', placeholder: 'Enter your name', defaultValue: 'John' },
 *     displayName: 'Name Question (Type: TEXT)'
 *   }}
 *   containerHeight={150}
 *   isRequired={true}
 * />
 *
 * // EMAIL question
 * <UniversalQuestionRenderer
 *   field={{
 *     path: 'user.email',
 *     value: { question: 'What is your email?', placeholder: 'Enter your email address' },
 *     displayName: 'Email Question (Type: EMAIL)'
 *   }}
 *   containerHeight={150}
 * />
 *
 * // NUMBER question
 * <UniversalQuestionRenderer
 *   field={{
 *     path: 'user.age',
 *     value: { question: 'What is your age?', placeholder: 'Enter your age', type: 'number' },
 *     displayName: 'Age Question (Type: NUMBER)'
 *   }}
 *   containerHeight={150}
 * />
 *
 * // PHONE question
 * <UniversalQuestionRenderer
 *   field={{
 *     path: 'user.phone',
 *     value: { question: 'What is your phone number?', placeholder: 'Enter your phone number' },
 *     displayName: 'Phone Question (Type: PHONE)'
 *   }}
 *   containerHeight={150}
 * />
 * ```
 */
export function TextQuestionRenderer({
  field,
  containerHeight,
  questionStyles = null,
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
  detectedQuestionType = QuestionType.TEXT,
}: TextQuestionRendererProps): JSX.Element {
  const { themeStyles } = useFieldAssignment();

  // Extract question data using utility function
  const questionData = useMemo(() => {
    const extractedData = extractTextQuestionData(field, detectedQuestionType);

    // Map question type to HTML input type
    let inputType = HtmlInputType.TEXT;
    switch (detectedQuestionType) {
      case QuestionType.EMAIL:
        inputType = HtmlInputType.EMAIL;
        break;
      case QuestionType.PHONE:
      case QuestionType.TEL:
        inputType = HtmlInputType.TEL;
        break;
      case QuestionType.PASSWORD:
        inputType = HtmlInputType.PASSWORD;
        break;
      case QuestionType.URL:
        inputType = HtmlInputType.URL;
        break;
      case QuestionType.TEXT:
      default:
        inputType = HtmlInputType.TEXT;
        break;
    }

    return {
      ...extractedData,
      inputType,
    };
  }, [field, detectedQuestionType]);

  // Generate styling using utility functions
  const questionTextStyles = useMemo(
    () => generateQuestionTextStyles(containerHeight, themeStyles, questionStyles?.questionText),
    [containerHeight, themeStyles, questionStyles?.questionText]
  );

  const inputFieldStyles = useMemo(
    () => generateInputFieldStyles(containerHeight, themeStyles, questionStyles?.inputField),
    [containerHeight, themeStyles, questionStyles?.inputField]
  );

  const blockStyles = useMemo(
    () => generateStandardContainerStyles(containerHeight, themeStyles),
    [containerHeight, themeStyles]
  );

  // Handle input change
  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      if (onValueChange) {
        onValueChange(value);
      }
      if (onValidate) {
        onValidate(value);
      }
    },
    [onValueChange, onValidate]
  );

  // Build placeholder text (use custom placeholder from styles or extracted placeholder)
  const placeholderText = questionStyles?.inputField?.placeholderText || questionData.placeholder;

  // Required indicator
  const showRequired = isRequired || questionStyles?.questionText?.required;
  const requiredSymbol =
    questionStyles?.questionText?.requiredSymbol || QUESTION_TEXT_CONSTANTS.DEFAULT_REQUIRED_SYMBOL;

  // Error and help text settings
  const showErrorMessage = questionStyles?.errorMessage?.display !== false;
  const showHelpText = questionStyles?.helpText?.display !== false;
  const finalErrorMessage = errorMessage || TEXT_CONSTANTS.DEFAULT_ERROR_MESSAGE;
  const finalHelpText = helpText || TEXT_CONSTANTS.DEFAULT_HELP_TEXT;

  // Create CSS for placeholder styling using utility
  const placeholderCSS = useMemo(() => {
    const inputId = `question-input-${field.path.replace(/\./g, '-')}`;
    const placeholderStyles = {
      color: questionStyles?.inputField?.placeholderColor || '#999999',
      fontStyle: questionStyles?.inputField?.placeholderFontStyle || 'normal',
      opacity: 0.6,
    };
    return generatePlaceholderCSS(inputId, placeholderStyles);
  }, [field.path, questionStyles?.inputField]);

  return (
    <div className={styles.questionContainer} style={blockStyles}>
      {/* Dynamic placeholder styling */}
      <style>{placeholderCSS}</style>

      {/* Question Text */}
      <div className={styles.questionText} style={questionTextStyles as React.CSSProperties}>
        {questionData.questionText}
        {showRequired && (
          <span className={styles.requiredIndicator} style={generateRequiredSymbolStyles()}>
            {` ${requiredSymbol}`}
          </span>
        )}
      </div>

      {/* Input Field */}
      <input
        id={`question-input-${field.path.replace(/\./g, '-')}`}
        type={questionData.inputType}
        className={styles.questionInput}
        placeholder={placeholderText}
        defaultValue={questionData.defaultValue}
        style={inputFieldStyles as React.CSSProperties}
        disabled={!isPreview}
        onChange={handleInputChange}
        data-testid={`question-input-${field.path}`}
        data-question-type={questionData.inputType}
      />

      {/* Error Message */}
      {showErrorMessage && errorMessage && (
        <div className={styles.errorMessage}>{finalErrorMessage}</div>
      )}

      {/* Help Text */}
      {showHelpText && helpText && <div className={styles.helpText}>{finalHelpText}</div>}
    </div>
  );
}

// Export for backward compatibility and specific use cases
export const TextQuestionRendererComponent = TextQuestionRenderer;
