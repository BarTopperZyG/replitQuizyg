/**
 * Utility functions for editor state management
 *
 * Contains helper functions for:
 * - Session storage operations
 * - Template loading and validation
 * - State initialization and updates
 */

import { showInfo } from '../../../utils/notification.utils';
import {
  convertQuizToUnifiedTemplate,
  type UnifiedTemplate,
} from '../../../utils/templateStorage.utils';
import {
  EDITOR_STATE_DEFAULTS,
  SESSION_STORAGE,
  TEMPLATE_LOADING_TIMING,
} from '../constants/hooks.constants';
import type { EditorState, JsonFieldAssignment } from '../types/core-editor.types';
import { loadTemplate } from './editor.utils';

/**
 * Retrieves and parses selected template from session storage
 * @returns {UnifiedTemplate | null} Parsed template or null if not found/invalid
 */
export function getSelectedTemplateFromSession(): UnifiedTemplate | null {
  if (typeof window === 'undefined') return null;

  const selectedTemplateStr = sessionStorage.getItem(SESSION_STORAGE.SELECTED_TEMPLATE_KEY);
  if (!selectedTemplateStr) return null;

  try {
    const parsed = JSON.parse(selectedTemplateStr);

    // Check if it's a Quiz object (has 'screens' property) and convert to UnifiedTemplate
    if (parsed.screens && Array.isArray(parsed.screens)) {
      // This is a Quiz object, convert it to UnifiedTemplate using the proper conversion function
      return convertQuizToUnifiedTemplate(parsed);
    }

    // If it's already a UnifiedTemplate or has the expected structure, return as-is
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Cleans up session storage after a delay to allow auto-save logic to check
 */
export function cleanupSessionStorage(): void {
  setTimeout(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem(SESSION_STORAGE.SELECTED_TEMPLATE_KEY);
    }
  }, TEMPLATE_LOADING_TIMING.SESSION_CLEANUP_DELAY);
}

/**
 * Creates initial editor state with default values
 * @returns {EditorState} Default editor state
 */
export function createInitialEditorState(): EditorState {
  return {
    containers: [],
    selectedContainerId: EDITOR_STATE_DEFAULTS.SELECTED_CONTAINER_ID,
    isDragging: EDITOR_STATE_DEFAULTS.IS_DRAGGING,
    currentTemplateId: EDITOR_STATE_DEFAULTS.CURRENT_TEMPLATE_ID,
  };
}

/**
 * Loads template with containers and applies field assignments
 * @param {UnifiedTemplate} selectedTemplate - Template to load
 * @param {Function} [loadFieldAssignments] - Optional callback to load field assignments
 * @returns {Partial<EditorState>} State updates to apply
 */
export function loadTemplateWithContainers(
  selectedTemplate: UnifiedTemplate,
  loadFieldAssignments?: (assignments: JsonFieldAssignment[]) => void
): Partial<EditorState> {
  const newState = loadTemplate(
    createInitialEditorState(),
    selectedTemplate.id,
    loadFieldAssignments
  );

  showInfo(
    `Loaded template: ${selectedTemplate.title}`,
    `${selectedTemplate.containers?.length || 0} containers loaded with styling`
  );

  return newState;
}

/**
 * Handles template with no containers - starts fresh but associates with template ID
 * @param {UnifiedTemplate} selectedTemplate - Template to associate with
 * @returns {Partial<EditorState>} State updates to apply
 */
export function loadEmptyTemplate(selectedTemplate: UnifiedTemplate): Partial<EditorState> {
  showInfo(`Loaded template: ${selectedTemplate.title}`, 'Ready to add containers');

  return {
    containers: [],
    currentTemplateId: selectedTemplate.id,
  };
}

/**
 * Determines if template has containers that can be loaded
 * @param {UnifiedTemplate} template - Template to check
 * @returns {boolean} True if template has containers
 */
export function hasContainers(template: UnifiedTemplate): boolean {
  return template?.containers?.length > 0;
}
