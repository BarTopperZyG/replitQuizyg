import {
  JSON_FORMAT_INDENT_SIZE,
  JSON_NULL_DISPLAY,
  JSON_PATH_SEPARATOR,
  JSON_UNDEFINED_DISPLAY,
  TYPE_BOOLEAN,
  TYPE_NUMBER,
  TYPE_OBJECT,
  TYPE_STRING,
} from '../constants/json.constants';

/**
 * Safely parses JSON string with comprehensive error handling
 *
 * Attempts to parse a JSON string and returns both the parsed data
 * and any error information. This prevents JSON.parse() from throwing
 * exceptions and allows graceful error handling in consuming code.
 *
 * @param {string} jsonString - The JSON string to parse
 * @returns {Object} Object containing parsed data and error information
 * @returns {unknown} returns.data - Parsed JSON data or null if parsing failed
 * @returns {string | null} returns.error - Error message or null if parsing succeeded
 *
 * @example
 * ```tsx
 * const validJson = '{"name": "test", "value": 123}';
 * const { data, error } = parseJsonSafely(validJson);
 * if (!error) {
 *   console.debug('Parsed data:', data);
 * }
 *
 * const invalidJson = '{"invalid": json}';
 * const { data: badData, error: parseError } = parseJsonSafely(invalidJson);
 * if (parseError) {
 *   console.error('Parse failed:', parseError);
 * }
 * ```
 */
export function parseJsonSafely(jsonString: string): { data: unknown; error: string | null } {
  try {
    const parsed = JSON.parse(jsonString);
    return { data: parsed, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Invalid JSON format',
    };
  }
}

/**
 * Formats JSON content with proper indentation and error handling
 *
 * Takes a JSON string and formats it with consistent indentation for
 * better readability. If the input is invalid JSON, returns the original
 * string to prevent data loss. Uses the standard 2-space indentation.
 *
 * @param {string} content - The JSON string to format
 * @returns {string} Formatted JSON string or original string if invalid
 *
 * @example
 * ```tsx
 * const compressed = '{"name":"test","nested":{"value":123}}';
 * const formatted = formatJsonContent(compressed);
 * console.debug(formatted);
 * // Output:
 * // {
 * //   "name": "test",
 * //   "nested": {
 * //     "value": 123
 * //   }
 * // }
 * ```
 */
export function formatJsonContent(content: string): string {
  const { data, error } = parseJsonSafely(content);
  if (error) {
    return content;
  }
  return JSON.stringify(data, null, JSON_FORMAT_INDENT_SIZE);
}

/**
 * Type guard to check if a value is a valid JSON object
 *
 * Determines if the provided value is a plain JavaScript object
 * (not null, not an array, and of type 'object'). This is useful
 * for type-safe JSON traversal and validation.
 *
 * @param {unknown} value - The value to check
 * @returns {boolean} True if value is a plain object, false otherwise
 *
 * @example
 * ```tsx
 * console.debug(isJsonObject({}));           // true
 * console.debug(isJsonObject({a: 1}));       // true
 * console.debug(isJsonObject([]));           // false (array)
 * console.debug(isJsonObject(null));         // false (null)
 * console.debug(isJsonObject('string'));     // false (primitive)
 * ```
 */
export function isJsonObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === TYPE_OBJECT && !Array.isArray(value);
}

/**
 * Type guard to check if a value is a JSON array
 *
 * Determines if the provided value is an array using the built-in
 * Array.isArray() method. This provides type safety for array
 * operations in JSON processing.
 *
 * @param {unknown} value - The value to check
 * @returns {boolean} True if value is an array, false otherwise
 *
 * @example
 * ```tsx
 * console.debug(isJsonArray([]));            // true
 * console.debug(isJsonArray([1, 2, 3]));     // true
 * console.debug(isJsonArray({}));            // false (object)
 * console.debug(isJsonArray('string'));      // false (primitive)
 * ```
 */
export function isJsonArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

/**
 * Checks if a value is a primitive JSON value
 *
 * Determines if the value is one of the JSON primitive types:
 * null, string, number, or boolean. This is useful for determining
 * when to stop recursion in JSON traversal or when displaying values.
 *
 * @param {unknown} value - The value to check
 * @returns {boolean} True if value is a JSON primitive, false otherwise
 *
 * @example
 * ```tsx
 * console.debug(isJsonPrimitive(null));      // true
 * console.debug(isJsonPrimitive('text'));    // true
 * console.debug(isJsonPrimitive(42));        // true
 * console.debug(isJsonPrimitive(true));      // true
 * console.debug(isJsonPrimitive({}));        // false (object)
 * console.debug(isJsonPrimitive([]));        // false (array)
 * ```
 */
export function isJsonPrimitive(value: unknown): boolean {
  return (
    value === null ||
    typeof value === TYPE_STRING ||
    typeof value === TYPE_NUMBER ||
    typeof value === TYPE_BOOLEAN
  );
}

/**
 * Converts any JSON value to a human-readable string representation
 *
 * Provides consistent string representation of JSON values for display
 * purposes. Handles special cases like null/undefined and formats
 * objects with proper indentation for readability.
 *
 * @param {unknown} value - The JSON value to convert to string
 * @returns {string} String representation of the value
 *
 * @example
 * ```tsx
 * console.debug(getJsonDisplayValue(null));           // "null"
 * console.debug(getJsonDisplayValue(undefined));      // "undefined"
 * console.debug(getJsonDisplayValue("hello"));        // "hello"
 * console.debug(getJsonDisplayValue(42));             // "42"
 * console.debug(getJsonDisplayValue({a: 1}));         // "{\n  \"a\": 1\n}"
 * ```
 */
export function getJsonDisplayValue(value: unknown): string {
  if (value === null) return JSON_NULL_DISPLAY;
  if (value === undefined) return JSON_UNDEFINED_DISPLAY;
  if (typeof value === TYPE_STRING) return value as string;
  if (isJsonObject(value)) {
    return JSON.stringify(value, null, JSON_FORMAT_INDENT_SIZE);
  }
  return String(value);
}

/**
 * Recursively traverses a JSON object and executes callback for each field
 *
 * Performs a depth-first traversal of a JSON object, calling the provided
 * callback function for each field encountered. Generates dot-notation paths
 * for nested fields and handles recursive object traversal.
 *
 * @param {Record<string, unknown>} obj - The object to traverse
 * @param {Function} callback - Function called for each field (path, value, key)
 * @param {string} prefix - Current path prefix (used internally for recursion)
 * @param {string} pathSeparator - Separator for path components
 *
 * @example
 * ```tsx
 * const data = { user: { name: "John", age: 30 }, active: true };
 *
 * traverseJsonObject(data, (path, value, key) => {
 *   console.debug(`${path}: ${value} (key: ${key})`);
 * });
 * // Output:
 * // user: [object Object] (key: user)
 * // user.name: John (key: name)
 * // user.age: 30 (key: age)
 * // active: true (key: active)
 * ```
 */
export function traverseJsonObject(
  obj: Record<string, unknown>,
  callback: (path: string, value: unknown, key: string) => void,
  prefix = '',
  pathSeparator = JSON_PATH_SEPARATOR
): void {
  Object.entries(obj).forEach(([key, value]) => {
    const currentPath = prefix ? `${prefix}${pathSeparator}${key}` : key;
    callback(currentPath, value, key);

    if (isJsonObject(value)) {
      traverseJsonObject(value, callback, currentPath, pathSeparator);
    }
  });
}

/**
 * Flattens a nested JSON object into a flat structure with dot-notation keys
 *
 * Converts a nested JSON object into a flat key-value structure where
 * nested properties are represented using dot notation. Only includes
 * primitive values and arrays, skipping intermediate objects.
 *
 * @param {Record<string, unknown>} obj - The nested object to flatten
 * @param {string} pathSeparator - Separator for path components
 * @returns {Record<string, unknown>} Flattened object with dot-notation keys
 *
 * @example
 * ```tsx
 * const nested = {
 *   user: {
 *     profile: { name: "John", age: 30 },
 *     preferences: ["dark", "compact"]
 *   },
 *   active: true
 * };
 *
 * const flat = flattenJsonObject(nested);
 * console.debug(flat);
 * // Output:
 * // {
 * //   "user.profile.name": "John",
 * //   "user.profile.age": 30,
 * //   "user.preferences": ["dark", "compact"],
 * //   "active": true
 * // }
 * ```
 */
export function flattenJsonObject(
  obj: Record<string, unknown>,
  pathSeparator = JSON_PATH_SEPARATOR
): Record<string, unknown> {
  const flattened: Record<string, unknown> = {};

  traverseJsonObject(
    obj,
    (path, value) => {
      if (isJsonPrimitive(value) || isJsonArray(value)) {
        flattened[path] = value;
      }
    },
    '',
    pathSeparator
  );

  return flattened;
}

/**
 * Validates if a string contains valid JSON
 *
 * Uses the safe JSON parser to determine if the provided string
 * is valid JSON without throwing exceptions. Useful for input
 * validation before attempting to process JSON data.
 *
 * @param {string} content - The string to validate
 * @returns {boolean} True if content is valid JSON, false otherwise
 *
 * @example
 * ```tsx
 * console.debug(isValidJson('{"valid": true}'));      // true
 * console.debug(isValidJson('[1, 2, 3]'));           // true
 * console.debug(isValidJson('invalid json'));        // false
 * console.debug(isValidJson('{"missing": quote}'));  // false
 * ```
 */
export function isValidJson(content: string): boolean {
  const { error } = parseJsonSafely(content);
  return error === null;
}

/**
 * Determines the JSON type of a value as a descriptive string
 *
 * Returns a human-readable string describing the type of the JSON value.
 * Distinguishes between objects, arrays, and primitives for better
 * error messages and debugging information.
 *
 * @param {unknown} value - The value to analyze
 * @returns {string} Type description ('null', 'undefined', 'array', 'object', or primitive type)
 *
 * @example
 * ```tsx
 * console.debug(getJsonType(null));           // "null"
 * console.debug(getJsonType(undefined));      // "undefined"
 * console.debug(getJsonType([]));             // "array"
 * console.debug(getJsonType({}));             // "object"
 * console.debug(getJsonType("text"));         // "string"
 * console.debug(getJsonType(42));             // "number"
 * console.debug(getJsonType(true));           // "boolean"
 * ```
 */
export function getJsonType(value: unknown): string {
  if (value === null) return JSON_NULL_DISPLAY;
  if (value === undefined) return JSON_UNDEFINED_DISPLAY;
  if (isJsonArray(value)) return 'array';
  if (isJsonObject(value)) return 'object';
  return typeof value;
}
