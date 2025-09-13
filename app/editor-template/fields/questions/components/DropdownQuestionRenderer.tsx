/**
 * Dropdown Question Renderer Component
 *
 * Refactored version demonstrating best practices from the file refactoring checklist.
 * This component handles rendering of dropdown/select questions with
 * extracted utilities, constants, and improved performance optimizations.
 *
 * @module DropdownQuestionRenderer
 */

import { useCallback, useMemo, useState } from 'react';

import { Select, Text } from '~/components';

import { HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';

import {
  DROPDOWN_CONSTANTS,
  QUESTION_COLORS,
  QUESTION_DIMENSIONS,
  QUESTION_TEXT_CONSTANTS,
  QuestionType,
} from '../constants';
import { extractSelectionQuestionData, generateStandardContainerStyles } from '../utils';

import styles from '../styles/QuestionRenderer.module.scss';
import type { SelectionQuestionRendererProps } from '../types';
import type { ExtractedQuestionData } from '../utils/question-data-extraction.utils';

/**
 * Dropdown question renderer component for DROPDOWN question types
 *
 * This component handles rendering of dropdown/select questions with:
 * - Question text display
 * - Dropdown/select input with options
 * - Option validation and selection handling
 * - Custom styling support
 * - Error handling and help text
 * - Required field validation
 *
 * @component
 * @param {DropdownQuestionRendererProps} props - Component props
 * @returns {JSX.Element} The rendered dropdown question component
 *
 * @example
 * ```tsx
 * <DropdownQuestionRenderer
 *   field={{
 *     path: 'dog_breed',
 *     value: {
 *       type: 'DROPDOWN',
 *       question: 'What breed is your dog?',
 *       options: ['Labrador', 'Poodle', 'Mixed Breed']
 *     },
 *     displayName: 'Dog Breed'
 *   }}
 *   containerHeight={150}
 *   isPreview={true}
 * />
 * ```
 */
export function DropdownQuestionRenderer({
  field,
  containerHeight,
  questionStyles = null, // eslint-disable-line @typescript-eslint/no-unused-vars
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
}: SelectionQuestionRendererProps): JSX.Element {
  const { themeStyles } = useFieldAssignment();
  const [selectedValue, setSelectedValue] = useState<string>('');

  // Extract question data using utility function
  const questionData: ExtractedQuestionData = useMemo(
    () => extractSelectionQuestionData(field, QuestionType.DROPDOWN),
    [field]
  );

  // Initialize selected value with default
  useMemo(() => {
    if (questionData.defaultValue && !selectedValue) {
      setSelectedValue(questionData.defaultValue);
    }
  }, [questionData.defaultValue, selectedValue]);

  // Handle selection change
  const handleSelectionChange = useCallback(
    (value: string): void => {
      // Don't allow placeholder selection
      if (value === '__placeholder__') {
        return;
      }

      // Handle empty option values
      const actualValue = value.startsWith('__empty_option_') ? '' : value;
      setSelectedValue(actualValue);
      onValueChange?.(actualValue);

      // Validate selection
      if (onValidate) {
        onValidate(actualValue);
      }
    },
    [onValueChange, onValidate] // Proper dependencies
  );

  // Generate styling using utility functions
  const blockStyles = useMemo(
    () => generateStandardContainerStyles(containerHeight, themeStyles),
    [containerHeight, themeStyles]
  );
  // Generate options for Select component
  const selectOptions = useMemo(() => {
    const options = [
      { label: questionData.placeholder, value: '__placeholder__', disabled: true },
      ...questionData.options.map((option, index) => ({
        label: option,
        value: option || `__empty_option_${index}__`,
      })),
    ];

    return options;
  }, [questionData.options, questionData.placeholder]);

  // Generate container and input styling for proper sizing
  const inputContainerStyles = useMemo(
    () => ({
      width: '100%',
      flex: '1',
      display: 'flex',
      flexDirection: 'column' as const,
      minHeight: `${QUESTION_DIMENSIONS.MIN_CONTAINER_HEIGHT}px`,
    }),
    []
  );

  const selectWrapperStyles = useMemo(() => {
    const selectHeight = Math.max(
      QUESTION_DIMENSIONS.MIN_INPUT_HEIGHT,
      Math.min(60, containerHeight * 0.3)
    );

    return {
      width: '100%',
      minHeight: `${selectHeight}px`,
      display: 'flex',
      alignItems: 'center',
    };
  }, [containerHeight]);

  // Validation and display text calculations
  const validationInfo = useMemo(() => {
    if (questionData.options.length === 0) {
      return DROPDOWN_CONSTANTS.NO_OPTIONS_MESSAGE;
    }
    return `${questionData.options.length} option${questionData.options.length === 1 ? '' : 's'} available`;
  }, [questionData.options.length]);

  const placeholderText = useMemo(
    () => questionData.placeholder || DROPDOWN_CONSTANTS.DEFAULT_PLACEHOLDER,
    [questionData.placeholder]
  );

  const requiredSymbol = useMemo(
    () => (isRequired ? QUESTION_TEXT_CONSTANTS.DEFAULT_REQUIRED_SYMBOL : ''),
    [isRequired]
  );

  const displayErrorMessage = useMemo(() => {
    if (errorMessage) return errorMessage;
    if (isRequired && !selectedValue) {
      return DROPDOWN_CONSTANTS.DEFAULT_ERROR_MESSAGE;
    }
    return '';
  }, [errorMessage, isRequired, selectedValue]);

  const displayHelpText = useMemo(
    () => helpText || DROPDOWN_CONSTANTS.DEFAULT_HELP_TEXT,
    [helpText]
  );

  return (
    <div className={styles.questionContainer} style={blockStyles}>
      {/* Question Text */}
      <div className={styles.questionTextContainer}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {questionData.questionText}
          {requiredSymbol && (
            <span
              className={styles.requiredSymbol}
              style={{ color: QUESTION_COLORS.REQUIRED_INDICATOR }}
            >
              {requiredSymbol}
            </span>
          )}
        </Text>
      </div>

      {/* Dropdown/Select Input */}
      <div className={styles.inputContainer} style={inputContainerStyles}>
        <div style={selectWrapperStyles}>
          <div style={{ width: '100%' }}>
            <Select
              id={`question-dropdown-${field.path.replace(/\./g, '-')}`}
              label=''
              options={selectOptions}
              value={selectedValue || '__placeholder__'}
              placeholder={placeholderText}
              disabled={!isPreview || questionData.options.length === 0}
              onChange={handleSelectionChange}
              data-testid={`question-dropdown-${field.path}`}
              data-question-type='dropdown'
            />
          </div>
        </div>
      </div>

      {/* Error Message */}
      {displayErrorMessage && (
        <div className={styles.errorContainer}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {displayErrorMessage}
          </Text>
        </div>
      )}

      {/* Help Text */}
      {displayHelpText && !displayErrorMessage && (
        <div className={styles.helpContainer}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {displayHelpText}
          </Text>
        </div>
      )}

      {/* Validation Info */}
      {isPreview && (
        <div className={styles.validationContainer}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {validationInfo}
          </Text>
        </div>
      )}
    </div>
  );
}
