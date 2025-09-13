/**
 * Field Assignment Operations Utility Functions
 * Contains utility functions for field assignment CRUD operations
 */

import type {
  ButtonStyles,
  InputStyles,
  JsonField,
  JsonFieldAssignment,
  LogoStyles,
  ProgressBarStyles,
  TextFieldStyles,
} from '../types/core-editor.types';
import { transformFieldPathForCurrentScreen } from './field-assignment.utils';

/**
 * Assigns a JSON field to a container, removing any existing assignments
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} containerId - The target container ID
 * @param {JsonField} field - The field to assign
 * @param {number} currentScreenIndex - Current screen index
 * @param {number} totalScreens - Total number of screens
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function assignFieldToContainer(
  currentAssignments: JsonFieldAssignment[],
  containerId: string,
  field: JsonField,
  currentScreenIndex: number,
  totalScreens: number
): JsonFieldAssignment[] {
  const filteredAssignments = currentAssignments.filter(
    assignment => assignment.containerId !== containerId && assignment.fieldPath !== field.path
  );

  // Transform field path to be screen-aware
  const screenAwarePath = transformFieldPathForCurrentScreen(
    field.path,
    currentScreenIndex,
    totalScreens
  );

  return [
    ...filteredAssignments,
    {
      fieldPath: screenAwarePath, // Use transformed path instead of field.path
      fieldValue: field.value,
      containerId,
    },
  ];
}

/**
 * Removes a field assignment from a specific container
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} containerId - The container ID
 * @param {string} fieldPath - The field path to remove
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function removeFieldFromContainer(
  currentAssignments: JsonFieldAssignment[],
  containerId: string,
  fieldPath: string
): JsonFieldAssignment[] {
  return currentAssignments.filter(
    assignment => !(assignment.containerId === containerId && assignment.fieldPath === fieldPath)
  );
}

/**
 * Checks if a field is assigned to any container
 * @param {JsonFieldAssignment[]} assignments - Assignments array to check
 * @param {string} fieldPath - The field path to check
 * @returns {boolean} True if field is assigned
 */
export function isFieldAssigned(assignments: JsonFieldAssignment[], fieldPath: string): boolean {
  return assignments.some(assignment => assignment.fieldPath === fieldPath);
}

/**
 * Gets the assignment details for a specific field
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {JsonFieldAssignment | undefined} The assignment or undefined
 */
export function getFieldAssignment(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): JsonFieldAssignment | undefined {
  return assignments.find(assignment => assignment.fieldPath === fieldPath);
}

/**
 * Updates the value of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {unknown} newValue - The new value for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateFieldValue(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  newValue: unknown
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath ? { ...assignment, fieldValue: newValue } : assignment
  );
}

/**
 * Updates the styles of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {Partial<TextFieldStyles>} styles - The new styles for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateFieldStyles(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  styles: Partial<TextFieldStyles>
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath
      ? {
          ...assignment,
          fieldStyles: { ...assignment.fieldStyles, ...styles },
        }
      : assignment
  );
}

/**
 * Gets the styles of a field assignment
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {TextFieldStyles | undefined} The field styles or undefined
 */
export function getFieldStyles(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): TextFieldStyles | undefined {
  const assignment = assignments.find(assignment => assignment.fieldPath === fieldPath);
  return assignment?.fieldStyles;
}

/**
 * Updates the progress bar styles of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {Partial<ProgressBarStyles>} styles - The new progress bar styles for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateProgressBarStyles(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  styles: Partial<ProgressBarStyles>
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath
      ? {
          ...assignment,
          progressBarStyles: {
            ...assignment.progressBarStyles,
            ...styles,
          },
        }
      : assignment
  );
}

/**
 * Gets the progress bar styles of a field assignment
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {ProgressBarStyles | undefined} The progress bar styles or undefined
 */
export function getProgressBarStyles(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): ProgressBarStyles | undefined {
  const assignment = assignments.find(assignment => assignment.fieldPath === fieldPath);
  return assignment?.progressBarStyles;
}

/**
 * Updates the button styles of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {Partial<ButtonStyles>} styles - The new button styles for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateButtonStyles(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  styles: Partial<ButtonStyles>
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath
      ? {
          ...assignment,
          buttonStyles: {
            ...assignment.buttonStyles,
            ...styles,
          },
        }
      : assignment
  );
}

/**
 * Gets the button styles of a field assignment
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {ButtonStyles | undefined} The button styles or undefined
 */
export function getButtonStyles(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): ButtonStyles | undefined {
  const assignment = assignments.find(assignment => assignment.fieldPath === fieldPath);
  return assignment?.buttonStyles;
}

/**
 * Updates the logo styles of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {Partial<LogoStyles>} styles - The new logo styles for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateLogoStyles(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  styles: Partial<LogoStyles>
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath
      ? {
          ...assignment,
          logoStyles: {
            ...assignment.logoStyles,
            ...styles,
          },
        }
      : assignment
  );
}

/**
 * Gets the logo styles of a field assignment
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {LogoStyles | undefined} The logo styles or undefined
 */
export function getLogoStyles(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): LogoStyles | undefined {
  const assignment = assignments.find(assignment => assignment.fieldPath === fieldPath);
  return assignment?.logoStyles;
}

/**
 * Updates the input styles of a field assignment
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments array
 * @param {string} fieldPath - The field path to update
 * @param {Partial<InputStyles>} styles - The new input styles for the field
 * @returns {JsonFieldAssignment[]} Updated assignments array
 */
export function updateInputStyles(
  currentAssignments: JsonFieldAssignment[],
  fieldPath: string,
  styles: Partial<InputStyles>
): JsonFieldAssignment[] {
  return currentAssignments.map(assignment =>
    assignment.fieldPath === fieldPath
      ? {
          ...assignment,
          inputStyles: {
            ...assignment.inputStyles,
            ...styles,
          },
        }
      : assignment
  );
}

/**
 * Gets the input styles of a field assignment
 * @param {JsonFieldAssignment[]} assignments - Assignments array to search
 * @param {string} fieldPath - The field path
 * @returns {InputStyles | undefined} The input styles or undefined
 */
export function getInputStyles(
  assignments: JsonFieldAssignment[],
  fieldPath: string
): InputStyles | undefined {
  const assignment = assignments.find(assignment => assignment.fieldPath === fieldPath);
  return assignment?.inputStyles;
}
