import { useCallback, useMemo, useState } from 'react';
import { Text } from '~/components';
import { HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import styles from '../styles/QuestionRenderer.module.scss';
import type { QuestionFieldStyles } from '../types/question-styles.types';
import { HtmlInputType } from '../../shared/constants/html-input-types.constants';

/**
 * Radio Question Renderer Constants
 */
const RADIO_QUESTION_RENDERER_CONSTANTS = {
  DEFAULT_QUESTION_TEXT: 'Select an option',
  DEFAULT_REQUIRED_SYMBOL: '*',
  DEFAULT_ERROR_MESSAGE: 'Please select an option',
  DEFAULT_HELP_TEXT: 'Choose one of the available options',
  DEFAULT_VALIDATION_INFO: 'Single selection required',
  NO_OPTIONS_MESSAGE: 'No options available',
} as const;

/**
 * Radio Question Renderer Props Interface
 * @interface RadioQuestionRendererProps
 */
interface RadioQuestionRendererProps {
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
  /** Selection value change handler */
  onValueChange?: (value: string) => void;
  /** Selection validation handler */
  onValidate?: (value: string) => boolean;
}

/**
 * Radio question renderer component for RADIO question types
 *
 * This component handles rendering of radio button questions with:
 * - Question text display
 * - Radio button options for single selection
 * - Option validation and selection handling
 * - Custom styling support
 * - Error handling and help text
 * - Required field validation
 *
 * @component
 * @param {RadioQuestionRendererProps} props - Component props
 * @returns {JSX.Element} The rendered radio question component
 *
 * @example
 * ```tsx
 * <RadioQuestionRenderer
 *   field={{
 *     path: 'dog_gender',
 *     value: {
 *       type: 'RADIO',
 *       question: 'What is your dog\'s gender?',
 *       options: ['Male', 'Female', 'Prefer not to say']
 *     },
 *     displayName: 'Dog Gender'
 *   }}
 *   containerHeight={150}
 *   isPreview={true}
 * />
 * ```
 */
export function RadioQuestionRenderer({
  field,
  containerHeight,
  questionStyles = null, // eslint-disable-line @typescript-eslint/no-unused-vars
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
}: RadioQuestionRendererProps) {
  const { themeStyles } = useFieldAssignment();
  const [selectedValue, setSelectedValue] = useState<string>('');

  // Extract question data from field
  const questionData = useMemo(() => {
    let questionText: string = RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT;
    let options: string[] = [];
    let defaultValue: string = '';

    if (typeof field.value === 'string') {
      questionText = field.value;
    } else if (field.value && typeof field.value === 'object') {
      const valueObj = field.value as {
        question?: string;
        title?: string;
        message?: string;
        options?: string[];
        defaultValue?: string;
        default_value?: string;
      };

      // Extract question text
      if (valueObj.question && typeof valueObj.question === 'string') {
        questionText = valueObj.question;
      } else if (valueObj.title && typeof valueObj.title === 'string') {
        questionText = valueObj.title;
      } else if (valueObj.message && typeof valueObj.message === 'string') {
        questionText = valueObj.message;
      }

      // Extract options
      if (Array.isArray(valueObj.options)) {
        options = valueObj.options.filter(
          option => typeof option === 'string' && option.trim().length > 0
        );
      }

      // Extract default value
      if (valueObj.defaultValue && typeof valueObj.defaultValue === 'string') {
        defaultValue = valueObj.defaultValue;
      } else if (valueObj.default_value && typeof valueObj.default_value === 'string') {
        defaultValue = valueObj.default_value;
      }
    }

    // Fallback to displayName for question text
    if (questionText === RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT) {
      questionText = field.displayName || RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_QUESTION_TEXT;
    }

    return { questionText, options, defaultValue };
  }, [field.value, field.displayName]);

  // Initialize selected value with default
  useMemo(() => {
    if (questionData.defaultValue && !selectedValue) {
      setSelectedValue(questionData.defaultValue);
    }
  }, [questionData.defaultValue, selectedValue]);

  // Handle radio button selection
  const handleSelectionChange = useCallback(
    (value: string) => {
      setSelectedValue(value);
      onValueChange?.(value);

      // Validate selection
      if (onValidate) {
        onValidate(value);
      }
    },
    [selectedValue, field.path, onValueChange, onValidate]
  );

  // Generate styling
  const blockStyles = useMemo(() => {
    const baseStyles = {
      width: '100%',
      height: `${containerHeight}px`,
      minHeight: `${containerHeight}px`,
      padding: '16px',
      backgroundColor: themeStyles?.backgroundColor || '#ffffff',
      borderRadius: '8px',
      border: `1px solid #e1e1e1`,
      display: 'flex',
      flexDirection: 'column' as const,
      justifyContent: 'space-between',
      boxSizing: 'border-box' as const,
    };

    return baseStyles;
  }, [containerHeight, themeStyles]);

  // Generate container and input styling for proper sizing
  const optionsContainerStyles = useMemo(() => {
    return {
      width: '100%',
      flex: '1',
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '12px',
      minHeight: '60px', // Ensure minimum space for the options
    };
  }, []);

  const radioOptionStyles = useMemo(() => {
    return {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '8px 12px',
      borderRadius: '6px',
      cursor: isPreview ? 'pointer' : 'default',
      transition: 'background-color 0.2s ease',
      border: '1px solid transparent',
    };
  }, [isPreview]);

  const radioInputStyles = useMemo(() => {
    return {
      width: '18px',
      height: '18px',
      cursor: isPreview ? 'pointer' : 'default',
      accentColor: themeStyles?.primaryColor || '#007bff',
    };
  }, [isPreview, themeStyles]);

  const radioLabelStyles = useMemo(() => {
    return {
      fontSize: '14px',
      color: themeStyles?.textColor || '#000000',
      cursor: isPreview ? 'pointer' : 'default',
      userSelect: 'none' as const,
      flex: '1',
    };
  }, [isPreview, themeStyles]);

  // Validation info text
  const validationInfo = useMemo(() => {
    if (questionData.options.length === 0) {
      return RADIO_QUESTION_RENDERER_CONSTANTS.NO_OPTIONS_MESSAGE;
    }
    return `${questionData.options.length} option${questionData.options.length === 1 ? '' : 's'} available`;
  }, [questionData.options]);

  const requiredSymbol = isRequired
    ? RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_REQUIRED_SYMBOL
    : '';
  const displayErrorMessage =
    errorMessage ||
    (isRequired && !selectedValue ? RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_ERROR_MESSAGE : '');
  const displayHelpText = helpText || RADIO_QUESTION_RENDERER_CONSTANTS.DEFAULT_HELP_TEXT;

  return (
    <div className={styles.questionContainer} style={blockStyles}>
      {/* Question Text */}
      <div className={styles.questionTextContainer}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {questionData.questionText}
          {requiredSymbol && (
            <span className={styles.requiredSymbol} style={{ color: '#d32f2f' }}>
              {requiredSymbol}
            </span>
          )}
        </Text>
      </div>

      {/* Radio Options */}
      <div className={styles.inputContainer} style={optionsContainerStyles}>
        {questionData.options.map((option, index) => {
          const optionId = `radio-${field.path.replace(/\./g, '-')}-${index}`;
          const isSelected = selectedValue === option;

          return (
            <div
              key={`${option}-${index}`}
              style={{
                ...radioOptionStyles,
                backgroundColor: isSelected ? '#f0f8ff' : 'transparent',
                borderColor: isSelected ? '#007bff' : 'transparent',
              }}
              onClick={() => {
                if (isPreview) {
                  handleSelectionChange(option);
                }
              }}
            >
              <input
                type={HtmlInputType.RADIO}
                id={optionId}
                name={`question-radio-${field.path.replace(/\./g, '-')}`}
                value={option}
                checked={isSelected}
                disabled={!isPreview}
                onChange={() => handleSelectionChange(option)}
                style={radioInputStyles}
                data-testid={`question-radio-${field.path}-${index}`}
                data-question-type='radio'
              />
              <label htmlFor={optionId} style={radioLabelStyles}>
                {option}
              </label>
            </div>
          );
        })}

        {/* No Options Message */}
        {questionData.options.length === 0 && (
          <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              {RADIO_QUESTION_RENDERER_CONSTANTS.NO_OPTIONS_MESSAGE}
            </Text>
          </div>
        )}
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
      {isPreview && questionData.options.length > 0 && (
        <div className={styles.validationContainer}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {validationInfo}
          </Text>
        </div>
      )}
    </div>
  );
}
