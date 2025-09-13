/**
 * Question Utilities Index
 *
 * Centralized export point for all question-related utility functions.
 * This provides a clean interface for importing utilities across components.
 *
 * @module QuestionUtilities
 */

// Data extraction utilities
export {
  createValidationInfo,
  extractDefaultValue,
  extractNumberQuestionData,
  extractNumericConstraints,
  extractNumericDefaultValue,
  extractOptions,
  extractPlaceholder,
  extractQuestionText,
  extractSelectionQuestionData,
  extractTextQuestionData,
  validateQuestionData,
} from './question-data-extraction.utils';

// Styling utilities
export {
  calculateResponsiveFontSize,
  generateBlockStyles,
  generateInlineInputStyles,
  generateInlineSelectStyles,
  generateInputFieldStyles,
  generateMultiInputQuestionContainerStyles,
  generateMultiInputQuestionTextStyles,
  generatePlaceholderCSS,
  generatePlaceholderStyles,
  generatePreWrapTextStyles,
  generateQuestionTextStyles,
  generateRadioOptionStyles,
  generateRequiredSymbolStyles,
  generateStandardContainerStyles,
  generateSuggestionItemStyles,
  generateSuggestionsStyles,
} from './question-styling.utils';

// Validation utilities
export {
  combineValidationResults,
  createValidator,
  isValidValue,
  validateAutocomplete,
  validateByQuestionType,
  validateEmail,
  validateMultipleInputs,
  validateNumericRange,
  validatePhone,
  validateRequired,
  validateSelection,
  validateStringLength,
  validateUrl,
} from './question-validation.utils';

// Type exports
export type { ExtractedQuestionData } from './question-data-extraction.utils';
export type {
  BlockStyles,
  InputFieldStyles,
  QuestionTextStyles,
  ThemeStyles,
} from './question-styling.utils';
export type { ValidationOptions, ValidationResult } from './question-validation.utils';
