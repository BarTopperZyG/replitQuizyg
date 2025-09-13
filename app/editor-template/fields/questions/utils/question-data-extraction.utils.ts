/**
 * Question Data Extraction Utilities
 *
 * Centralized utility functions for extracting and parsing question data
 * from JsonField objects. These utilities eliminate code duplication across
 * all question renderer components by providing standardized data extraction methods.
 *
 * @module QuestionDataExtractionUtils
 */

import type { JsonField } from '../../../core/types/core-editor.types';
import {
  AUTOCOMPLETE_CONSTANTS,
  DROPDOWN_CONSTANTS,
  INPUT_PLACEHOLDERS,
  NUMBER_CONSTANTS,
  QUESTION_TEXT_CONSTANTS,
  RADIO_CONSTANTS,
  TEXT_CONSTANTS,
} from '../constants/question-renderer.constants';
import { QuestionType } from '../constants/question-types.constants';

/**
 * Interface for extracted question data
 */
export interface ExtractedQuestionData {
  questionText: string;
  placeholder: string;
  defaultValue: string;
  options: string[];
  minValue?: number;
  maxValue?: number;
  step?: number;
}

/**
 * Interface for field value object structure
 */
interface FieldValueObject {
  question?: string;
  title?: string;
  message?: string;
  placeholder?: string;
  defaultValue?: string | number;
  default_value?: string | number;
  options?: string[];
  min_value?: number;
  max_value?: number;
  step?: number;
  type?: string;
}

/**
 * Extracts question text from various possible sources in field data
 *
 * @param field - The JsonField containing question data
 * @param fallbackText - Default text to use if no question text found
 * @returns The extracted question text
 */
export function extractQuestionText(field: JsonField, fallbackText: string): string {
  // If field value is a string, use it as question text
  if (typeof field.value === 'string') {
    return field.value;
  }

  // If field value is an object, check for question properties
  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as FieldValueObject;

    // Check multiple possible question text fields
    if (valueObj.question && typeof valueObj.question === 'string') {
      return valueObj.question;
    }
    if (valueObj.title && typeof valueObj.title === 'string') {
      return valueObj.title;
    }
    if (valueObj.message && typeof valueObj.message === 'string') {
      return valueObj.message;
    }
  }

  // Fallback to displayName or provided fallback
  return field.displayName || fallbackText;
}

/**
 * Extracts placeholder text from field data
 *
 * @param field - The JsonField containing question data
 * @param questionType - The type of question for default placeholder
 * @param fallbackPlaceholder - Default placeholder if none found
 * @returns The extracted placeholder text
 */
export function extractPlaceholder(
  field: JsonField,
  questionType?: QuestionType,
  fallbackPlaceholder?: string
): string {
  // Extract from field value object first
  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as FieldValueObject;
    if (valueObj.placeholder && typeof valueObj.placeholder === 'string') {
      return valueObj.placeholder;
    }
  }

  // Use fallback or default
  const defaultPlaceholder = fallbackPlaceholder || QUESTION_TEXT_CONSTANTS.DEFAULT_PLACEHOLDER;

  // Set type-specific placeholder if using the generic default
  if (questionType && defaultPlaceholder === QUESTION_TEXT_CONSTANTS.DEFAULT_PLACEHOLDER) {
    switch (questionType) {
      case QuestionType.EMAIL:
        return INPUT_PLACEHOLDERS.EMAIL;
      case QuestionType.NUMBER:
        return INPUT_PLACEHOLDERS.NUMBER;
      case QuestionType.PHONE:
      case QuestionType.TEL:
        return INPUT_PLACEHOLDERS.PHONE;
      case QuestionType.PASSWORD:
        return INPUT_PLACEHOLDERS.PASSWORD;
      case QuestionType.URL:
        return INPUT_PLACEHOLDERS.URL;
      default:
        return INPUT_PLACEHOLDERS.TEXT;
    }
  }

  return defaultPlaceholder;
}

/**
 * Extracts default value from field data
 *
 * @param field - The JsonField containing question data
 * @returns The extracted default value as string
 */
export function extractDefaultValue(field: JsonField): string {
  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as FieldValueObject;

    // Check for defaultValue field
    if (valueObj.defaultValue !== undefined) {
      return String(valueObj.defaultValue);
    }

    // Check for snake_case default_value field
    if (valueObj.default_value !== undefined) {
      return String(valueObj.default_value);
    }
  }

  return '';
}

/**
 * Extracts numeric default value from field data
 *
 * @param field - The JsonField containing question data
 * @returns The extracted default value as number or null
 */
export function extractNumericDefaultValue(field: JsonField): number | null {
  const defaultValueStr = extractDefaultValue(field);

  if (!defaultValueStr) {
    return null;
  }

  const parsed = parseFloat(defaultValueStr);
  return isNaN(parsed) ? null : parsed;
}

/**
 * Extracts options array from field data
 *
 * @param field - The JsonField containing question data
 * @returns Array of string options, filtered for valid strings
 */
export function extractOptions(field: JsonField): string[] {
  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as FieldValueObject;

    if (Array.isArray(valueObj.options)) {
      return valueObj.options.filter(
        option => typeof option === 'string' && option.trim().length > 0
      );
    }
  }

  return [];
}

/**
 * Extracts numeric validation constraints from field data
 *
 * @param field - The JsonField containing question data
 * @returns Object containing min/max values and step
 */
export function extractNumericConstraints(field: JsonField): {
  minValue?: number;
  maxValue?: number;
  step?: number;
} {
  const result: { minValue?: number; maxValue?: number; step?: number } = {
    minValue: NUMBER_CONSTANTS.DEFAULT_MIN_VALUE,
    maxValue: NUMBER_CONSTANTS.DEFAULT_MAX_VALUE,
    step: NUMBER_CONSTANTS.DEFAULT_STEP,
  };

  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as FieldValueObject;

    if (typeof valueObj.min_value === 'number') {
      result.minValue = valueObj.min_value;
    }
    if (typeof valueObj.max_value === 'number') {
      result.maxValue = valueObj.max_value;
    }
    if (typeof valueObj.step === 'number') {
      result.step = valueObj.step;
    }
  }

  return result;
}

/**
 * Extracts complete question data for text-based questions
 *
 * @param field - The JsonField containing question data
 * @param questionType - The type of question for appropriate defaults
 * @returns Complete extracted question data
 */
export function extractTextQuestionData(
  field: JsonField,
  questionType: QuestionType = QuestionType.TEXT
): ExtractedQuestionData {
  const questionText = extractQuestionText(field, TEXT_CONSTANTS.DEFAULT_QUESTION_TEXT);
  const placeholder = extractPlaceholder(field, questionType, TEXT_CONSTANTS.DEFAULT_PLACEHOLDER);
  const defaultValue = extractDefaultValue(field);

  return {
    questionText,
    placeholder,
    defaultValue,
    options: [],
  };
}

/**
 * Extracts complete question data for number questions
 *
 * @param field - The JsonField containing question data
 * @returns Complete extracted question data with numeric constraints
 */
export function extractNumberQuestionData(field: JsonField): ExtractedQuestionData {
  const questionText = extractQuestionText(field, NUMBER_CONSTANTS.DEFAULT_QUESTION_TEXT);
  const placeholder = extractPlaceholder(
    field,
    QuestionType.NUMBER,
    NUMBER_CONSTANTS.DEFAULT_PLACEHOLDER
  );
  const defaultValue = extractDefaultValue(field);
  const constraints = extractNumericConstraints(field);

  return {
    questionText,
    placeholder,
    defaultValue,
    options: [],
    ...constraints,
  };
}

/**
 * Extracts complete question data for selection-based questions (dropdown, radio)
 *
 * @param field - The JsonField containing question data
 * @param questionType - The type of question for appropriate defaults
 * @returns Complete extracted question data with options
 */
export function extractSelectionQuestionData(
  field: JsonField,
  questionType: QuestionType
): ExtractedQuestionData {
  let defaultQuestionText: string;
  let defaultPlaceholder: string;

  // Set defaults based on question type
  switch (questionType) {
    case QuestionType.DROPDOWN:
    case QuestionType.SELECT:
      defaultQuestionText = DROPDOWN_CONSTANTS.DEFAULT_QUESTION_TEXT;
      defaultPlaceholder = DROPDOWN_CONSTANTS.DEFAULT_PLACEHOLDER;
      break;
    case QuestionType.RADIO:
      defaultQuestionText = RADIO_CONSTANTS.DEFAULT_QUESTION_TEXT;
      defaultPlaceholder = '';
      break;
    case QuestionType.AUTOCOMPLETE:
      defaultQuestionText = AUTOCOMPLETE_CONSTANTS.DEFAULT_QUESTION_TEXT;
      defaultPlaceholder = AUTOCOMPLETE_CONSTANTS.DEFAULT_PLACEHOLDER;
      break;
    default:
      defaultQuestionText = QUESTION_TEXT_CONSTANTS.DEFAULT_QUESTION_TEXT;
      defaultPlaceholder = QUESTION_TEXT_CONSTANTS.DEFAULT_PLACEHOLDER;
  }

  const questionText = extractQuestionText(field, defaultQuestionText);
  const placeholder = extractPlaceholder(field, questionType, defaultPlaceholder);
  const defaultValue = extractDefaultValue(field);
  const options = extractOptions(field);

  return {
    questionText,
    placeholder,
    defaultValue,
    options,
  };
}

/**
 * Validates extracted question data for completeness
 *
 * @param data - The extracted question data to validate
 * @param requiredFields - Array of field names that are required
 * @returns True if all required fields are present and valid
 */
export function validateQuestionData(
  data: ExtractedQuestionData,
  requiredFields: (keyof ExtractedQuestionData)[] = ['questionText']
): boolean {
  for (const field of requiredFields) {
    const value = data[field];

    if (value === undefined || value === null) {
      return false;
    }

    if (typeof value === 'string' && value.trim().length === 0) {
      return false;
    }

    if (Array.isArray(value) && value.length === 0 && field === 'options') {
      // Options can be empty for some question types
      continue;
    }
  }

  return true;
}

/**
 * Creates a validation info message based on question data
 *
 * @param data - The extracted question data
 * @param questionType - The type of question
 * @returns Appropriate validation info message
 */
export function createValidationInfo(
  data: ExtractedQuestionData,
  questionType: QuestionType
): string {
  switch (questionType) {
    case QuestionType.DROPDOWN:
    case QuestionType.SELECT:
    case QuestionType.RADIO:
    case QuestionType.AUTOCOMPLETE:
      if (data.options.length === 0) {
        return questionType === QuestionType.RADIO
          ? RADIO_CONSTANTS.NO_OPTIONS_MESSAGE
          : DROPDOWN_CONSTANTS.NO_OPTIONS_MESSAGE;
      }
      return `${data.options.length} option${data.options.length === 1 ? '' : 's'} available`;

    case QuestionType.NUMBER:
      if (data.minValue !== undefined && data.maxValue !== undefined) {
        return `Range: ${data.minValue} - ${data.maxValue}`;
      }
      if (data.minValue !== undefined) {
        return `Minimum: ${data.minValue}`;
      }
      if (data.maxValue !== undefined) {
        return `Maximum: ${data.maxValue}`;
      }
      return 'Numeric input';

    default:
      return QUESTION_TEXT_CONSTANTS.DEFAULT_VALIDATION_INFO;
  }
}
