/**
 * Autocomplete Question Renderer Component
 *
 * Refactored version demonstrating best practices from the file refactoring checklist.
 * This component handles rendering of autocomplete/typeahead questions with
 * extracted utilities, constants, and improved performance optimizations.
 *
 * @module AutocompleteQuestionRenderer
 */

import type { MouseEvent } from 'react';
import { useCallback, useMemo, useState } from 'react';

import { Text, TextField } from '~/components';

import { HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';

import {
  AUTOCOMPLETE_CONSTANTS,
  QUESTION_COLORS,
  QUESTION_DIMENSIONS,
  QUESTION_TEXT_CONSTANTS,
  QUESTION_TIMINGS,
  QuestionType,
} from '../constants';
import {
  extractSelectionQuestionData,
  generateStandardContainerStyles,
  generateSuggestionItemStyles,
  generateSuggestionsStyles,
} from '../utils';

import styles from '../styles/QuestionRenderer.module.scss';
import type { SelectionQuestionRendererProps } from '../types';
import type { ExtractedQuestionData } from '../utils/question-data-extraction.utils';

/**
 * Autocomplete question renderer component for AUTOCOMPLETE question types
 *
 * This component handles rendering of autocomplete/typeahead questions with:
 * - Question text display
 * - Text input with autocomplete suggestions
 * - Options filtering based on user input
 * - Custom styling support
 * - Error handling and help text
 * - Required field validation
 *
 * @component
 * @param props - Component props
 * @returns The rendered autocomplete question component
 *
 * @example
 * ```tsx
 * <AutocompleteQuestionRenderer
 *   field={{
 *     path: 'user_city',
 *     value: {
 *       type: 'AUTOCOMPLETE',
 *       question: 'Which city do you live in?',
 *       options: ['New York', 'Los Angeles', 'Chicago']
 *     },
 *     displayName: 'City Selection'
 *   }}
 *   containerHeight={150}
 *   isPreview={true}
 * />
 * ```
 */
export function AutocompleteQuestionRenderer({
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

  // Component state
  const [inputValue, setInputValue] = useState<string>('');
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [filteredOptions, setFilteredOptions] = useState<string[]>([]);

  // Extract question data using utility function
  const questionData: ExtractedQuestionData = useMemo(
    () => extractSelectionQuestionData(field, 'AUTOCOMPLETE' as unknown as QuestionType),
    [field]
  );

  // Initialize input value with default
  useMemo(() => {
    if (questionData.defaultValue && !inputValue) {
      setInputValue(questionData.defaultValue);
    }
  }, [questionData.defaultValue, inputValue]);

  // Filter options based on input with proper memoization
  const updateFilteredOptions = useCallback(
    (searchValue: string): void => {
      if (searchValue.length < AUTOCOMPLETE_CONSTANTS.MIN_SEARCH_LENGTH) {
        setFilteredOptions([]);
        setShowSuggestions(false);
        return;
      }

      const filtered = questionData.options.filter(option =>
        option.toLowerCase().includes(searchValue.toLowerCase())
      );

      setFilteredOptions(filtered);
      setShowSuggestions(filtered.length > 0);
    },
    [questionData.options] // Proper dependency array
  );

  // Handle input change with validation
  const handleInputChange = useCallback(
    (value: string): void => {
      setInputValue(value);
      updateFilteredOptions(value);
      onValueChange?.(value);

      // Validate input if validator provided
      if (onValidate) {
        onValidate(value);
      }
    },
    [onValueChange, onValidate, updateFilteredOptions] // Proper dependencies
  );

  // Handle suggestion selection
  const handleSuggestionSelect = useCallback(
    (suggestion: string): void => {
      setInputValue(suggestion);
      setShowSuggestions(false);
      setFilteredOptions([]);
      onValueChange?.(suggestion);

      // Validate selected suggestion
      if (onValidate) {
        onValidate(suggestion);
      }
    },
    [onValueChange, onValidate] // Proper dependencies
  );

  // Handle input focus
  const handleInputFocus = useCallback((): void => {
    if (inputValue.length >= AUTOCOMPLETE_CONSTANTS.MIN_SEARCH_LENGTH) {
      updateFilteredOptions(inputValue);
    }
  }, [inputValue, updateFilteredOptions]);

  // Handle input blur with delay for suggestion selection
  const handleInputBlur = useCallback((): void => {
    setTimeout(() => setShowSuggestions(false), QUESTION_TIMINGS.SUGGESTION_HIDE_DELAY);
  }, []);

  // Handle suggestion item mouse down
  const handleSuggestionMouseDown = useCallback(
    (option: string) =>
      (event: MouseEvent<HTMLDivElement>): void => {
        event.preventDefault(); // Prevent input blur
        handleSuggestionSelect(option);
      },
    [handleSuggestionSelect]
  );

  // Handle suggestion item mouse events for hover effects
  const handleSuggestionMouseEnter = useCallback((event: MouseEvent<HTMLDivElement>): void => {
    (event.target as HTMLElement).style.backgroundColor = QUESTION_COLORS.HOVER_BACKGROUND;
  }, []);

  const handleSuggestionMouseLeave = useCallback((event: MouseEvent<HTMLDivElement>): void => {
    (event.target as HTMLElement).style.backgroundColor = 'transparent';
  }, []);

  // Generate styling using utility functions
  const blockStyles = useMemo(
    () => generateStandardContainerStyles(containerHeight, themeStyles),
    [containerHeight, themeStyles]
  );

  const suggestionsStyles = useMemo(() => generateSuggestionsStyles(), []);

  const suggestionItemStyles = useMemo(
    () => generateSuggestionItemStyles(themeStyles),
    [themeStyles]
  );

  // Generate container and input styling for proper sizing
  const inputContainerStyles = useMemo(
    () => ({
      width: '100%',
      flex: '1',
      display: 'flex',
      flexDirection: 'column' as const,
      minHeight: `${QUESTION_DIMENSIONS.MIN_CONTAINER_HEIGHT}px`,
      position: 'relative' as const,
    }),
    []
  );

  const inputWrapperStyles = useMemo(() => {
    const inputHeight = Math.max(
      QUESTION_DIMENSIONS.MIN_INPUT_HEIGHT,
      Math.min(60, containerHeight * 0.3)
    );

    return {
      width: '100%',
      minHeight: `${inputHeight}px`,
      display: 'flex',
      alignItems: 'center',
      position: 'relative' as const,
    };
  }, [containerHeight]);

  // Validation and display text calculations
  const validationInfo = useMemo(() => {
    if (questionData.options.length === 0) {
      return AUTOCOMPLETE_CONSTANTS.NO_OPTIONS_MESSAGE;
    }
    return `${questionData.options.length} option${questionData.options.length === 1 ? '' : 's'} available`;
  }, [questionData.options.length]);

  const placeholderText = useMemo(
    () => questionData.placeholder || AUTOCOMPLETE_CONSTANTS.DEFAULT_PLACEHOLDER,
    [questionData.placeholder]
  );

  const requiredSymbol = useMemo(
    () => (isRequired ? QUESTION_TEXT_CONSTANTS.DEFAULT_REQUIRED_SYMBOL : ''),
    [isRequired]
  );

  const displayErrorMessage = useMemo(() => {
    if (errorMessage) return errorMessage;
    if (isRequired && !inputValue) {
      return QUESTION_TEXT_CONSTANTS.DEFAULT_ERROR_MESSAGE;
    }
    return '';
  }, [errorMessage, isRequired, inputValue]);

  const displayHelpText = useMemo(
    () => helpText || QUESTION_TEXT_CONSTANTS.DEFAULT_HELP_TEXT,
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

      {/* Autocomplete Input */}
      <div className={styles.inputContainer} style={inputContainerStyles}>
        <div style={inputWrapperStyles}>
          <div style={{ width: '100%', position: 'relative' }}>
            <TextField
              id={`question-autocomplete-${field.path.replace(/\./g, '-')}`}
              label=''
              autoComplete='off'
              type='text'
              value={inputValue}
              placeholder={placeholderText}
              disabled={!isPreview}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              data-testid={`question-autocomplete-${field.path}`}
              data-question-type='autocomplete'
            />

            {/* Suggestions Dropdown */}
            {showSuggestions && filteredOptions.length > 0 && (
              <div style={suggestionsStyles}>
                {filteredOptions.slice(0, 10).map((option, index) => (
                  <div
                    key={`${option}-${index}`}
                    style={suggestionItemStyles}
                    onMouseDown={handleSuggestionMouseDown(option)}
                    onMouseEnter={handleSuggestionMouseEnter}
                    onMouseLeave={handleSuggestionMouseLeave}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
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
