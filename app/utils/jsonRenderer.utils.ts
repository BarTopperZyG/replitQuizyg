import {
  JSON_ARRAY_BRACKET_CLOSE,
  JSON_ARRAY_BRACKET_OPEN,
  JSON_ARRAY_INDEX_SEPARATOR,
  JSON_PATH_SEPARATOR,
  TYPE_STRING,
} from '../constants/json.constants';
import { isJsonArray, isJsonObject, parseJsonSafely } from './json.utils';

// Constants for JSON rendering
export const JSON_RENDERING_CONSTANTS = {
  ARRAY_BRACKET_OPEN: JSON_ARRAY_BRACKET_OPEN,
  ARRAY_BRACKET_CLOSE: JSON_ARRAY_BRACKET_CLOSE,
  ARRAY_INDEX_SEPARATOR: JSON_ARRAY_INDEX_SEPARATOR,
  ARRAY_ITEM_MARGIN_STYLE: { marginLeft: '16px' },
  EMPTY_ARRAY_DISPLAY: '[]',
  EMPTY_STRING_FALLBACK: '',
  FIELD_TITLE_SEPARATOR: ':',
  JSON_CONTENT_FIELD_NAME: 'content',
  JSON_VALUE_FIELD_NAME: 'value',
  NO_DATA_AVAILABLE_SUFFIX: ' available',
  NULL_DISPLAY: 'null',
  OBJECT_PATH_SEPARATOR: JSON_PATH_SEPARATOR,
  TYPE_STRING,
  UNDEFINED_DISPLAY: 'undefined',
} as const;

/**
 * Represents a single JSON field for rendering purposes
 * @interface JsonField
 */
export interface JsonField {
  /** Dot-notation path to the field in the JSON structure */
  path: string;
  /** The actual value of the field */
  value: unknown;
  /** Human-readable display name for the field */
  displayName: string;
}

/**
 * Configuration options for JSON rendering behavior
 * @interface JsonRenderingOptions
 */
export interface JsonRenderingOptions {
  /** Separator for nested object paths (default: '.') */
  pathSeparator?: string;
  /** Separator for array indices in paths (default: '-') */
  arrayIndexSeparator?: string;
  /** Separator between field name and value (default: ':') */
  fieldTitleSeparator?: string;
  /** Display text for empty arrays (default: '[]') */
  emptyArrayDisplay?: string;
}

/**
 * Creates a structured JSON field object for rendering
 *
 * Constructs a JsonField object that represents a single piece of data
 * from a JSON structure, including its path, value, and display name.
 * The display name defaults to the path if not provided.
 *
 * @param {string} path - Dot-notation path to the field in JSON structure
 * @param {unknown} value - The actual value of the field
 * @param {string} displayName - Optional custom display name (defaults to path)
 * @returns {JsonField} Structured field object for rendering
 *
 * @example
 * ```tsx
 * // Basic field creation
 * const field = createJsonField('user.name', 'John Doe');
 * console.debug(field); // { path: 'user.name', value: 'John Doe', displayName: 'user.name' }
 *
 * // With custom display name
 * const field = createJsonField('user.email', 'john@example.com', 'Email Address');
 * console.debug(field.displayName); // "Email Address"
 * ```
 */
export function createJsonField(path: string, value: unknown, displayName?: string): JsonField {
  return {
    path,
    value,
    displayName: displayName || path,
  };
}

/**
 * Generates a formatted title for array elements with bracket notation
 *
 * Creates a display-friendly title for array items using standard
 * bracket notation (e.g., "items[0]", "users[5]"). This format
 * is commonly used in JSON path representations and debugging.
 *
 * @param {string} arrayName - The name of the array field
 * @param {number} index - The zero-based index of the array item
 * @returns {string} Formatted array item title with brackets
 *
 * @example
 * ```tsx
 * console.debug(generateArrayItemTitle('users', 0));     // "users[0]"
 * console.debug(generateArrayItemTitle('products', 5));  // "products[5]"
 * console.debug(generateArrayItemTitle('items.list', 2)); // "items.list[2]"
 * ```
 */
export function generateArrayItemTitle(arrayName: string, index: number): string {
  return `${arrayName}${JSON_RENDERING_CONSTANTS.ARRAY_BRACKET_OPEN}${index}${JSON_RENDERING_CONSTANTS.ARRAY_BRACKET_CLOSE}`;
}

/**
 * Generates a unique key for React array item rendering
 *
 * Creates a unique identifier for array items that is safe for use
 * as React keys. Uses a separator to combine the array name and index,
 * ensuring each array item has a stable, unique identifier for efficient
 * React reconciliation during re-renders.
 *
 * @param {string} arrayName - The name of the array field
 * @param {number} index - The zero-based index of the array item
 * @returns {string} Unique key suitable for React rendering
 *
 * @example
 * ```tsx
 * // Generating keys for React list rendering
 * const items = ['apple', 'banana', 'orange'];
 * items.map((item, index) => (
 *   <li key={generateArrayItemKey('fruits', index)}>{item}</li>
 * ));
 *
 * console.debug(generateArrayItemKey('items', 0));  // "items-0"
 * console.debug(generateArrayItemKey('users', 3));  // "users-3"
 * ```
 */
export function generateArrayItemKey(arrayName: string, index: number): string {
  return `${arrayName}${JSON_RENDERING_CONSTANTS.ARRAY_INDEX_SEPARATOR}${index}`;
}

/**
 * Generates a hierarchical field title with optional path prefix
 *
 * Creates dot-notation field paths by combining a prefix (parent path)
 * with a field key. If no prefix is provided, returns just the key.
 * This is essential for creating nested JSON path representations.
 *
 * @param {string} key - The field name or key
 * @param {string} prefix - Optional parent path prefix
 * @param {string} pathSeparator - Separator for path components (default: '.')
 * @returns {string} Complete hierarchical field path
 *
 * @example
 * ```tsx
 * console.debug(generateFieldTitle('name'));                    // "name"
 * console.debug(generateFieldTitle('name', 'user'));           // "user.name"
 * console.debug(generateFieldTitle('city', 'user.address'));   // "user.address.city"
 * console.debug(generateFieldTitle('id', 'parent', '/'));      // "parent/id"
 * ```
 */
export function generateFieldTitle(
  key: string,
  prefix?: string,
  pathSeparator: string = JSON_RENDERING_CONSTANTS.OBJECT_PATH_SEPARATOR
): string {
  return prefix ? `${prefix}${pathSeparator}${key}` : key;
}

/**
 * Converts any JSON value to a human-readable display string
 *
 * Transforms various JSON data types into string representations
 * suitable for UI display. Handles special cases like null/undefined
 * and preserves string values as-is while stringifying complex objects.
 *
 * @param {unknown} value - The JSON value to convert for display
 * @returns {string} Human-readable string representation
 *
 * @example
 * ```tsx
 * console.debug(getFieldDisplayValue(null));          // "null"
 * console.debug(getFieldDisplayValue(undefined));     // "undefined"
 * console.debug(getFieldDisplayValue("hello"));       // "hello"
 * console.debug(getFieldDisplayValue(42));            // "42"
 * console.debug(getFieldDisplayValue({a: 1}));        // '{"a":1}'
 * console.debug(getFieldDisplayValue([1, 2, 3]));     // "[1,2,3]"
 * ```
 */
export function getFieldDisplayValue(value: unknown): string {
  if (value === null) return JSON_RENDERING_CONSTANTS.NULL_DISPLAY;
  if (value === undefined) return JSON_RENDERING_CONSTANTS.UNDEFINED_DISPLAY;
  if (typeof value === JSON_RENDERING_CONSTANTS.TYPE_STRING) return value as string;
  return JSON.stringify(value);
}

/**
 * Safely parses JSON data with comprehensive type handling
 *
 * Attempts to parse input data as JSON if it's a string, otherwise
 * returns the data as-is. Provides detailed information about the
 * parsing result, including error status and whether the input was
 * originally a string. This enables flexible handling of mixed data types.
 *
 * @param {unknown} data - Input data that might be JSON string or parsed object
 * @returns {Object} Parsing result with data, error, and type information
 * @returns {unknown} returns.parsedData - Parsed data or original if not string/failed
 * @returns {string | null} returns.error - Error message if parsing failed
 * @returns {boolean} returns.isString - Whether input was originally a string
 *
 * @example
 * ```tsx
 * // Parsing JSON string
 * const result1 = parseJsonDataSafely('{"name": "John"}');
 * console.debug(result1.parsedData);  // { name: "John" }
 * console.debug(result1.error);       // null
 * console.debug(result1.isString);    // true
 *
 * // Already parsed object
 * const result2 = parseJsonDataSafely({ name: "John" });
 * console.debug(result2.isString);    // false
 *
 * // Invalid JSON string
 * const result3 = parseJsonDataSafely('invalid json');
 * console.debug(result3.error);       // "Unexpected token..."
 * ```
 */
export function parseJsonDataSafely(data: unknown): {
  parsedData: unknown;
  error: string | null;
  isString: boolean;
} {
  if (typeof data !== JSON_RENDERING_CONSTANTS.TYPE_STRING) {
    return {
      parsedData: data,
      error: null,
      isString: false,
    };
  }

  const { data: parsed, error } = parseJsonSafely(data as string);
  return {
    parsedData: error ? data : parsed,
    error,
    isString: true,
  };
}

/**
 * Converts a nested JSON object into a flat array of renderable fields
 *
 * Recursively traverses a JSON object and transforms it into an array
 * of JsonField objects, each representing a single value with its full
 * path. Handles arrays, nested objects, and primitive values. Provides
 * special handling for empty arrays and complex data structures.
 *
 * @param {Record<string, unknown>} obj - The JSON object to flatten
 * @param {JsonRenderingOptions} options - Configuration options for flattening
 * @returns {JsonField[]} Array of flattened fields ready for rendering
 *
 * @example
 * ```tsx
 * const data = {
 *   user: {
 *     name: "John",
 *     hobbies: ["reading", "gaming"],
 *     address: { city: "NYC", zip: "10001" }
 *   },
 *   active: true
 * };
 *
 * const fields = flattenJsonToFields(data);
 * console.debug(fields.map(f => ({ path: f.path, value: f.value })));
 * // [
 * //   { path: "user.name", value: "John" },
 * //   { path: "user.hobbies[0]", value: "reading" },
 * //   { path: "user.hobbies[1]", value: "gaming" },
 * //   { path: "user.address.city", value: "NYC" },
 * //   { path: "user.address.zip", value: "10001" },
 * //   { path: "active", value: true }
 * // ]
 * ```
 */
export function flattenJsonToFields(
  obj: Record<string, unknown>,
  options: JsonRenderingOptions = {}
): JsonField[] {
  console.log('🔍 DEBUG: flattenJsonToFields called with:', {
    objKeys: Object.keys(obj),
    hasQuestions: 'questions' in obj,
    questionsType: obj.questions ? typeof obj.questions : 'N/A',
    questionsLength: Array.isArray(obj.questions) ? obj.questions.length : 'N/A',
  });

  const {
    pathSeparator = JSON_RENDERING_CONSTANTS.OBJECT_PATH_SEPARATOR,
    emptyArrayDisplay = JSON_RENDERING_CONSTANTS.EMPTY_ARRAY_DISPLAY,
  } = options;

  const fields: JsonField[] = [];

  function processValue(key: string, value: unknown, prefix = ''): void {
    const fieldTitle = generateFieldTitle(key, prefix, pathSeparator);

    if (isJsonArray(value)) {
      if (value.length === 0) {
        fields.push(createJsonField(fieldTitle, emptyArrayDisplay));
        return;
      }

      // Special handling for questions array
      if (key === 'questions' && prefix === '') {
        console.log('🔍 DEBUG: Processing questions array specially');
        value.forEach((item, index) => {
          const itemTitle = generateArrayItemTitle(fieldTitle, index);
          if (isJsonObject(item)) {
            const obj = item as Record<string, unknown>;
            const isQuestionObject = 'type' in obj && ('question' in obj || 'title' in obj);

            console.log('🔍 DEBUG: Questions array item:', {
              itemTitle: itemTitle,
              itemKeys: Object.keys(obj),
              hasType: 'type' in obj,
              hasQuestion: 'question' in obj,
              hasTitle: 'title' in obj,
              isQuestionObject: isQuestionObject,
              typeValue: obj.type,
            });

            if (isQuestionObject) {
              // Always keep question objects intact as single fields
              console.log('🔍 DEBUG: Keeping question object intact as single field:', itemTitle);
              fields.push(createJsonField(itemTitle, item));
            } else {
              console.log(
                '🔍 DEBUG: Unexpected non-question object in questions array:',
                itemTitle
              );
              fields.push(createJsonField(itemTitle, item));
            }
          } else {
            fields.push(createJsonField(itemTitle, item));
          }
        });
        return;
      }

      // Regular array processing for non-questions arrays
      value.forEach((item, index) => {
        const itemTitle = generateArrayItemTitle(fieldTitle, index);
        if (isJsonObject(item)) {
          // Check if this object looks like a question object
          const obj = item as Record<string, unknown>;
          const isQuestionObject = 'type' in obj && ('question' in obj || 'title' in obj);

          console.log('🔍 DEBUG: JSON Processing - Array item:', {
            itemTitle: itemTitle,
            itemKeys: Object.keys(obj),
            hasType: 'type' in obj,
            hasQuestion: 'question' in obj,
            hasTitle: 'title' in obj,
            isQuestionObject: isQuestionObject,
            typeValue: obj.type,
          });

          if (isQuestionObject) {
            // Keep question objects intact as single fields
            console.log('🔍 DEBUG: Keeping question object intact as single field:', itemTitle);
            fields.push(createJsonField(itemTitle, item));
          } else {
            // Process other objects normally (flatten them)
            console.log('🔍 DEBUG: Flattening object:', itemTitle);
            processObject(obj, itemTitle);
          }
        } else {
          fields.push(createJsonField(itemTitle, item));
        }
      });
    } else if (isJsonObject(value)) {
      processObject(value as Record<string, unknown>, fieldTitle);
    } else {
      fields.push(createJsonField(fieldTitle, value));
    }
  }

  function processObject(object: Record<string, unknown>, prefix = ''): void {
    Object.entries(object).forEach(([key, value]) => {
      processValue(key, value, prefix);
    });
  }

  processObject(obj);
  return fields;
}

/**
 * Groups array field items by their parent array path
 *
 * Analyzes a collection of JsonField objects and groups array items
 * that belong to the same parent array. This is useful for organizing
 * flattened JSON data back into logical array groups for specialized
 * rendering or processing. Uses regex matching to identify array patterns.
 *
 * @param {JsonField[]} fields - Array of flattened JSON fields
 * @returns {Map<string, JsonField[]>} Map of array paths to their field items
 *
 * @example
 * ```tsx
 * const fields = [
 *   { path: "users[0].name", value: "John", displayName: "users[0].name" },
 *   { path: "users[0].age", value: 30, displayName: "users[0].age" },
 *   { path: "users[1].name", value: "Jane", displayName: "users[1].name" },
 *   { path: "products[0]", value: "laptop", displayName: "products[0]" }
 * ];
 *
 * const groups = groupArrayItems(fields);
 * console.debug(Array.from(groups.keys())); // ["users[0]", "users[1]", "products"]
 * console.debug(groups.get("users[0]").length); // 2 (name and age)
 * ```
 */
export function groupArrayItems(fields: JsonField[]): Map<string, JsonField[]> {
  const groups = new Map<string, JsonField[]>();

  fields.forEach(field => {
    const arrayMatch = field.path.match(/^(.+)\[\d+\]$/);
    if (arrayMatch) {
      const arrayPath = arrayMatch[1];
      if (!groups.has(arrayPath)) {
        groups.set(arrayPath, []);
      }
      groups.get(arrayPath)!.push(field);
    }
  });

  return groups;
}

/**
 * Validates whether data contains meaningful content for rendering
 *
 * Checks if the provided data has actual content that can be displayed.
 * Returns false for null, undefined, empty strings, or whitespace-only
 * strings. This helps prevent rendering empty or meaningless data sections.
 *
 * @param {unknown} data - Data to validate for content
 * @returns {boolean} True if data has meaningful content, false otherwise
 *
 * @example
 * ```tsx
 * console.debug(hasJsonContent({ name: "John" }));  // true
 * console.debug(hasJsonContent("hello"));           // true
 * console.debug(hasJsonContent([]));                // true
 * console.debug(hasJsonContent(null));              // false
 * console.debug(hasJsonContent(undefined));         // false
 * console.debug(hasJsonContent(""));                // false
 * console.debug(hasJsonContent("   "));             // false
 *
 * // Usage in conditional rendering
 * if (hasJsonContent(jsonData)) {
 *   return <JsonRenderer data={jsonData} />;
 * } else {
 *   return <div>No data to display</div>;
 * }
 * ```
 */
export function hasJsonContent(data: unknown): boolean {
  if (!data) return false;
  if (
    typeof data === TYPE_STRING &&
    (data as string).trim() === JSON_RENDERING_CONSTANTS.EMPTY_STRING_FALLBACK
  )
    return false;
  return true;
}

/**
 * Generates a standardized "no data" message for empty content
 *
 * Creates a user-friendly message to display when no data is available
 * for a particular section or field. Formats the message consistently
 * using a standard template with the provided title.
 *
 * @param {string} title - The title or type of data that is missing
 * @returns {string} Formatted no-data message
 *
 * @example
 * ```tsx
 * console.debug(createNoDataMessage("Users"));     // "No users available"
 * console.debug(createNoDataMessage("Content"));   // "No content available"
 * console.debug(createNoDataMessage("Data"));      // "No data available"
 *
 * // Usage in components
 * const NoDataDisplay = ({ dataType }) => (
 *   <div className="no-data">
 *     {createNoDataMessage(dataType)}
 *   </div>
 * );
 * ```
 */
export function createNoDataMessage(title: string): string {
  return `No ${title.toLowerCase()}${JSON_RENDERING_CONSTANTS.NO_DATA_AVAILABLE_SUFFIX}`;
}

/**
 * Builder utility for constructing consistent JSON field paths
 *
 * Provides a fluent interface for building complex JSON paths with
 * proper formatting and structure. Supports path segments, array
 * indices, and various path separators. Includes methods for cloning,
 * resetting, and chaining operations for flexible path construction.
 *
 * @class JsonPathBuilder
 *
 * @example
 * ```tsx
 * // Basic path building
 * const path = new JsonPathBuilder('user')
 *   .append('profile')
 *   .append('address')
 *   .build(); // "user.profile.address"
 *
 * // With array indices
 * const arrayPath = new JsonPathBuilder('items')
 *   .appendArrayIndex(0)
 *   .append('name')
 *   .build(); // "items[0].name"
 *
 * // Using custom separator
 * const customPath = new JsonPathBuilder('root')
 *   .append('nested')
 *   .build('/'); // "root/nested"
 *
 * // Cloning for branching paths
 * const basePath = new JsonPathBuilder('api').append('users');
 * const detailPath = basePath.clone().appendArrayIndex(5).append('details');
 * ```
 */
export class JsonPathBuilder {
  private path: string[] = [];

  /**
   * Creates a new JsonPathBuilder instance
   * @param {string} initialPath - Optional starting path segment
   */
  constructor(initialPath?: string) {
    if (initialPath) {
      this.path = [initialPath];
    }
  }

  /**
   * Appends a new path segment
   * @param {string} segment - Path segment to append
   * @returns {JsonPathBuilder} This instance for chaining
   */
  append(segment: string): JsonPathBuilder {
    this.path.push(segment);
    return this;
  }

  /**
   * Appends an array index to the last path segment
   * @param {number} index - Array index to append
   * @returns {JsonPathBuilder} This instance for chaining
   */
  appendArrayIndex(index: number): JsonPathBuilder {
    const lastSegment = this.path[this.path.length - 1];
    this.path[this.path.length - 1] = generateArrayItemTitle(lastSegment, index);
    return this;
  }

  /**
   * Builds the final path string
   * @param {string} separator - Separator to join path segments (default: '.')
   * @returns {string} Complete path string
   */
  build(separator: string = JSON_RENDERING_CONSTANTS.OBJECT_PATH_SEPARATOR): string {
    return this.path.join(separator);
  }

  /**
   * Creates a copy of this path builder
   * @returns {JsonPathBuilder} New instance with same path segments
   */
  clone(): JsonPathBuilder {
    const clone = new JsonPathBuilder();
    clone.path = [...this.path];
    return clone;
  }

  /**
   * Resets the path builder to empty state
   * @returns {JsonPathBuilder} This instance for chaining
   */
  reset(): JsonPathBuilder {
    this.path = [];
    return this;
  }
}
