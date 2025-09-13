// File size constants
const FILE_SIZE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB'] as const;
const BYTES_PER_UNIT = 1024;
const ZERO_BYTES = 0;
const ZERO_BYTES_DISPLAY = '0 B';
const SIZE_DECIMAL_PLACES = 1;
const FIRST_UNIT_INDEX = 0;

// File processing constants
const DOT_CHARACTER = '.';
const EMPTY_EXTENSION = '';
const JSON_EXTENSION = 'json';
const ELLIPSIS = '...';
const ELLIPSIS_LENGTH = 3;

// Default file size limit (10MB)
const DEFAULT_MAX_FILE_SIZE = 10 * 1024 * 1024;

// Date formatting options
const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
};

// File type descriptions
const FILE_TYPE_DESCRIPTIONS: Record<string, string> = {
  json: 'JSON Document',
  txt: 'Text File',
  csv: 'CSV File',
  xml: 'XML Document',
  yml: 'YAML File',
  yaml: 'YAML File',
  md: 'Markdown File',
  html: 'HTML Document',
  htm: 'HTML Document',
};
const UNKNOWN_FILE_TYPE = 'Unknown File Type';

/**
 * Converts file size from bytes to human-readable format with appropriate units
 *
 * Formats byte values into readable units (B, KB, MB, GB, TB) with
 * automatic unit selection based on size. Uses 1024-based conversion
 * and rounds larger values to 1 decimal place for readability.
 *
 * @param {number} bytes - The file size in bytes
 * @returns {string} Formatted size string with appropriate unit
 *
 * @example
 * ```tsx
 * console.debug(formatFileSize(0));       // "0 B"
 * console.debug(formatFileSize(512));     // "512 B"
 * console.debug(formatFileSize(1024));    // "1.0 KB"
 * console.debug(formatFileSize(1536));    // "1.5 KB"
 * console.debug(formatFileSize(1048576)); // "1.0 MB"
 * ```
 */
export function formatFileSize(bytes: number): string {
  if (bytes === ZERO_BYTES) return ZERO_BYTES_DISPLAY;

  const unitIndex = Math.floor(Math.log(bytes) / Math.log(BYTES_PER_UNIT));
  const size = bytes / Math.pow(BYTES_PER_UNIT, unitIndex);
  const unit = FILE_SIZE_UNITS[unitIndex] || FILE_SIZE_UNITS[FIRST_UNIT_INDEX];

  return unitIndex > FIRST_UNIT_INDEX
    ? `${size.toFixed(SIZE_DECIMAL_PLACES)} ${unit}`
    : `${size} ${unit}`;
}

/**
 * Formats a timestamp to a human-readable date string
 *
 * Converts a JavaScript timestamp (milliseconds since epoch) to a
 * localized date string using a consistent format. Uses the user's
 * locale for proper internationalization.
 *
 * @param {number} lastModified - Timestamp in milliseconds
 * @returns {string} Formatted date string (e.g., "Jan 15, 2024")
 *
 * @example
 * ```tsx
 * const timestamp = 1642204800000; // Jan 15, 2022
 * console.debug(formatFileDate(timestamp)); // "Jan 15, 2022"
 * ```
 */
export function formatFileDate(lastModified: number): string {
  return new Date(lastModified).toLocaleDateString(undefined, DATE_FORMAT_OPTIONS);
}

/**
 * Formats a timestamp to a human-readable date and time string
 *
 * Converts a JavaScript timestamp to a localized date and time string
 * including hours, minutes, and AM/PM indicator. Uses the user's
 * locale for proper internationalization.
 *
 * @param {number} lastModified - Timestamp in milliseconds
 * @returns {string} Formatted date and time string (e.g., "1/15/2024, 3:30:00 PM")
 *
 * @example
 * ```tsx
 * const timestamp = Date.now();
 * console.debug(formatFileDateWithTime(timestamp)); // "1/15/2024, 3:30:00 PM"
 * ```
 */
export function formatFileDateWithTime(lastModified: number): string {
  return new Date(lastModified).toLocaleString();
}

/**
 * Extracts the file extension from a filename
 *
 * Returns the file extension in lowercase, excluding the dot.
 * Returns an empty string if no extension is found or if the
 * filename starts with a dot (hidden files).
 *
 * @param {string} filename - The filename to process
 * @returns {string} The file extension in lowercase or empty string
 *
 * @example
 * ```tsx
 * console.debug(getFileExtension('document.pdf'));    // "pdf"
 * console.debug(getFileExtension('image.JPG'));       // "jpg"
 * console.debug(getFileExtension('archive.tar.gz'));  // "gz"
 * console.debug(getFileExtension('README'));          // ""
 * console.debug(getFileExtension('.hidden'));         // ""
 * ```
 */
export function getFileExtension(filename: string): string {
  const lastDotIndex = filename.lastIndexOf(DOT_CHARACTER);
  return lastDotIndex > FIRST_UNIT_INDEX
    ? filename.substring(lastDotIndex + 1).toLowerCase()
    : EMPTY_EXTENSION;
}

/**
 * Removes the file extension from a filename
 *
 * Returns the filename without its extension. If no extension
 * exists, returns the original filename unchanged. Useful for
 * display purposes or when creating new files.
 *
 * @param {string} filename - The filename to process
 * @returns {string} The filename without extension
 *
 * @example
 * ```tsx
 * console.debug(getFileNameWithoutExtension('document.pdf'));    // "document"
 * console.debug(getFileNameWithoutExtension('archive.tar.gz'));  // "archive.tar"
 * console.debug(getFileNameWithoutExtension('README'));          // "README"
 * console.debug(getFileNameWithoutExtension('file.'));           // "file"
 * ```
 */
export function getFileNameWithoutExtension(filename: string): string {
  const lastDotIndex = filename.lastIndexOf(DOT_CHARACTER);
  return lastDotIndex > FIRST_UNIT_INDEX ? filename.substring(0, lastDotIndex) : filename;
}

/**
 * Determines if a file is a JSON file based on its extension
 *
 * Checks if the file extension matches 'json' (case-insensitive).
 * This is a simple check based on filename only and does not
 * validate the actual file content.
 *
 * @param {string} filename - The filename to check
 * @returns {boolean} True if the file has a .json extension
 *
 * @example
 * ```tsx
 * console.debug(isJsonFile('data.json'));       // true
 * console.debug(isJsonFile('config.JSON'));     // true
 * console.debug(isJsonFile('document.txt'));    // false
 * console.debug(isJsonFile('noextension'));     // false
 * ```
 */
export function isJsonFile(filename: string): boolean {
  return getFileExtension(filename) === JSON_EXTENSION;
}

/**
 * Comprehensive file metadata for display purposes
 * @interface FileMetadata
 */
export interface FileMetadata {
  /** Original filename */
  name: string;
  /** File size in bytes */
  size: number;
  /** Last modified timestamp in milliseconds */
  lastModified: number;
  /** File extension without the dot */
  extension: string;
  /** Human-readable file size (e.g., "1.5 MB") */
  formattedSize: string;
  /** Formatted date string */
  formattedDate: string;
  /** Formatted date and time string */
  formattedDateTime: string;
}

/**
 * Creates a comprehensive file metadata object for display
 *
 * Processes basic file information and generates formatted strings
 * for size, date, and time display. This creates a complete metadata
 * object that can be used directly in UI components.
 *
 * @param {Object} file - Basic file information
 * @param {string} file.name - The filename
 * @param {number} file.size - File size in bytes
 * @param {number} file.lastModified - Last modified timestamp
 * @returns {FileMetadata} Complete file metadata with formatted fields
 *
 * @example
 * ```tsx
 * const fileInfo = {
 *   name: 'data.json',
 *   size: 2048,
 *   lastModified: Date.now()
 * };
 *
 * const metadata = createFileMetadata(fileInfo);
 * console.debug(metadata.formattedSize);  // "2.0 KB"
 * console.debug(metadata.extension);     // "json"
 * ```
 */
export function createFileMetadata(file: {
  name: string;
  size: number;
  lastModified: number;
}): FileMetadata {
  return {
    name: file.name,
    size: file.size,
    lastModified: file.lastModified,
    extension: getFileExtension(file.name),
    formattedSize: formatFileSize(file.size),
    formattedDate: formatFileDate(file.lastModified),
    formattedDateTime: formatFileDateWithTime(file.lastModified),
  };
}

/**
 * Truncates a filename to fit within a specified length with ellipsis
 *
 * Intelligently shortens long filenames while preserving the file
 * extension and using ellipsis to indicate truncation. Prioritizes
 * showing the extension over the beginning of the filename.
 *
 * @param {string} filename - The filename to truncate
 * @param {number} maxLength - Maximum allowed length including ellipsis
 * @returns {string} Truncated filename with ellipsis if needed
 *
 * @example
 * ```tsx
 * console.debug(truncateFilename('very-long-document-name.pdf', 20));
 * // "very-long-do...pdf"
 *
 * console.debug(truncateFilename('short.txt', 20));
 * // "short.txt"
 *
 * console.debug(truncateFilename('extremely-long-name.json', 10));
 * // "...json"
 * ```
 */
export function truncateFilename(filename: string, maxLength: number): string {
  if (filename.length <= maxLength) return filename;

  const extension = getFileExtension(filename);
  const nameWithoutExt = getFileNameWithoutExtension(filename);
  const extensionWithDot = extension ? `${DOT_CHARACTER}${extension}` : EMPTY_EXTENSION;

  const availableLength = maxLength - extensionWithDot.length - ELLIPSIS_LENGTH;

  if (availableLength <= FIRST_UNIT_INDEX) {
    return `${ELLIPSIS}${extensionWithDot}`;
  }

  return `${nameWithoutExt.substring(0, availableLength)}${ELLIPSIS}${extensionWithDot}`;
}

/**
 * Validates if a file size is within acceptable limits
 *
 * Checks if the provided file size exceeds the maximum allowed size.
 * Returns validation result with a descriptive error message if the
 * file is too large. Uses a default limit of 10MB if not specified.
 *
 * @param {number} size - File size in bytes to validate
 * @param {number} maxSize - Maximum allowed size in bytes (default: 10MB)
 * @returns {Object} Validation result with isValid flag and optional error message
 * @returns {boolean} returns.isValid - Whether the file size is acceptable
 * @returns {string} returns.error - Error message if validation fails
 *
 * @example
 * ```tsx
 * const result = validateFileSize(2048, 5000);
 * if (result.isValid) {
 *   console.debug('File size is acceptable');
 * } else {
 *   console.error(result.error);
 * }
 *
 * // Using default 10MB limit
 * const defaultValidation = validateFileSize(15000000);
 * console.debug(defaultValidation.isValid); // false
 * ```
 */
export function validateFileSize(
  size: number,
  maxSize: number = DEFAULT_MAX_FILE_SIZE
): { isValid: boolean; error?: string } {
  if (size > maxSize) {
    return {
      isValid: false,
      error: `File size (${formatFileSize(size)}) exceeds maximum allowed size (${formatFileSize(maxSize)})`,
    };
  }

  return { isValid: true };
}

/**
 * Returns a human-readable description of the file type based on extension
 *
 * Maps common file extensions to descriptive names for display purposes.
 * Returns "Unknown File Type" for unrecognized extensions. The mapping
 * includes common document, data, and markup file types.
 *
 * @param {string} filename - The filename to analyze
 * @returns {string} Human-readable file type description
 *
 * @example
 * ```tsx
 * console.debug(getFileTypeDescription('data.json'));      // "JSON Document"
 * console.debug(getFileTypeDescription('document.pdf'));   // "Unknown File Type"
 * console.debug(getFileTypeDescription('README.md'));      // "Markdown File"
 * console.debug(getFileTypeDescription('style.CSS'));      // "Unknown File Type"
 * ```
 */
export function getFileTypeDescription(filename: string): string {
  const extension = getFileExtension(filename);
  return FILE_TYPE_DESCRIPTIONS[extension] || UNKNOWN_FILE_TYPE;
}
