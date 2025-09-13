/**
 * Field type definitions and categorization system for the quiz editor registry
 *
 * This module defines the core type system used throughout the quiz editor
 * for identifying, categorizing, and managing different field types. It provides
 * the foundational types that drive the field registry, factory, and detection
 * systems.
 *
 * The type system is organized into logical categories that reflect how fields
 * are used in quizzes: text display, user input, interactive questions,
 * navigation buttons, progress indicators, media content, and choice selections.
 *
 * @module FieldTypes
 */

/**
 * Union type defining all supported field types in the quiz editor
 *
 * This comprehensive type union represents every field type that can be
 * rendered and styled within the quiz editor. Each type corresponds to
 * a specific rendering behavior and styling interface.
 *
 * The types are organized by functional categories:
 * - **Text fields**: Static text display and titles
 * - **Input fields**: Generic input controls
 * - **Question fields**: Interactive form inputs for user responses
 * - **Button fields**: Navigation and action triggers
 * - **Progress fields**: Visual progress indicators
 * - **Media fields**: Image, video, and logo display
 * - **Choice fields**: Selection options for multiple choice questions
 *
 * @typedef {string} FieldType
 *
 * @example
 * ```typescript
 * // Use in type guards
 * function isQuestionField(type: FieldType): boolean {
 *   return type.includes('_QUESTION');
 * }
 *
 * // Use in registry operations
 * fieldRegistry.register('TEXT_QUESTION', {
 *   renderer: TextQuestionRenderer,
 *   styler: TextQuestionStyler,
 *   category: 'question'
 * });
 * ```
 */
export type FieldType =
  // Text fields - Static content display
  /** Plain text display field for general content */
  | 'TEXT'
  /** Title/heading field with enhanced typography */
  | 'TITLE'

  // Input fields - Generic input controls
  /** Generic input field for various data types */
  | 'INPUT'

  // Question fields - Interactive user input
  /** Text-based question field for open-ended responses */
  | 'TEXT_QUESTION'
  /** Number input field for numeric responses */
  | 'NUMBER_QUESTION'
  /** Email input field with validation */
  | 'EMAIL_QUESTION'
  /** Phone number input field with formatting */
  | 'PHONE_QUESTION'

  // Button fields - Navigation and actions
  /** Interactive button for navigation or actions */
  | 'BUTTON'

  // Progress fields - Visual progress indicators
  /** Animated progress bar with percentage display */
  | 'PROGRESS_BAR'
  /** Static percentage display without bar visualization */
  | 'PROGRESS_PERCENTAGE'

  // Media fields - Image, video, and logo content
  /** General media field supporting images and videos */
  | 'MEDIA'
  /** Logo-specific media field with branding considerations */
  | 'LOGO'

  // Choice fields - Multiple choice and selection options
  /** Image-based choice option with visual selection */
  | 'IMAGE_CHOICE'
  /** Text-based choice option for multiple choice questions */
  | 'TEXT_CHOICE';

/**
 * React component type for field renderer components
 *
 * Defines the interface for React components that render field content
 * in preview or interactive mode. Renderer components are responsible
 * for displaying the field's visual representation to end users.
 *
 * @typedef {React.ComponentType<any>} FieldRenderer
 *
 * @example
 * ```typescript
 * // Implementation example
 * const TextQuestionRenderer: FieldRenderer = ({ field, value, onChange }) => {
 *   return (
 *     <div>
 *       <label>{field.displayName}</label>
 *       <input
 *         type="text"
 *         value={value}
 *         onChange={(e) => onChange(e.target.value)}
 *         placeholder={field.placeholder}
 *       />
 *     </div>
 *   );
 * };
 * ```
 */
export type FieldRenderer = React.ComponentType<Record<string, unknown>>;

/**
 * React component type for field styler components
 *
 * Defines the interface for React components that provide styling and
 * property editing interfaces for fields. Styler components appear in
 * the property panel and allow users to customize field appearance.
 *
 * @typedef {React.ComponentType<any>} FieldStyler
 *
 * @example
 * ```typescript
 * // Implementation example
 * const TextQuestionStyler: FieldStyler = ({ field, styles, onStyleChange }) => {
 *   return (
 *     <div>
 *       <ColorPicker
 *         label="Text Color"
 *         value={styles.color}
 *         onChange={(color) => onStyleChange({ ...styles, color })}
 *       />
 *       <FontSizeSlider
 *         label="Font Size"
 *         value={styles.fontSize}
 *         onChange={(fontSize) => onStyleChange({ ...styles, fontSize })}
 *       />
 *     </div>
 *   );
 * };
 * ```
 */
export type FieldStyler = React.ComponentType<Record<string, unknown>>;

/**
 * Predefined field categories for organizing and filtering field types
 *
 * Provides a standardized set of categories that group related field types
 * together for better organization in the user interface. These categories
 * are used for filtering field lists, organizing property panels, and
 * providing logical grouping in field selection interfaces.
 *
 * Each category represents a functional grouping of field types that share
 * similar purposes or behaviors within the quiz editor context.
 *
 * @constant {Object} FIELD_CATEGORIES - Immutable object of category identifiers
 *
 * @example
 * ```typescript
 * // Use in field registration
 * fieldRegistry.register('TEXT_QUESTION', {
 *   renderer: TextQuestionRenderer,
 *   styler: TextQuestionStyler,
 *   category: FIELD_CATEGORIES.QUESTION
 * });
 *
 * // Use in filtering
 * const questionFields = fieldRegistry.getByCategory(FIELD_CATEGORIES.QUESTION);
 * const mediaFields = fieldRegistry.getByCategory(FIELD_CATEGORIES.MEDIA);
 *
 * // Use in UI organization
 * const fieldsByCategory = {
 *   [FIELD_CATEGORIES.TEXT]: fieldRegistry.getByCategory(FIELD_CATEGORIES.TEXT),
 *   [FIELD_CATEGORIES.QUESTION]: fieldRegistry.getByCategory(FIELD_CATEGORIES.QUESTION),
 *   [FIELD_CATEGORIES.MEDIA]: fieldRegistry.getByCategory(FIELD_CATEGORIES.MEDIA)
 * };
 * ```
 */
export const FIELD_CATEGORIES = {
  /** Text-based display fields (TEXT, TITLE) */
  TEXT: 'text',
  /** Generic input controls (INPUT) */
  INPUT: 'input',
  /** Interactive question fields (*_QUESTION types) */
  QUESTION: 'question',
  /** Navigation and action buttons (BUTTON) */
  BUTTON: 'button',
  /** Progress visualization fields (PROGRESS_BAR, PROGRESS_PERCENTAGE) */
  PROGRESS: 'progress',
  /** Media content fields (MEDIA, LOGO) */
  MEDIA: 'media',
  /** Selection and choice fields (*_CHOICE types) */
  CHOICE: 'choice',
  /** Interactive elements requiring user engagement */
  INTERACTIVE: 'interactive',
  /** Rich content with advanced formatting capabilities */
  RICH: 'rich',
} as const;

/**
 * Type representing valid field category values
 *
 * Extracted from the FIELD_CATEGORIES constant to provide type safety
 * when working with category strings throughout the application.
 *
 * @typedef {string} FieldCategory
 *
 * @example
 * ```typescript
 * // Type-safe category handling
 * function getFieldsByCategory(category: FieldCategory): FieldType[] {
 *   return fieldRegistry.getByCategory(category);
 * }
 *
 * // Compile-time validation
 * const textFields = getFieldsByCategory(FIELD_CATEGORIES.TEXT); // ✓ Valid
 * const invalidFields = getFieldsByCategory('invalid'); // ✗ Type error
 * ```
 */
export type FieldCategory = (typeof FIELD_CATEGORIES)[keyof typeof FIELD_CATEGORIES];
