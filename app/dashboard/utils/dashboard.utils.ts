import { readFileAsText } from '../../utils/fileReader.utils';
import {
  BYTES_PER_KB,
  BYTES_PER_MB,
  CREATE_QUIZ_BUTTON_TEXT,
  CREATING_BUTTON_TEXT,
  FILE_READ_ERROR_FALLBACK,
  FILE_SIZE_UNIT_B,
  FILE_SIZE_UNIT_KB,
  FILE_SIZE_UNIT_MB,
  FILE_TOO_LARGE_MESSAGE,
  INVALID_JSON_MESSAGE,
  JSON_FILE_EXTENSION,
  JSON_FILE_TYPE_SUBSTRING,
  JSON_PARSE_ERROR_MESSAGE,
  MAX_FILE_SIZE_BYTES,
  MULTI_SCREEN_DESCRIPTION,
  NO_FILE_SELECTED_MESSAGE,
  SINGLE_SCREEN_DESCRIPTION,
  SIZE_DECIMAL_PLACES,
  STRING_JOIN_SEPARATOR,
  UPLOAD_ERROR_MESSAGE,
  UPLOAD_FAILED_MESSAGE,
} from '../constants/dashboard.constants';
import type {
  FileProcessingResult,
  FileValidationResult,
  ParsedJsonData,
  UploadedFile,
} from '../types/dashboard.types';
import { FileUploadError } from '../types/dashboard.types';

/**
 * Validates if a file meets JSON upload requirements
 *
 * Performs comprehensive validation including:
 * - File size limits (maximum allowed size)
 * - File type validation (MIME type and extension)
 * - File format requirements for JSON processing
 *
 * @param {File} file - The file to validate
 * @returns {FileValidationResult} Validation result with success status and error details
 *
 * @example
 * ```tsx
 * const result = validateJsonFile(selectedFile);
 * if (!result.isValid && result.error) {
 *   console.error('Validation failed:', result.error);
 * }
 * ```
 */
export const validateJsonFile = (file: File): FileValidationResult => {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      isValid: false,
      error: FileUploadError.FILE_TOO_LARGE,
    };
  }

  if (
    !file.type.includes(JSON_FILE_TYPE_SUBSTRING) &&
    !file.name.toLowerCase().endsWith(JSON_FILE_EXTENSION)
  ) {
    return {
      isValid: false,
      error: FileUploadError.INVALID_JSON,
    };
  }

  return { isValid: true };
};

/**
 * Reads file content as text with error handling
 *
 * Wrapper around the generic file reader utility that provides:
 * - Promise-based file reading
 * - Error handling with meaningful messages
 * - Type-safe content extraction
 *
 * @param {File} file - The file to read
 * @returns {Promise<string>} Promise resolving to file content as string
 * @throws {Error} Throws error if file reading fails
 *
 * @example
 * ```tsx
 * try {
 *   const content = await readFileContent(uploadedFile);
 *   console.debug('File content:', content);
 * } catch (error) {
 *   console.error('Failed to read file:', error.message);
 * }
 * ```
 */
export const readFileContent = async (file: File): Promise<string> => {
  const result = await readFileAsText(file);

  if (result.success && result.content !== undefined) {
    return result.content;
  }

  throw new Error(result.error || FILE_READ_ERROR_FALLBACK);
};

/**
 * Parses JSON content with safe error handling
 *
 * Attempts to parse JSON content and provides comprehensive validation:
 * - Safe JSON.parse with error catching
 * - Detailed error reporting for invalid JSON
 * - Type-safe return structure with parsed data
 *
 * @param {string} content - The JSON string to parse
 * @returns {ParsedJsonData} Object containing parsed data and validation status
 *
 * @example
 * ```tsx
 * const result = parseJsonContent(fileContent);
 * if (result.isValid) {
 *   console.debug('Parsed data:', result.data);
 * } else {
 *   console.error('Parse error:', result.error);
 * }
 * ```
 */
export const parseJsonContent = (content: string): ParsedJsonData => {
  try {
    const data = JSON.parse(content);
    return {
      isValid: true,
      data,
    };
  } catch {
    return {
      isValid: false,
      error: JSON_PARSE_ERROR_MESSAGE,
    };
  }
};

/**
 * Converts native File object to UploadedFile interface
 *
 * Transforms browser File API object to internal UploadedFile structure:
 * - Extracts file metadata (name, size, type, modification date)
 * - Includes processed content as parsed JSON object
 * - Provides consistent interface for uploaded file handling
 *
 * @param {File} file - The native File object from browser
 * @param {unknown} content - The parsed JSON content as object
 * @returns {UploadedFile} Structured uploaded file object
 *
 * @example
 * ```tsx
 * const uploadedFile = createUploadedFile(browserFile, parsedJsonData);
 * console.debug(`Uploaded: ${uploadedFile.name} (${uploadedFile.size} bytes)`);
 * ```
 */
export const createUploadedFile = (file: File, content: unknown): UploadedFile => ({
  name: file.name,
  size: file.size,
  type: file.type,
  content,
  lastModified: file.lastModified,
});

/**
 * Formats file size into human-readable string
 *
 * Converts byte values to appropriate units with proper formatting:
 * - Bytes (B) for values under 1KB
 * - Kilobytes (KB) for values under 1MB
 * - Megabytes (MB) for larger values
 * - Configurable decimal precision
 *
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size string with appropriate unit
 *
 * @example
 * ```tsx
 * console.debug(formatFileSize(1024));      // "1.0 KB"
 * console.debug(formatFileSize(1048576));   // "1.0 MB"
 * console.debug(formatFileSize(500));       // "500 B"
 * ```
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes < BYTES_PER_KB) {
    return `${bytes} ${FILE_SIZE_UNIT_B}`;
  }

  if (bytes < BYTES_PER_MB) {
    return `${(bytes / BYTES_PER_KB).toFixed(SIZE_DECIMAL_PLACES)} ${FILE_SIZE_UNIT_KB}`;
  }

  return `${(bytes / BYTES_PER_MB).toFixed(SIZE_DECIMAL_PLACES)} ${FILE_SIZE_UNIT_MB}`;
};

/**
 * Retrieves human-readable error message for upload errors
 *
 * Maps error types to localized error messages:
 * - Provides consistent error messaging across the application
 * - Maps enum values to user-friendly descriptions
 * - Centralizes error message management
 *
 * @param {FileUploadError} errorType - The error type enum value
 * @returns {string} Human-readable error message
 *
 * @example
 * ```tsx
 * const errorMsg = getErrorMessage(FileUploadError.FILE_TOO_LARGE);
 * console.debug(errorMsg); // "File is too large. Maximum size is 10MB."
 * ```
 */
export const getErrorMessage = (errorType: FileUploadError): string => {
  const messages = {
    [FileUploadError.FILE_TOO_LARGE]: FILE_TOO_LARGE_MESSAGE,
    [FileUploadError.INVALID_JSON]: INVALID_JSON_MESSAGE,
    [FileUploadError.UPLOAD_FAILED]: UPLOAD_ERROR_MESSAGE,
    [FileUploadError.NO_FILE_SELECTED]: NO_FILE_SELECTED_MESSAGE,
  };

  return messages[errorType];
};

/**
 * Processes a file through the complete upload pipeline
 *
 * Orchestrates the entire file processing workflow:
 * - File validation (size, type, format)
 * - Content reading with error handling
 * - JSON parsing and validation
 * - UploadedFile object creation
 * - Comprehensive error reporting at each step
 *
 * This function serves as the main entry point for file processing,
 * handling all error cases and providing detailed feedback.
 *
 * @param {File} file - The file to process through upload pipeline
 * @returns {Promise<FileProcessingResult>} Result object with success status and data/error
 *
 * @example
 * ```tsx
 * const result = await processFile(selectedFile);
 * if (result.success && result.uploadedFile) {
 *   console.debug('Upload successful:', result.uploadedFile.name);
 * } else {
 *   console.error('Upload failed:', result.error);
 * }
 * ```
 */
export const processFile = async (file: File): Promise<FileProcessingResult> => {
  try {
    const validationResult = validateJsonFile(file);
    if (!validationResult.isValid && validationResult.error) {
      return {
        success: false,
        error: getErrorMessage(validationResult.error),
      };
    }

    const content = await readFileContent(file);

    const parsedData = parseJsonContent(content);
    if (!parsedData.isValid) {
      return {
        success: false,
        error: parsedData.error || JSON_PARSE_ERROR_MESSAGE,
      };
    }

    const uploadedFile = createUploadedFile(file, parsedData.data);

    return {
      success: true,
      uploadedFile,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : UPLOAD_FAILED_MESSAGE,
    };
  }
};

/**
 * Formats date into readable format
 *
 * Converts ISO date strings or Date objects into a localized,
 * human-readable format using browser's locale settings:
 * - Year in full numeric format
 * - Month in abbreviated text format (Jan, Feb, etc.)
 * - Day in 2-digit numeric format
 * - Graceful error handling for invalid dates
 *
 * @param {string} dateString - ISO date string to format
 * @returns {string} Formatted date string or original string if parsing fails
 *
 * @example
 * ```tsx
 * console.debug(formatDate('2024-01-15T10:30:00Z')); // "Jan 15, 2024"
 * console.debug(formatDate('invalid-date'));         // "invalid-date"
 * ```
 */
export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  } catch {
    return dateString;
  }
};

/**
 * Gets the appropriate quiz type description text based on selection
 *
 * Returns localized description text for quiz type selection:
 * - Multi-screen: Description for complex quiz with navigation
 * - Single-screen: Description for simple all-in-one quiz
 * - Centralized text management for consistency
 *
 * @param {boolean} isMultiPage - Whether the quiz is multi-screen type
 * @returns {string} Appropriate description text for the quiz type
 *
 * @example
 * ```tsx
 * const description = getQuizTypeDescription(true);
 * // Returns: "Create a quiz with multiple screens in a screen group with navigation"
 * ```
 */
export const getQuizTypeDescription = (isMultiPage: boolean): string =>
  isMultiPage ? MULTI_SCREEN_DESCRIPTION : SINGLE_SCREEN_DESCRIPTION;

/**
 * Gets the appropriate button text based on submission state
 *
 * Returns dynamic button text for form submission:
 * - Loading state: Shows progress indicator text
 * - Idle state: Shows standard action text
 * - Consistent UX patterns across forms
 *
 * @param {boolean} isSubmitting - Whether the form is currently submitting
 * @returns {string} Appropriate button text for current state
 *
 * @example
 * ```tsx
 * const buttonText = getSubmitButtonText(true);
 * // Returns: "Creating..."
 * ```
 */
export const getSubmitButtonText = (isSubmitting: boolean): string =>
  isSubmitting ? CREATING_BUTTON_TEXT : CREATE_QUIZ_BUTTON_TEXT;

/**
 * Validates form fields for template creation
 *
 * Performs comprehensive validation for template creation form:
 * - Title validation (non-empty, trimmed)
 * - Brand validation (non-empty, trimmed)
 * - Submission state validation
 * - Centralized validation logic for consistency
 *
 * @param {string} title - The quiz title to validate
 * @param {string} brand - The brand name to validate
 * @param {boolean} isSubmitting - Whether form is currently submitting
 * @returns {boolean} True if form is valid and can be submitted
 *
 * @example
 * ```tsx
 * const canSubmit = validateTemplateForm('My Quiz', 'Brand Name', false);
 * // Returns: true
 * ```
 */
export const validateTemplateForm = (
  title: string,
  brand: string,
  isSubmitting: boolean
): boolean => Boolean(title.trim() && brand.trim() && !isSubmitting);

/**
 * Combines CSS class names with automatic filtering
 *
 * Utility function for dynamic class name construction:
 * - Filters out falsy values (null, undefined, false, empty strings)
 * - Joins valid class names with spaces
 * - Provides type safety for conditional classes
 * - Commonly used for responsive and state-based styling
 *
 * @param {...(string | boolean | undefined | null)} classes - Variable arguments of class names or conditions
 * @returns {string} Combined class name string with spaces between valid classes
 *
 * @example
 * ```tsx
 * const className = combineClassNames(
 *   'base-class',
 *   isActive && 'active',
 *   isDisabled && 'disabled',
 *   customClass
 * );
 * // Result: "base-class active" (if isActive=true, isDisabled=false, customClass=undefined)
 * ```
 */
export const combineClassNames = (...classes: (string | boolean | undefined | null)[]): string =>
  classes
    .filter((cls): cls is string => Boolean(cls) && typeof cls === 'string')
    .join(STRING_JOIN_SEPARATOR);
