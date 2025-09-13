/**
 * Unsaved Changes Detection Utility Functions
 * Contains utility functions for detecting unsaved changes
 */

import { NAVIGATION_LIMITS } from '../constants/field-assignment.constants';
import type { JsonFieldAssignment } from '../types/core-editor.types';
import { hasAssignmentsChanged } from './field-assignment.utils';

/**
 * Last saved state interface
 */
export interface LastSavedState {
  assignments: JsonFieldAssignment[];
  screenIndex: number;
  timestamp: number;
}

/**
 * Checks if the current screen has unsaved changes
 * @param {JsonFieldAssignment[]} assignments - Current assignments
 * @param {number} currentScreenIndex - Current screen index
 * @param {LastSavedState | null} lastSavedState - Last saved state
 * @returns {boolean} True if there are unsaved changes
 */
export function hasUnsavedChanges(
  assignments: JsonFieldAssignment[],
  currentScreenIndex: number,
  lastSavedState: LastSavedState | null
): boolean {
  if (!lastSavedState) {
    const hasChanges = assignments.length > NAVIGATION_LIMITS.FIRST_SCREEN_INDEX;
    console.log(
      '[hasUnsavedChanges] No lastSavedState, hasChanges:',
      hasChanges,
      'assignments.length:',
      assignments.length,
      'FIRST_SCREEN_INDEX:',
      NAVIGATION_LIMITS.FIRST_SCREEN_INDEX
    );
    return hasChanges;
  }

  if (lastSavedState.screenIndex !== currentScreenIndex) {
    console.log(
      '[hasUnsavedChanges] Screen changed, hasChanges: true',
      'currentScreenIndex:',
      currentScreenIndex,
      'lastSavedState.screenIndex:',
      lastSavedState.screenIndex
    );
    return true;
  }

  const hasChanges = hasAssignmentsChanged(assignments, lastSavedState.assignments);
  console.log(
    '[hasUnsavedChanges] Checking assignments, hasChanges:',
    hasChanges,
    'currentAssignments.length:',
    assignments.length,
    'savedAssignments.length:',
    lastSavedState.assignments.length
  );
  return hasChanges;
}

/**
 * Determines if auto-save should be triggered
 * @param {string | null} currentTemplateId - Current template ID
 * @param {JsonFieldAssignment[]} assignments - Current assignments
 * @param {number} currentScreenIndex - Current screen index
 * @param {LastSavedState | null} lastSavedState - Last saved state
 * @returns {boolean} True if auto-save should be triggered
 */
export function shouldAutoSave(
  currentTemplateId: string | null,
  assignments: JsonFieldAssignment[],
  currentScreenIndex: number,
  lastSavedState: LastSavedState | null
): boolean {
  const hasTemplateId = !!currentTemplateId;
  const hasChanges = hasUnsavedChanges(assignments, currentScreenIndex, lastSavedState);
  const shouldSave = hasTemplateId && hasChanges;

  console.log('[shouldAutoSave] Debug:', {
    hasTemplateId,
    hasChanges,
    shouldSave,
    assignmentsLength: assignments.length,
    currentScreenIndex,
    lastSavedState: lastSavedState ? 'exists' : 'null',
  });

  return shouldSave;
}
