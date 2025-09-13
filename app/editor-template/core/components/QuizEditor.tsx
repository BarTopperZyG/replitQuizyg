import { EditorLayout } from './EditorLayout';

/**
 * Main quiz editor component that provides the complete editing interface
 *
 * Serves as the primary entry point for the quiz editor functionality,
 * wrapping the EditorLayout component to provide a complete quiz building
 * experience with containers, JSON field assignment, and preview capabilities.
 *
 * @component
 * @returns {JSX.Element} The complete quiz editor interface
 *
 * @example
 * ```tsx
 * // Basic usage as the main editor component
 * <QuizEditor />
 *
 * // Used in routing or as a standalone editor
 * function EditorPage() {
 *   return (
 *     <div className="editor-page">
 *       <QuizEditor />
 *     </div>
 *   );
 * }
 * ```
 */
export function QuizEditor() {
  return <EditorLayout />;
}
