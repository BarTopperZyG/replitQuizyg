import { useCallback, useEffect, useState } from 'react';
import { FIELD_CONSTRAINTS, VALIDATION_TIMING } from '../constants/validation.constants';

/**
 * Validation rule types
 */
export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'email' | 'url' | 'number' | 'custom';
  value?: unknown;
  message: string;
  validator?: (value: unknown) => boolean;
}

/**
 * Validation result
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Field validation configuration
 */
export interface FieldValidationConfig {
  fieldPath: string;
  rules: ValidationRule[];
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  debounceMs?: number;
}

/**
 * Default validation rules
 */
export const DEFAULT_VALIDATION_RULES = {
  REQUIRED: {
    type: 'required' as const,
    message: 'This field is required',
  },
  EMAIL: {
    type: 'email' as const,
    message: 'Please enter a valid email address',
  },
  URL: {
    type: 'url' as const,
    message: 'Please enter a valid URL',
  },
  MIN_LENGTH: (length: number) => ({
    type: 'minLength' as const,
    value: length,
    message: `Must be at least ${length} characters long`,
  }),
  MAX_LENGTH: (length: number) => ({
    type: 'maxLength' as const,
    value: length,
    message: `Must be no more than ${length} characters long`,
  }),
  PATTERN: (pattern: RegExp, message: string) => ({
    type: 'pattern' as const,
    value: pattern,
    message,
  }),
  NUMBER: {
    type: 'number' as const,
    message: 'Please enter a valid number',
  },
};

/**
 * Validates a single value against a rule
 * @param value The value to validate
 * @param rule The validation rule
 * @returns Whether the value is valid
 */
export function validateValue(value: unknown, rule: ValidationRule): boolean {
  switch (rule.type) {
    case 'required':
      return value !== null && value !== undefined && value !== '';

    case 'minLength':
      if (typeof value !== 'string') return false;
      return value.length >= (rule.value as number);

    case 'maxLength':
      if (typeof value !== 'string') return false;
      return value.length <= (rule.value as number);

    case 'pattern':
      if (typeof value !== 'string') return false;
      return (rule.value as RegExp).test(value);

    case 'email': {
      if (typeof value !== 'string') return false;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(value);
    }

    case 'url':
      if (typeof value !== 'string') return false;
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }

    case 'number':
      return !isNaN(Number(value)) && isFinite(Number(value));

    case 'custom':
      return rule.validator ? rule.validator(value) : true;

    default:
      return true;
  }
}

/**
 * Validates a field value against multiple rules
 * @param value The value to validate
 * @param rules Array of validation rules
 * @returns Validation result
 */
export function validateField(value: unknown, rules: ValidationRule[]): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const rule of rules) {
    if (!validateValue(value, rule)) {
      errors.push(rule.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Hook for field validation with real-time feedback
 * @param initialValue Initial field value
 * @param rules Validation rules
 * @param options Validation options
 * @returns Validation utilities
 */
export function useFieldValidation(
  initialValue: unknown = '',
  rules: ValidationRule[] = [],
  options: {
    validateOnChange?: boolean;
    validateOnBlur?: boolean;
    debounceMs?: number;
  } = {}
) {
  const [value, setValue] = useState(initialValue);
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    isValid: true,
    errors: [],
    warnings: [],
  });
  const [hasBeenTouched, setHasBeenTouched] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const {
    validateOnChange = true,
    validateOnBlur = true,
    debounceMs = VALIDATION_TIMING.DEFAULT_DEBOUNCE_MS,
  } = options;

  /**
   * Validates the current value
   */
  const validate = useCallback(
    (valueToValidate: unknown = value) => {
      setIsValidating(true);
      const result = validateField(valueToValidate, rules);
      setValidationResult(result);
      setIsValidating(false);
      return result;
    },
    [value, rules]
  );

  /**
   * Handles value changes
   */
  const handleChange = useCallback(
    (newValue: unknown) => {
      setValue(newValue);
      setHasBeenTouched(true);

      if (validateOnChange) {
        // Debounce validation for performance
        const timeoutId = setTimeout(() => {
          validate(newValue);
        }, debounceMs);

        return () => clearTimeout(timeoutId);
      }
    },
    [validateOnChange, debounceMs, validate]
  );

  /**
   * Handles field blur
   */
  const handleBlur = useCallback(() => {
    setHasBeenTouched(true);
    if (validateOnBlur) {
      validate();
    }
  }, [validateOnBlur, validate]);

  /**
   * Resets validation state
   */
  const reset = useCallback(() => {
    setValue(initialValue);
    setValidationResult({ isValid: true, errors: [], warnings: [] });
    setHasBeenTouched(false);
    setIsValidating(false);
  }, [initialValue]);

  // Initial validation
  useEffect(() => {
    if (rules.length > 0) {
      validate(initialValue);
    }
  }, [rules, initialValue, validate]);

  return {
    value,
    setValue: handleChange,
    validationResult,
    hasBeenTouched,
    isValidating,
    validate,
    handleBlur,
    reset,
    isValid: validationResult.isValid,
    errors: validationResult.errors,
    warnings: validationResult.warnings,
  };
}

/**
 * Hook for validating multiple fields
 * @param configs Array of field validation configurations
 * @returns Multi-field validation utilities
 */
export function useMultiFieldValidation(configs: FieldValidationConfig[]) {
  const [fieldValues, setFieldValues] = useState<Record<string, unknown>>({});
  const [fieldResults, setFieldResults] = useState<Record<string, ValidationResult>>({});
  const [isValidating, setIsValidating] = useState(false);

  /**
   * Updates a field value and validates if configured
   */
  const updateField = useCallback(
    (fieldPath: string, value: unknown) => {
      setFieldValues(prev => ({ ...prev, [fieldPath]: value }));

      const config = configs.find(c => c.fieldPath === fieldPath);
      if (config && config.validateOnChange) {
        const result = validateField(value, config.rules);
        setFieldResults(prev => ({ ...prev, [fieldPath]: result }));
      }
    },
    [configs]
  );

  /**
   * Validates all fields
   */
  const validateAll = useCallback(() => {
    setIsValidating(true);
    const results: Record<string, ValidationResult> = {};

    for (const config of configs) {
      const value = fieldValues[config.fieldPath];
      results[config.fieldPath] = validateField(value, config.rules);
    }

    setFieldResults(results);
    setIsValidating(false);

    const allValid = Object.values(results).every(result => result.isValid);
    return { isValid: allValid, results };
  }, [configs, fieldValues]);

  /**
   * Gets validation result for a specific field
   */
  const getFieldResult = useCallback(
    (fieldPath: string): ValidationResult => {
      return fieldResults[fieldPath] || { isValid: true, errors: [], warnings: [] };
    },
    [fieldResults]
  );

  /**
   * Checks if all fields are valid
   */
  const isAllValid = Object.values(fieldResults).every(result => result.isValid);

  return {
    fieldValues,
    fieldResults,
    isValidating,
    updateField,
    validateAll,
    getFieldResult,
    isAllValid,
  };
}

/**
 * Creates common validation configurations for different field types
 */
export const VALIDATION_PRESETS = {
  EMAIL_FIELD: (required = true): ValidationRule[] => [
    ...(required ? [DEFAULT_VALIDATION_RULES.REQUIRED] : []),
    DEFAULT_VALIDATION_RULES.EMAIL,
  ],

  PASSWORD_FIELD: (minLength = FIELD_CONSTRAINTS.DEFAULT_PASSWORD_MIN_LENGTH): ValidationRule[] => [
    DEFAULT_VALIDATION_RULES.REQUIRED,
    DEFAULT_VALIDATION_RULES.MIN_LENGTH(minLength),
  ],

  URL_FIELD: (required = true): ValidationRule[] => [
    ...(required ? [DEFAULT_VALIDATION_RULES.REQUIRED] : []),
    DEFAULT_VALIDATION_RULES.URL,
  ],

  TEXT_FIELD: (
    required = true,
    minLength = FIELD_CONSTRAINTS.DEFAULT_TEXT_MIN_LENGTH,
    maxLength = FIELD_CONSTRAINTS.DEFAULT_TEXT_MAX_LENGTH
  ): ValidationRule[] => [
    ...(required ? [DEFAULT_VALIDATION_RULES.REQUIRED] : []),
    DEFAULT_VALIDATION_RULES.MIN_LENGTH(minLength),
    DEFAULT_VALIDATION_RULES.MAX_LENGTH(maxLength),
  ],

  NUMBER_FIELD: (required = true, min?: number, max?: number): ValidationRule[] => [
    ...(required ? [DEFAULT_VALIDATION_RULES.REQUIRED] : []),
    DEFAULT_VALIDATION_RULES.NUMBER,
    ...(min !== undefined
      ? [
          {
            type: 'custom' as const,
            message: `Must be at least ${min}`,
            validator: (value: unknown) => Number(value) >= min,
          },
        ]
      : []),
    ...(max !== undefined
      ? [
          {
            type: 'custom' as const,
            message: `Must be at most ${max}`,
            validator: (value: unknown) => Number(value) <= max,
          },
        ]
      : []),
  ],
};

/**
 * Utility to get validation class names for styling
 * @param validationResult Validation result
 * @param hasBeenTouched Whether the field has been touched
 * @returns CSS class names
 */
export function getValidationClassNames(
  validationResult: ValidationResult,
  hasBeenTouched: boolean
): string {
  if (!hasBeenTouched) return '';

  if (validationResult.isValid) {
    return 'validation-success';
  } else {
    return 'validation-error';
  }
}
