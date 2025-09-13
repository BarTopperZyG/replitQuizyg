// File Reader constants
const FILE_READER_ERROR_MESSAGE = 'Failed to read file';
const FILE_READER_TIMEOUT_MS = 30000; // 30 seconds
const FILE_READER_ABORT_MESSAGE = 'File reading was aborted';
const FILE_READER_TIMEOUT_MESSAGE_TEMPLATE = 'File reading timed out after {timeout}ms';
const TIMEOUT_PLACEHOLDER = '{timeout}';
const MIN_TIMEOUT_DURATION = 0;

/**
 * Result object for file reading operations
 * @interface FileReaderResult
 */
export interface FileReaderResult {
  /** Whether the file reading operation succeeded */
  success: boolean;
  /** File content as string (only present on success) */
  content?: string;
  /** Error message if the operation failed */
  error?: string;
}

/**
 * Configuration options for file reading operations
 * @interface FileReaderOptions
 */
export interface FileReaderOptions {
  /** Maximum time to wait for file reading in milliseconds (default: 30000) */
  timeout?: number;
  /** Text encoding to use for reading (currently not implemented) */
  encoding?: string;
}

/**
 * Generates a formatted timeout error message with duration details
 *
 * Creates a user-friendly error message that includes the specific
 * timeout duration that was exceeded. Uses template replacement
 * to insert the timeout value into a standardized message format.
 *
 * @param {number} timeout - Timeout duration in milliseconds
 * @returns {string} Formatted error message with timeout duration
 *
 * @example
 * ```tsx
 * const message = createTimeoutMessage(5000);
 * console.debug(message); // "File reading timed out after 5000ms"
 * ```
 */
const createTimeoutMessage = (timeout: number): string => {
  return FILE_READER_TIMEOUT_MESSAGE_TEMPLATE.replace(TIMEOUT_PLACEHOLDER, timeout.toString());
};

/**
 * Reads a file's content as a text string with timeout protection
 *
 * Asynchronously reads the provided file using the FileReader API and
 * returns the content as a UTF-8 encoded string. Includes timeout
 * protection to prevent hanging on large files or slow systems.
 * Gracefully handles all error conditions including timeouts and aborts.
 *
 * @param {File} file - The File object to read
 * @param {FileReaderOptions} options - Configuration options for the read operation
 * @returns {Promise<FileReaderResult>} Promise resolving to read result with success status
 *
 * @example
 * ```tsx
 * // Basic usage
 * const result = await readFileAsText(selectedFile);
 * if (result.success) {
 *   console.debug('File content:', result.content);
 * } else {
 *   console.error('Read failed:', result.error);
 * }
 *
 * // With custom timeout
 * const result = await readFileAsText(selectedFile, { timeout: 10000 });
 * ```
 */
export const readFileAsText = (
  file: File,
  options: FileReaderOptions = {}
): Promise<FileReaderResult> => {
  const { timeout = FILE_READER_TIMEOUT_MS } = options;

  return new Promise(resolve => {
    const reader = new FileReader();
    let timeoutId: NodeJS.Timeout;

    if (timeout > MIN_TIMEOUT_DURATION) {
      timeoutId = setTimeout(() => {
        reader.abort();
        resolve({
          success: false,
          error: createTimeoutMessage(timeout),
        });
      }, timeout);
    }

    reader.onload = event => {
      if (timeoutId) clearTimeout(timeoutId);
      const content = event.target?.result as string;
      resolve({
        success: true,
        content,
      });
    };

    reader.onerror = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ERROR_MESSAGE,
      });
    };

    reader.onabort = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ABORT_MESSAGE,
      });
    };

    reader.readAsText(file);
  });
};

/**
 * Reads a file's content as a Base64-encoded data URL with timeout protection
 *
 * Asynchronously reads the provided file using the FileReader API and
 * returns the content as a data URL (data:mime/type;base64,content).
 * Useful for displaying images, creating download links, or embedding
 * file content directly in HTML. Includes timeout protection and error handling.
 *
 * @param {File} file - The File object to read
 * @param {FileReaderOptions} options - Configuration options for the read operation
 * @returns {Promise<FileReaderResult>} Promise resolving to read result with data URL content
 *
 * @example
 * ```tsx
 * // Reading an image file for display
 * const result = await readFileAsDataURL(imageFile);
 * if (result.success) {
 *   const img = document.createElement('img');
 *   img.src = result.content; // data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...
 *   document.body.appendChild(img);
 * }
 *
 * // With custom timeout
 * const result = await readFileAsDataURL(file, { timeout: 15000 });
 * ```
 */
export const readFileAsDataURL = (
  file: File,
  options: FileReaderOptions = {}
): Promise<FileReaderResult> => {
  const { timeout = FILE_READER_TIMEOUT_MS } = options;

  return new Promise(resolve => {
    const reader = new FileReader();
    let timeoutId: NodeJS.Timeout;

    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        reader.abort();
        resolve({
          success: false,
          error: createTimeoutMessage(timeout),
        });
      }, timeout);
    }

    reader.onload = event => {
      if (timeoutId) clearTimeout(timeoutId);
      const content = event.target?.result as string;
      resolve({
        success: true,
        content,
      });
    };

    reader.onerror = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ERROR_MESSAGE,
      });
    };

    reader.onabort = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ABORT_MESSAGE,
      });
    };

    reader.readAsDataURL(file);
  });
};

/**
 * Result object for array buffer reading operations
 * @interface ArrayBufferResult
 */
export interface ArrayBufferResult {
  /** Whether the array buffer reading operation succeeded */
  success: boolean;
  /** File content as ArrayBuffer (only present on success) */
  content?: ArrayBuffer;
  /** Error message if the operation failed */
  error?: string;
}

/**
 * Reads a file's content as an ArrayBuffer with timeout protection
 *
 * Asynchronously reads the provided file using the FileReader API and
 * returns the raw binary content as an ArrayBuffer. This is useful for
 * processing binary files, performing cryptographic operations, or
 * working with typed arrays. Includes timeout protection and error handling.
 *
 * @param {File} file - The File object to read
 * @param {FileReaderOptions} options - Configuration options for the read operation
 * @returns {Promise<ArrayBufferResult>} Promise resolving to read result with ArrayBuffer content
 *
 * @example
 * ```tsx
 * // Reading a binary file for processing
 * const result = await readFileAsArrayBuffer(binaryFile);
 * if (result.success) {
 *   const uint8Array = new Uint8Array(result.content);
 *   console.debug('File size:', uint8Array.length);
 *   console.debug('First byte:', uint8Array[0]);
 * }
 *
 * // Processing with crypto operations
 * const result = await readFileAsArrayBuffer(file);
 * if (result.success) {
 *   const hashBuffer = await crypto.subtle.digest('SHA-256', result.content);
 *   const hashArray = Array.from(new Uint8Array(hashBuffer));
 * }
 * ```
 */
export const readFileAsArrayBuffer = (
  file: File,
  options: FileReaderOptions = {}
): Promise<ArrayBufferResult> => {
  const { timeout = FILE_READER_TIMEOUT_MS } = options;

  return new Promise(resolve => {
    const reader = new FileReader();
    let timeoutId: NodeJS.Timeout;

    if (timeout > MIN_TIMEOUT_DURATION) {
      timeoutId = setTimeout(() => {
        reader.abort();
        resolve({
          success: false,
          error: createTimeoutMessage(timeout),
        });
      }, timeout);
    }

    reader.onload = event => {
      if (timeoutId) clearTimeout(timeoutId);
      const content = event.target?.result as ArrayBuffer;
      resolve({
        success: true,
        content,
      });
    };

    reader.onerror = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ERROR_MESSAGE,
      });
    };

    reader.onabort = () => {
      if (timeoutId) clearTimeout(timeoutId);
      resolve({
        success: false,
        error: FILE_READER_ABORT_MESSAGE,
      });
    };

    reader.readAsArrayBuffer(file);
  });
};
