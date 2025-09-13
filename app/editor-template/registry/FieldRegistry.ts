/**
 * Central field registry for managing all field types in the quiz editor
 *
 * This module provides a centralized registry system for managing field types,
 * their associated renderers, stylers, and categorization. It enables dynamic
 * field type registration and lookup, supporting the extensible field system
 * in the quiz editor.
 *
 * The registry follows the Registry pattern to decouple field type definitions
 * from their implementations, allowing for easy extension and modification of
 * field behavior without changing core editor logic.
 *
 * @module FieldRegistry
 */

import type { FieldType, FieldRenderer, FieldStyler } from './field-types';

/**
 * Configuration object for registering a field type in the registry
 *
 * Contains all the components needed to render and style a field type,
 * along with categorization information for organization and filtering.
 *
 * @interface FieldRegistration
 */
interface FieldRegistration {
  /** React component responsible for rendering the field in preview/display mode */
  renderer: FieldRenderer;
  /** React component responsible for styling/editing the field properties */
  styler: FieldStyler;
  /** Category classification for grouping and filtering field types */
  category: string;
}

/**
 * Central registry for managing field types and their associated components
 *
 * This class implements the Registry pattern to provide centralized management
 * of field types in the quiz editor. It maintains a mapping between field types
 * and their renderer/styler components, enabling dynamic field rendering based
 * on field type detection.
 *
 * Key features:
 * - Type-safe field registration and retrieval
 * - Category-based field organization
 * - Separation of rendering and styling concerns
 * - Extensible architecture for new field types
 *
 * @class FieldRegistry
 * @example
 * ```typescript
 * // Register a new field type
 * fieldRegistry.register('CUSTOM_FIELD', {
 *   renderer: CustomFieldRenderer,
 *   styler: CustomFieldStyler,
 *   category: 'custom'
 * });
 *
 * // Retrieve renderer for a field type
 * const renderer = fieldRegistry.getRenderer('TEXT');
 *
 * // Get all field types in a category
 * const textFields = fieldRegistry.getByCategory('text');
 * ```
 */
class FieldRegistry {
  /**
   * Internal storage for field type registrations
   * Maps field types to their registration configurations
   * @private
   */
  private fields: Map<FieldType, FieldRegistration> = new Map();

  /**
   * Registers a field type with its associated renderer and styler components
   *
   * Associates a field type with its rendering and styling components, making
   * them available for dynamic field rendering throughout the editor. If a
   * field type is already registered, this will overwrite the previous registration.
   *
   * @param {FieldType} type - The field type identifier to register
   * @param {FieldRegistration} registration - The registration configuration
   *
   * @example
   * ```typescript
   * fieldRegistry.register('EMAIL_QUESTION', {
   *   renderer: EmailQuestionRenderer,
   *   styler: EmailQuestionStyler,
   *   category: 'question'
   * });
   * ```
   */
  register(type: FieldType, registration: FieldRegistration): void {
    this.fields.set(type, registration);
  }

  /**
   * Retrieves the renderer component for a specific field type
   *
   * Returns the React component responsible for rendering the specified field type
   * in preview or display mode. Used by the field rendering system to dynamically
   * render fields based on their detected type.
   *
   * @param {FieldType} type - The field type to get the renderer for
   * @returns {FieldRenderer | undefined} The renderer component, or undefined if not registered
   *
   * @example
   * ```typescript
   * const renderer = fieldRegistry.getRenderer('TEXT_QUESTION');
   * if (renderer) {
   *   return React.createElement(renderer, fieldProps);
   * }
   * ```
   */
  getRenderer(type: FieldType): FieldRenderer | undefined {
    return this.fields.get(type)?.renderer;
  }

  /**
   * Retrieves the styler component for a specific field type
   *
   * Returns the React component responsible for providing styling and property
   * editing interface for the specified field type. Used by the property panel
   * to render field-specific styling controls.
   *
   * @param {FieldType} type - The field type to get the styler for
   * @returns {FieldStyler | undefined} The styler component, or undefined if not registered
   *
   * @example
   * ```typescript
   * const styler = fieldRegistry.getStyler('PROGRESS_BAR');
   * if (styler) {
   *   return React.createElement(styler, { field, onStyleChange });
   * }
   * ```
   */
  getStyler(type: FieldType): FieldStyler | undefined {
    return this.fields.get(type)?.styler;
  }

  /**
   * Retrieves all registered field types
   *
   * Returns an array of all field types currently registered in the system.
   * Useful for generating field type lists, validation, or debugging purposes.
   *
   * @returns {FieldType[]} Array of all registered field type identifiers
   *
   * @example
   * ```typescript
   * const availableTypes = fieldRegistry.getAllTypes();
   * // Available field types: availableTypes
   * // Output: ['TEXT', 'BUTTON', 'PROGRESS_BAR', ...]
   * ```
   */
  getAllTypes(): FieldType[] {
    return Array.from(this.fields.keys());
  }

  /**
   * Retrieves all field types belonging to a specific category
   *
   * Filters registered field types by category, enabling organized presentation
   * of field types in the UI. Categories help group related field types together
   * for better user experience and logical organization.
   *
   * @param {string} category - The category to filter by (e.g., 'question', 'button', 'media')
   * @returns {FieldType[]} Array of field types in the specified category
   *
   * @example
   * ```typescript
   * const questionFields = fieldRegistry.getByCategory('question');
   * // Returns: ['TEXT_QUESTION', 'EMAIL_QUESTION', 'NUMBER_QUESTION', ...]
   *
   * const mediaFields = fieldRegistry.getByCategory('media');
   * // Returns: ['MEDIA', 'LOGO', 'IMAGE_CHOICE', ...]
   * ```
   */
  getByCategory(category: string): FieldType[] {
    return Array.from(this.fields.entries())
      .filter(([, registration]) => registration.category === category)
      .map(([type]) => type);
  }
}

/**
 * Singleton instance of the field registry
 *
 * Pre-configured instance of FieldRegistry that should be used throughout
 * the application to ensure consistent field type management. This singleton
 * pattern ensures all parts of the editor use the same field registry instance.
 *
 * @constant {FieldRegistry} fieldRegistry - The global field registry instance
 *
 * @example
 * ```typescript
 * // Import and use the singleton instance
 * import { fieldRegistry } from './FieldRegistry';
 *
 * // Register field types during initialization
 * fieldRegistry.register('CUSTOM_FIELD', {
 *   renderer: CustomFieldRenderer,
 *   styler: CustomFieldStyler,
 *   category: 'custom'
 * });
 *
 * // Use in field rendering logic
 * const renderer = fieldRegistry.getRenderer(fieldType);
 * ```
 */
export const fieldRegistry = new FieldRegistry();

/**
 * Default export of the field registry singleton
 *
 * Provides the same singleton instance as the named export for convenience
 * and compatibility with different import styles.
 *
 * @default fieldRegistry
 */
export default fieldRegistry;
