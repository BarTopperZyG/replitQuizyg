/**
 * Question Validation Utilities
 *
 * Centralized utility functions for validating question inputs and
 * generating appropriate error messages. These utilities provide
 * consistent validation logic across all question renderer components.
 *
 * @module QuestionValidationUtils
 */

import { VALIDATION_MESSAGES } from '../constants/question-renderer.constants';
import { QuestionType } from '../constants/question-types.constants';

/**
 * Interface for validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
}

/**
 * Interface for validation options
 */
export interface ValidationOptions {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  minValue?: number;
  maxValue?: number;
  pattern?: RegExp;
  customValidator?: (value: string) => boolean;
}

/**
 * Validates a required field
 *
 * @param value - The value to validate
 * @param fieldName - Name of the field for error messages
 * @returns Validation result
 */
export function validateRequired(value: string | null | undefined): ValidationResult {
  const isEmpty = !value || (typeof value === 'string' && value.trim().length === 0);

  return {
    isValid: !isEmpty,
    errorMessage: isEmpty ? VALIDATION_MESSAGES.REQUIRED_FIELD : undefined,
  };
}

/**
 * Validates string length constraints
 *
 * @param value - The string value to validate
 * @param minLength - Minimum required length
 * @param maxLength - Maximum allowed length
 * @returns Validation result
 */
export function validateStringLength(
  value: string,
  minLength?: number,
  maxLength?: number
): ValidationResult {
  if (!value) {
    return { isValid: true }; // Empty values are handled by required validation
  }

  if (minLength !== undefined && value.length < minLength) {
    return {
      isValid: false,
      errorMessage: VALIDATION_MESSAGES.MIN_LENGTH.replace('{min}', minLength.toString()),
    };
  }

  if (maxLength !== undefined && value.length > maxLength) {
    return {
      isValid: false,
      errorMessage: VALIDATION_MESSAGES.MAX_LENGTH.replace('{max}', maxLength.toString()),
    };
  }

  return { isValid: true };
}

/**
 * Validates numeric value constraints
 *
 * @param value - The numeric value to validate
 * @param minValue - Minimum allowed value
 * @param maxValue - Maximum allowed value
 * @returns Validation result
 */
export function validateNumericRange(
  value: number | null,
  minValue?: number,
  maxValue?: number
): ValidationResult {
  if (value === null || value === undefined) {
    return { isValid: true }; // Empty values are handled by required validation
  }

  if (isNaN(value)) {
    return {
      isValid: false,
      errorMessage: VALIDATION_MESSAGES.INVALID_NUMBER,
    };
  }

  if (minValue !== undefined && value < minValue) {
    return {
      isValid: false,
      errorMessage:
        maxValue !== undefined
          ? VALIDATION_MESSAGES.RANGE_VALUE.replace('{min}', minValue.toString()).replace(
              '{max}',
              maxValue.toString()
            )
          : VALIDATION_MESSAGES.MIN_VALUE.replace('{min}', minValue.toString()),
    };
  }

  if (maxValue !== undefined && value > maxValue) {
    return {
      isValid: false,
      errorMessage:
        minValue !== undefined
          ? VALIDATION_MESSAGES.RANGE_VALUE.replace('{min}', minValue.toString()).replace(
              '{max}',
              maxValue.toString()
            )
          : VALIDATION_MESSAGES.MAX_VALUE.replace('{max}', maxValue.toString()),
    };
  }

  return { isValid: true };
}

/**
 * Validates email format
 *
 * @param value - The email string to validate
 * @returns Validation result
 */
export function validateEmail(value: string): ValidationResult {
  if (!value) {
    return { isValid: true }; // Empty values are handled by required validation
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(value);

  return {
    isValid,
    errorMessage: isValid ? undefined : VALIDATION_MESSAGES.INVALID_EMAIL,
  };
}

/**
 * Validates phone number format
 *
 * @param value - The phone number string to validate
 * @returns Validation result
 */
export function validatePhone(value: string): ValidationResult {
  if (!value) {
    return { isValid: true }; // Empty values are handled by required validation
  }

  // Basic phone validation - allows digits, spaces, dashes, parentheses, and plus sign
  const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
  const isValid = phoneRegex.test(value.replace(/\s/g, ''));

  return {
    isValid,
    errorMessage: isValid ? undefined : VALIDATION_MESSAGES.INVALID_PHONE,
  };
}

/**
 * Validates URL format
 *
 * @param value - The URL string to validate
 * @returns Validation result
 */
export function validateUrl(value: string): ValidationResult {
  if (!value) {
    return { isValid: true }; // Empty values are handled by required validation
  }

  try {
    new URL(value);
    return { isValid: true };
  } catch {
    return {
      isValid: false,
      errorMessage: VALIDATION_MESSAGES.INVALID_URL,
    };
  }
}

/**
 * Validates input based on question type
 *
 * @param value - The value to validate
 * @param questionType - The type of question
 * @param options - Additional validation options
 * @returns Validation result
 */
export function validateByQuestionType(
  value: string | number | null,
  questionType: QuestionType,
  options: ValidationOptions = {}
): ValidationResult {
  // Check required field first
  if (options.required) {
    const requiredResult = validateRequired(value?.toString());
    if (!requiredResult.isValid) {
      return requiredResult;
    }
  }

  // If value is empty and not required, it's valid
  if (!value && !options.required) {
    return { isValid: true };
  }

  const stringValue = value?.toString() || '';

  // Validate based on question type
  switch (questionType) {
    case QuestionType.EMAIL:
      return validateEmail(stringValue);

    case QuestionType.PHONE:
    case QuestionType.TEL:
      return validatePhone(stringValue);

    case QuestionType.URL:
      return validateUrl(stringValue);

    case QuestionType.NUMBER: {
      const numericValue = typeof value === 'number' ? value : parseFloat(stringValue);
      return validateNumericRange(numericValue, options.minValue, options.maxValue);
    }

    case QuestionType.TEXT:
    case QuestionType.TEXTAREA:
    case QuestionType.PASSWORD:
    default:
      return validateStringLength(stringValue, options.minLength, options.maxLength);
  }
}

/**
 * Validates selection-based inputs (radio, dropdown, etc.)
 *
 * @param value - The selected value
 * @param availableOptions - Array of available options
 * @param isRequired - Whether selection is required
 * @returns Validation result
 */
export function validateSelection(
  value: string,
  availableOptions: string[],
  isRequired = false
): ValidationResult {
  // Check if selection is required
  if (isRequired) {
    const requiredResult = validateRequired(value);
    if (!requiredResult.isValid) {
      return requiredResult;
    }
  }

  // If value is empty and not required, it's valid
  if (!value && !isRequired) {
    return { isValid: true };
  }

  // Check if selected value is in available options
  const isValidOption = availableOptions.includes(value);

  return {
    isValid: isValidOption,
    errorMessage: isValidOption ? undefined : 'Please select a valid option',
  };
}

/**
 * Validates multiple input values (for multi-input questions)
 *
 * @param values - Object containing field values
 * @param fieldDefinitions - Array of field definitions with validation rules
 * @returns Validation result
 */
export function validateMultipleInputs(
  values: Record<string, string>,
  fieldDefinitions: Array<{
    data_token: string;
    required: boolean;
    type: string;
    validation?: {
      min_length?: number;
      max_length?: number;
      min_value?: number;
      max_value?: number;
    };
  }>
): ValidationResult {
  for (const fieldDef of fieldDefinitions) {
    const value = values[fieldDef.data_token];

    // Validate individual field
    const questionType = fieldDef.type.toUpperCase() as QuestionType;
    const validationOptions: ValidationOptions = {
      required: fieldDef.required,
      minLength: fieldDef.validation?.min_length,
      maxLength: fieldDef.validation?.max_length,
      minValue: fieldDef.validation?.min_value,
      maxValue: fieldDef.validation?.max_value,
    };

    const result = validateByQuestionType(value, questionType, validationOptions);

    if (!result.isValid) {
      return {
        isValid: false,
        errorMessage: `${fieldDef.data_token}: ${result.errorMessage}`,
      };
    }
  }

  return { isValid: true };
}

/**
 * Validates autocomplete input
 *
 * @param value - The input value
 * @param availableOptions - Array of available autocomplete options
 * @param isRequired - Whether input is required
 * @param allowCustomValues - Whether custom values (not in options) are allowed
 * @returns Validation result
 */
export function validateAutocomplete(
  value: string,
  availableOptions: string[],
  isRequired = false,
  allowCustomValues = true
): ValidationResult {
  // Check if input is required
  if (isRequired) {
    const requiredResult = validateRequired(value);
    if (!requiredResult.isValid) {
      return requiredResult;
    }
  }

  // If value is empty and not required, it's valid
  if (!value && !isRequired) {
    return { isValid: true };
  }

  // If custom values are not allowed, validate against options
  if (!allowCustomValues && availableOptions.length > 0) {
    return validateSelection(value, availableOptions, isRequired);
  }

  return { isValid: true };
}

/**
 * Combines multiple validation results
 *
 * @param results - Array of validation results
 * @returns Combined validation result
 */
export function combineValidationResults(results: ValidationResult[]): ValidationResult {
  const errors = results
    .filter(result => !result.isValid)
    .map(result => result.errorMessage)
    .filter(Boolean);

  return {
    isValid: errors.length === 0,
    errorMessage: errors.length > 0 ? errors.join(', ') : undefined,
  };
}

/**
 * Creates a validation function for a specific question type and options
 *
 * @param questionType - The type of question
 * @param options - Validation options
 * @returns Validation function
 */
export function createValidator(
  questionType: QuestionType,
  options: ValidationOptions = {}
): (value: string | number | null) => ValidationResult {
  return (value: string | number | null) => {
    return validateByQuestionType(value, questionType, options);
  };
}

/**
 * Checks if a value passes basic validation without detailed error messages
 *
 * @param value - The value to validate
 * @param questionType - The type of question
 * @param isRequired - Whether the field is required
 * @returns True if valid, false otherwise
 */
export function isValidValue(
  value: string | number | null,
  questionType: QuestionType,
  isRequired = false
): boolean {
  const result = validateByQuestionType(value, questionType, { required: isRequired });
  return result.isValid;
}
