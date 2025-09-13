import type { EditorState, QuizContainer } from '../types/core-editor.types';

/**
 * Finds a container by its ID from an array of containers
 * @param containers - Array of containers to search
 * @param selectedContainerId - ID of the container to find
 * @returns The found container or null if not found
 */
export function findSelectedContainer(
  containers: QuizContainer[],
  selectedContainerId: string | null
): QuizContainer | null {
  if (!selectedContainerId) {
    return null;
  }

  return containers.find(container => container.id === selectedContainerId) || null;
}

/**
 * Updates a container with new properties in the containers array
 * @param containers - Current containers array
 * @param containerId - ID of container to update
 * @param updates - Properties to update
 * @returns New containers array with updated container
 */
export function updateContainerInArray(
  containers: QuizContainer[],
  containerId: string,
  updates: Partial<QuizContainer>
): QuizContainer[] {
  return containers.map(container =>
    container.id === containerId ? { ...container, ...updates } : container
  );
}

/**
 * Creates editor state object for sidebar
 * @param containers - Current containers
 * @param currentTemplateId - Current template ID
 * @returns Editor state object
 */
export function createEditorStateForSidebar(
  containers: QuizContainer[],
  currentTemplateId: string | null
) {
  return {
    containers,
    currentTemplateId,
  };
}

/**
 * Updates editor state with modified container
 * @param currentState - Current editor state
 * @param containerId - ID of container to update
 * @param updates - Properties to update
 * @returns New editor state with updated container
 */
export function updateEditorStateWithContainer(
  currentState: EditorState,
  containerId: string,
  updates: Partial<QuizContainer>
): EditorState {
  return {
    ...currentState,
    containers: updateContainerInArray(currentState.containers, containerId, updates),
  };
}

/**
 * Handles style mode toggle logic
 * @param currentStyleMode - Current style mode state
 * @param setStyleMode - Function to set style mode state
 * @param setPreviewMode - Function to set preview mode state
 */
export function toggleStyleMode(
  currentStyleMode: boolean,
  setStyleMode: (mode: boolean) => void,
  setPreviewMode: (mode: boolean) => void
): void {
  const newStyleModeState = !currentStyleMode;
  setStyleMode(newStyleModeState);
  setPreviewMode(newStyleModeState);
}
