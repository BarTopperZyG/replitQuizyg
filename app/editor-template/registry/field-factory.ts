/**
 * Field creation factory for dynamic component generation
 *
 * This module implements the Factory pattern to provide a centralized system
 * for creating field components based on JSON field data. It bridges the gap
 * between raw field data and their corresponding React components by leveraging
 * field type detection and the field registry system.
 *
 * The factory abstracts the complexity of field type detection and component
 * lookup, providing a clean API for creating renderer and styler components
 * throughout the quiz editor.
 *
 * Key features:
 * - Automatic field type detection from JSON data
 * - Dynamic component creation based on detected types
 * - Integration with the field registry system
 * - Null-safe component resolution
 *
 * @module FieldFactory
 */

import { fieldRegistry } from './FieldRegistry';
import { detectFieldType } from './field-detection';
import type { JsonField } from '../core/types/core-editor.types';
import type { FieldType, FieldRenderer, FieldStyler } from './field-types';

/**
 * Factory class for creating field components dynamically
 *
 * Implements the Factory pattern to provide centralized creation of field
 * renderer and styler components. The factory automatically detects field
 * types from JSON field data and creates appropriate React components using
 * the field registry system.
 *
 * This abstraction layer simplifies field component creation throughout the
 * editor by providing a consistent interface that handles type detection
 * and component lookup automatically.
 *
 * @class FieldFactory
 * @example
 * ```typescript
 * const factory = new FieldFactory();
 * const field = { path: 'user.email', displayName: 'Email', value: 'user@example.com' };
 *
 * // Create renderer component
 * const renderer = factory.createRenderer(field);
 * if (renderer) {
 *   return React.createElement(renderer, { field, ...props });
 * }
 *
 * // Create styler component
 * const styler = factory.createStyler(field);
 * if (styler) {
 *   return React.createElement(styler, { field, onStyleChange });
 * }
 * ```
 */
class FieldFactory {
  /**
   * Creates a renderer component for a JSON field
   *
   * Automatically detects the field type from the provided JSON field data
   * and returns the corresponding renderer component from the field registry.
   * The renderer component is responsible for displaying the field in preview
   * or interactive mode within the quiz editor.
   *
   * @param {JsonField} field - The JSON field data to create a renderer for
   * @returns {FieldRenderer | null} The renderer component, or null if no type detected or no renderer found
   *
   * @example
   * ```typescript
   * const factory = new FieldFactory();
   * const field = {
   *   path: 'quiz.title',
   *   displayName: 'Quiz Title',
   *   value: 'My Quiz'
   * };
   *
   * const renderer = factory.createRenderer(field);
   * if (renderer) {
   *   // Render the field component
   *   return <renderer field={field} />;
   * } else {
   *   // Fallback rendering
   *   return <div>Unsupported field type</div>;
   * }
   * ```
   */
  createRenderer(field: JsonField): FieldRenderer | null {
    const fieldType = detectFieldType(field);
    if (!fieldType) return null;

    return fieldRegistry.getRenderer(fieldType) || null;
  }

  /**
   * Creates a styler component for a JSON field
   *
   * Automatically detects the field type from the provided JSON field data
   * and returns the corresponding styler component from the field registry.
   * The styler component provides the property editing interface for
   * customizing field appearance and behavior.
   *
   * @param {JsonField} field - The JSON field data to create a styler for
   * @returns {FieldStyler | null} The styler component, or null if no type detected or no styler found
   *
   * @example
   * ```typescript
   * const factory = new FieldFactory();
   * const field = {
   *   path: 'buttons.continue',
   *   displayName: 'Continue Button',
   *   value: 'Continue'
   * };
   *
   * const styler = factory.createStyler(field);
   * if (styler) {
   *   return (
   *     <styler
   *       field={field}
   *       onStyleChange={(styles) => updateFieldStyles(field.path, styles)}
   *     />
   *   );
   * }
   * ```
   */
  createStyler(field: JsonField): FieldStyler | null {
    const fieldType = detectFieldType(field);
    if (!fieldType) return null;

    return fieldRegistry.getStyler(fieldType) || null;
  }

  /**
   * Detects and returns the field type for a JSON field
   *
   * Analyzes the provided JSON field data to determine its type using
   * the field detection algorithm. This method provides direct access
   * to the field type detection functionality without creating components.
   *
   * Useful for conditional logic, debugging, or when you need to know
   * the field type without creating actual components.
   *
   * @param {JsonField} field - The JSON field data to analyze
   * @returns {FieldType | null} The detected field type, or null if type cannot be determined
   *
   * @example
   * ```typescript
   * const factory = new FieldFactory();
   * const field = {
   *   path: 'user.email',
   *   displayName: 'Email Address',
   *   value: { question: 'Enter your email', placeholder: 'user@example.com' }
   * };
   *
   * const fieldType = factory.getFieldType(field);
   * // 'EMAIL_QUESTION'
   *
   * // Use for conditional logic
   * if (fieldType === 'EMAIL_QUESTION') {
   *   // Handle email-specific logic
   * }
   * ```
   */
  getFieldType(field: JsonField): FieldType | null {
    return detectFieldType(field);
  }
}

/**
 * Singleton instance of the field factory
 *
 * Pre-configured instance of FieldFactory that should be used throughout
 * the application to ensure consistent field component creation. This singleton
 * pattern provides a centralized point for field component generation across
 * the entire quiz editor.
 *
 * @constant {FieldFactory} fieldFactory - The global field factory instance
 *
 * @example
 * ```typescript
 * // Import and use the singleton instance
 * import { fieldFactory } from './field-factory';
 *
 * // Create components in your render logic
 * const field = { path: 'quiz.title', displayName: 'Title', value: 'My Quiz' };
 *
 * const Renderer = fieldFactory.createRenderer(field);
 * const Styler = fieldFactory.createStyler(field);
 *
 * if (Renderer && Styler) {
 *   return (
 *     <div>
 *       <Renderer field={field} />
 *       <Styler field={field} onStyleChange={handleStyleChange} />
 *     </div>
 *   );
 * }
 * ```
 */
export const fieldFactory = new FieldFactory();

/**
 * Default export of the field factory singleton
 *
 * Provides the same singleton instance as the named export for convenience
 * and compatibility with different import styles.
 *
 * @default fieldFactory
 */
export default fieldFactory;
