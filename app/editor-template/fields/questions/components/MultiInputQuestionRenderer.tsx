/**
 * Multi Input Question Renderer Component
 *
 * Refactored version demonstrating best practices from the file refactoring checklist.
 * This component handles rendering of composite questions with multiple inline inputs
 * with extracted utilities, constants, and improved performance optimizations.
 *
 * @module MultiInputQuestionRenderer
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Select, Text, TextField } from '~/components';

import { HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';

import { MULTI_INPUT_CONSTANTS, QUESTION_TEXT_CONSTANTS } from '../constants';
import {
  generateInlineInputStyles,
  generateInlineSelectStyles,
  generateMultiInputQuestionContainerStyles,
  generateMultiInputQuestionTextStyles,
  generatePreWrapTextStyles,
  generateRequiredSymbolStyles,
  generateStandardContainerStyles,
} from '../utils';

import styles from '../styles/QuestionRenderer.module.scss';
import type { MultiInputQuestionRendererProps } from '../types';
import type { FieldDefinition } from '../types/question-renderer.types';

/**
 * Multi Input question renderer component for MULTI_INPUT question types
 *
 * This component handles rendering of composite questions with multiple inline inputs:
 * - Parses question template with [type:token] placeholders
 * - Renders small inline input fields within the question text
 * - Supports TEXT, NUMBER, DROPDOWN, and AUTOCOMPLETE field types
 * - Maintains individual field values and validation
 *
 * @component
 * @param {MultiInputQuestionRendererProps} props - Component props
 * @returns {JSX.Element} The rendered multi-input question component
 */
export function MultiInputQuestionRenderer({
  field,
  containerHeight,
  questionStyles = null, // eslint-disable-line @typescript-eslint/no-unused-vars
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
}: MultiInputQuestionRendererProps): JSX.Element {
  const { themeStyles } = useFieldAssignment();
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const initializedRef = useRef(false);

  // Extract question data from field
  const questionData = useMemo(() => {
    let questionTemplate: string = MULTI_INPUT_CONSTANTS.DEFAULT_QUESTION_TEXT;
    let fields: FieldDefinition[] = [];

    if (field.value && typeof field.value === 'object') {
      const valueObj = field.value as {
        question?: string;
        title?: string;
        message?: string;
        fields?: FieldDefinition[];
      };

      // Extract question template
      if (valueObj.question && typeof valueObj.question === 'string') {
        questionTemplate = valueObj.question;
      } else if (valueObj.title && typeof valueObj.title === 'string') {
        questionTemplate = valueObj.title;
      } else if (valueObj.message && typeof valueObj.message === 'string') {
        questionTemplate = valueObj.message;
      }

      // Extract field definitions
      if (Array.isArray(valueObj.fields)) {
        fields = valueObj.fields.sort((a, b) => a.position - b.position);
      }
    }

    // Fallback to displayName for question text
    if (questionTemplate === MULTI_INPUT_CONSTANTS.DEFAULT_QUESTION_TEXT) {
      questionTemplate = field.displayName || MULTI_INPUT_CONSTANTS.DEFAULT_QUESTION_TEXT;
    }

    return { questionTemplate, fields };
  }, [field.value, field.displayName]);

  // Initialize field values with placeholders/defaults
  useEffect(() => {
    if (initializedRef.current || questionData.fields.length === 0) {
      return;
    }

    const initialValues: Record<string, string> = {};
    questionData.fields.forEach(fieldDef => {
      initialValues[fieldDef.data_token] = fieldDef.placeholder || '';
    });

    setFieldValues(initialValues);
    initializedRef.current = true;
  }, [questionData.fields]);

  // Handle field value change
  const handleFieldChange = useCallback(
    (token: string, value: string): void => {
      const updatedValues = { ...fieldValues, [token]: value };
      setFieldValues(updatedValues);
      onValueChange?.(updatedValues);

      // Validate all fields
      if (onValidate) {
        onValidate(updatedValues);
      }
    },
    [fieldValues, onValueChange, onValidate] // Proper dependencies
  );

  // Parse question template and render with inline inputs
  const renderQuestionWithInputs = useMemo(() => {
    const template = questionData.questionTemplate;
    const fields = questionData.fields;

    // Create a map of tokens to field definitions
    const fieldMap = new Map<string, FieldDefinition>();
    fields.forEach(fieldDef => {
      fieldMap.set(fieldDef.data_token, fieldDef);
    });

    // Split the template by field patterns
    const parts: (string | { type: string; token: string; field: FieldDefinition })[] = [];
    let lastIndex = 0;
    let match;

    const regex = new RegExp(MULTI_INPUT_CONSTANTS.FIELD_PATTERN);

    while ((match = regex.exec(template)) !== null) {
      // Add text before the match
      if (match.index > lastIndex) {
        parts.push(template.slice(lastIndex, match.index));
      }

      // Add the field placeholder
      const [, type, token] = match;
      const fieldDef = fieldMap.get(token);
      if (fieldDef) {
        parts.push({ type, token, field: fieldDef });
      } else {
        // If field definition not found, keep the original text
        parts.push(match[0]);
      }

      lastIndex = regex.lastIndex;
    }

    // Add remaining text
    if (lastIndex < template.length) {
      parts.push(template.slice(lastIndex));
    }

    return parts;
  }, [questionData.questionTemplate, questionData.fields]);

  // Render inline input field
  const renderInlineField = useCallback(
    (fieldDef: FieldDefinition) => {
      const value = fieldValues[fieldDef.data_token] || '';
      const isPlaceholder = !value || value === fieldDef.placeholder;

      const inlineInputStyles = generateInlineInputStyles(
        value,
        fieldDef.placeholder,
        isPreview,
        isPlaceholder,
        themeStyles
      );

      const inlineSelectStyles = generateInlineSelectStyles(isPreview, isPlaceholder, themeStyles);

      switch (fieldDef.type.toUpperCase()) {
        case 'DROPDOWN':
        case 'SELECT': {
          if (!fieldDef.options || fieldDef.options.length === 0) {
            return (
              <span key={fieldDef.data_token} style={inlineInputStyles}>
                [No options]
              </span>
            );
          }

          const selectOptions = [
            { label: fieldDef.placeholder || 'Select...', value: '', disabled: true },
            ...fieldDef.options.map(option => ({ label: option, value: option })),
          ];

          return (
            <div key={fieldDef.data_token} style={inlineSelectStyles}>
              <Select
                id={`multi-input-${fieldDef.data_token}`}
                label=''
                options={selectOptions}
                value={value}
                disabled={!isPreview}
                onChange={newValue => handleFieldChange(fieldDef.data_token, newValue)}
                data-testid={`multi-input-${fieldDef.data_token}`}
              />
            </div>
          );
        }

        case 'AUTOCOMPLETE': {
          // For now, render as text input with placeholder showing options
          const autocompleteHint = fieldDef.options
            ? ` (${fieldDef.options.slice(0, 3).join(', ')}...)`
            : '';
          return (
            <div key={fieldDef.data_token} style={inlineInputStyles}>
              <TextField
                id={`multi-input-${fieldDef.data_token}`}
                label=''
                autoComplete='off'
                type='text'
                value={value}
                placeholder={fieldDef.placeholder + autocompleteHint}
                disabled={!isPreview}
                onChange={newValue => handleFieldChange(fieldDef.data_token, newValue)}
                data-testid={`multi-input-${fieldDef.data_token}`}
              />
            </div>
          );
        }

        case 'NUMBER':
          return (
            <div key={fieldDef.data_token} style={inlineInputStyles}>
              <TextField
                id={`multi-input-${fieldDef.data_token}`}
                label=''
                autoComplete='off'
                type='number'
                value={value}
                placeholder={fieldDef.placeholder || '0'}
                disabled={!isPreview}
                onChange={newValue => handleFieldChange(fieldDef.data_token, newValue)}
                data-testid={`multi-input-${fieldDef.data_token}`}
              />
            </div>
          );

        case 'TEXT':
        default:
          return (
            <div key={fieldDef.data_token} style={inlineInputStyles}>
              <TextField
                id={`multi-input-${fieldDef.data_token}`}
                label=''
                autoComplete='off'
                type='text'
                value={value}
                placeholder={fieldDef.placeholder || 'Enter text'}
                disabled={!isPreview}
                onChange={newValue => handleFieldChange(fieldDef.data_token, newValue)}
                data-testid={`multi-input-${fieldDef.data_token}`}
              />
            </div>
          );
      }
    },
    [fieldValues, isPreview, themeStyles, handleFieldChange]
  );

  // Generate styling using utility functions
  const blockStyles = useMemo(
    () => generateStandardContainerStyles(containerHeight, themeStyles),
    [containerHeight, themeStyles]
  );

  const questionContainerStyles = useMemo(() => generateMultiInputQuestionContainerStyles(), []);

  const questionTextStyles = useMemo(
    () => generateMultiInputQuestionTextStyles(themeStyles),
    [themeStyles]
  );

  // Validation info text
  const validationInfo = useMemo(() => {
    const totalFields = questionData.fields.length;
    const filledFields = Object.values(fieldValues).filter(
      value => value && value.trim().length > 0
    ).length;

    return `${filledFields}/${totalFields} fields completed`;
  }, [questionData.fields, fieldValues]);

  const requiredSymbol = useMemo(
    () => (isRequired ? QUESTION_TEXT_CONSTANTS.DEFAULT_REQUIRED_SYMBOL : ''),
    [isRequired]
  );

  const displayErrorMessage = useMemo(() => {
    if (errorMessage) return errorMessage;
    if (isRequired) {
      return MULTI_INPUT_CONSTANTS.DEFAULT_ERROR_MESSAGE;
    }
    return '';
  }, [errorMessage, isRequired]);

  const displayHelpText = useMemo(
    () => helpText || MULTI_INPUT_CONSTANTS.DEFAULT_HELP_TEXT,
    [helpText]
  );

  return (
    <div className={styles.questionContainer} style={blockStyles}>
      {/* Question Text with Inline Inputs */}
      <div className={styles.questionTextContainer} style={questionContainerStyles}>
        <div style={questionTextStyles}>
          {renderQuestionWithInputs.map((part, index) => {
            if (typeof part === 'string') {
              return (
                <span key={index} style={generatePreWrapTextStyles()}>
                  {part}
                </span>
              );
            } else {
              return renderInlineField(part.field);
            }
          })}
          {requiredSymbol && (
            <span className={styles.requiredSymbol} style={generateRequiredSymbolStyles()}>
              {requiredSymbol}
            </span>
          )}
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
