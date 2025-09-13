import { useEffect, useState } from 'react';
import type { EditorState, JsonFieldAssignment } from '../types/core-editor.types';
import {
  cleanupSessionStorage,
  createInitialEditorState,
  getSelectedTemplateFromSession,
  hasContainers,
  loadEmptyTemplate,
  loadTemplateWithContainers,
} from '../utils/editor-state.utils';

/**
 * Custom hook for managing quiz editor state and template auto-loading
 *
 * Provides centralized state management for the quiz editor including:
 * - Container management (CRUD operations on quiz containers)
 * - Selection state (currently selected container)
 * - Drag state tracking for UI interactions
 * - Template management and auto-loading
 * - Automatic template loading from local storage on initialization
 * - Field assignment loading with styling preservation
 *
 * The hook automatically loads the most recent template if auto-loading
 * is enabled and the template contains containers, providing a seamless
 * user experience when returning to the editor. It also loads field
 * assignments to preserve styling information.
 *
 * @hook
 * @param {Function} [loadFieldAssignments] - Optional callback to load field assignments
 * @returns {Object} Editor state and state setter
 * @returns {EditorState} returns.state - Current editor state
 * @returns {Function} returns.setState - State setter function
 *
 * @example
 * ```tsx
 * function QuizEditor() {
 *   const { state, setState } = useEditorState();
 *
 *   const addContainer = (newContainer: QuizContainer) => {
 *     setState(prevState => ({
 *       ...prevState,
 *       containers: [...prevState.containers, newContainer]
 *     }));
 *   };
 *
 *   const selectContainer = (id: string) => {
 *     setState(prevState => ({
 *       ...prevState,
 *       selectedContainerId: id
 *     }));
 *   };
 *
 *   return (
 *     <div>
 *       {state.containers.map((container: QuizContainer) => (
 *         <Container key={container.id} {...container} />
 *       ))}
 *     </div>
 *   );
 * }
 * ```
 */
export function useEditorState(
  loadFieldAssignments?: (assignments: JsonFieldAssignment[]) => void
) {
  const [state, setState] = useState<EditorState>(createInitialEditorState());

  /**
   * Effect to handle template loading from session storage on component mount
   * Checks for selected template from dashboard and loads it appropriately
   */
  useEffect(() => {
    const selectedTemplate = getSelectedTemplateFromSession();
    if (!selectedTemplate) return;

    cleanupSessionStorage();

    if (hasContainers(selectedTemplate)) {
      const newState = loadTemplateWithContainers(selectedTemplate, loadFieldAssignments);
      setState(prevState => ({
        ...prevState,
        ...newState,
      }));
    } else {
      const newState = loadEmptyTemplate(selectedTemplate);
      setState(prevState => ({
        ...prevState,
        ...newState,
      }));
    }
  }, [loadFieldAssignments]);

  return { state, setState };
}
