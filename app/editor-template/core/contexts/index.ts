/**
 * Core editor context providers and hooks
 *
 * This module serves as the central export point for all React context
 * providers and hooks used throughout the quiz editor. It provides a
 * centralized location for importing context-related functionality,
 * promoting consistency and discoverability.
 *
 * The module currently exports the field assignment context system,
 * which manages the state and persistence of field assignments between
 * JSON fields and quiz containers. This context provides the foundation
 * for the editor's dynamic field rendering and styling capabilities.
 *
 * Key features provided by the context system:
 * - Field assignment management and persistence
 * - Preview mode toggling for field testing
 * - Multi-screen navigation and state management
 * - Theme and styling coordination across components
 * - Auto-save and template management integration
 * - Keyboard shortcut coordination
 *
 * @module CoreContexts
 *
 * @example
 * ```typescript
 * import { FieldAssignmentProvider, useFieldAssignment } from './core/contexts';
 *
 * // Wrap your application with the provider
 * function App() {
 *   return (
 *     <FieldAssignmentProvider>
 *       <QuizEditor />
 *     </FieldAssignmentProvider>
 *   );
 * }
 *
 * // Use the hook in components
 * function EditorComponent() {
 *   const {
 *     assignFieldToContainer,
 *     getAssignedField,
 *     isPreviewMode,
 *     currentScreenIndex
 *   } = useFieldAssignment();
 *
 *   // Your component logic here
 * }
 * ```
 */

// Core editor contexts
export { FieldAssignmentProvider, useFieldAssignment } from './FieldAssignmentContext';
