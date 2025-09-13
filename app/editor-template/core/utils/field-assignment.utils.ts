/**
 * Field Assignment Utility Functions
 * Contains utility functions for field assignment management
 */

import { getUploadedJsonFromStorage } from '../../../utils/localStorage.utils';
import { createScreenTemplate } from '../../../utils/templateStorage.utils';
import {
  DATA_PARSING,
  FIELD_PATH_PATTERNS,
  SCREEN_TEMPLATE_DEFAULTS,
} from '../constants/field-assignment.constants';
import type {
  ContainerField,
  JsonFieldAssignment,
  QuizContainer,
} from '../types/core-editor.types';
import type { ScreenTemplate } from '../types/screen-template.types';

/**
 * Transforms a field path to be screen-aware for multi-screen quizzes
 * @param {string} fieldPath - Original field path
 * @param {number} currentScreenIndex - Current screen index
 * @param {number} totalScreens - Total number of screens
 * @returns {string} Screen-aware field path
 */
export function transformFieldPathForCurrentScreen(
  fieldPath: string,
  currentScreenIndex: number,
  totalScreens: number
): string {
  if (fieldPath.startsWith(FIELD_PATH_PATTERNS.QUESTIONS_PREFIX)) {
    return fieldPath;
  }

  if (totalScreens > 1) {
    return `${FIELD_PATH_PATTERNS.QUESTIONS_PREFIX}${currentScreenIndex}]${FIELD_PATH_PATTERNS.PATH_SEPARATOR}${fieldPath}`;
  }

  return fieldPath;
}

/**
 * Converts a field assignment to a JsonField object with screen-aware path transformation
 * @param {JsonFieldAssignment} assignment - The assignment to convert
 * @param {number} currentScreenIndex - Current screen index
 * @param {number} totalScreens - Total number of screens
 * @returns {JsonField} The converted JSON field
 */
export function assignmentToJsonField(
  assignment: JsonFieldAssignment,
  currentScreenIndex: number,
  totalScreens: number
): { path: string; value: unknown; displayName: string } {
  return {
    path: transformFieldPathForCurrentScreen(
      assignment.fieldPath,
      currentScreenIndex,
      totalScreens
    ),
    value: assignment.fieldValue,
    displayName: assignment.fieldPath,
  };
}

/**
 * Extracts field value from JSON data using a field path
 * @param {unknown} data - The JSON data object
 * @param {string} fieldPath - The field path (e.g., "questions[0].title" or "title")
 * @returns {unknown} The field value or undefined if not found
 */
export function getValueFromJsonData(data: unknown, fieldPath: string): unknown {
  if (!data || typeof data !== DATA_PARSING.OBJECT_TYPE) {
    return undefined;
  }

  try {
    const path = fieldPath.split(FIELD_PATH_PATTERNS.PATH_SEPARATOR);
    let current = data as Record<string, unknown>;

    for (const segment of path) {
      if (
        segment.includes(FIELD_PATH_PATTERNS.BRACKET_OPEN) &&
        segment.includes(FIELD_PATH_PATTERNS.BRACKET_CLOSE)
      ) {
        const [key, indexStr] = segment.split(FIELD_PATH_PATTERNS.BRACKET_OPEN);
        const index = parseInt(
          indexStr.replace(FIELD_PATH_PATTERNS.BRACKET_CLOSE, ''),
          DATA_PARSING.PARSE_INT_RADIX
        );

        if (key && current[key] && Array.isArray(current[key])) {
          current = (current[key] as unknown[])[index] as Record<string, unknown>;
        } else {
          return undefined;
        }
      } else {
        if (current && typeof current === DATA_PARSING.OBJECT_TYPE && segment in current) {
          current = current[segment] as Record<string, unknown>;
        } else {
          return undefined;
        }
      }
    }

    return current;
  } catch {
    return undefined;
  }
}

/**
 * Creates a screen template with the provided data
 * @param {number} screenIndex - Screen index
 * @param {QuizContainer[]} containers - Containers for the screen
 * @param {JsonFieldAssignment[]} assignments - Field assignments for the screen
 * @returns {ScreenTemplate} The created screen template
 */
export function createScreenTemplateWithDefaults(
  screenIndex: number,
  containers: QuizContainer[],
  assignments: JsonFieldAssignment[]
): ScreenTemplate {
  // Attach field assignments to containers
  const containersWithFields = attachFieldAssignmentsToContainers(containers, assignments);

  return createScreenTemplate(
    screenIndex,
    `${SCREEN_TEMPLATE_DEFAULTS.QUESTION_TITLE_TEMPLATE} ${screenIndex + 1}`,
    containersWithFields,
    { backgroundColor: SCREEN_TEMPLATE_DEFAULTS.BACKGROUND_COLOR }
  );
}

/**
 * Updates field assignments for a specific screen with data from uploaded JSON
 * @param {JsonFieldAssignment[]} assignments - Current assignments
 * @param {number} newScreenIndex - New screen index
 * @param {number} totalScreens - Total number of screens
 * @returns {JsonFieldAssignment[]} Updated assignments
 */
export function updateAssignmentsForScreen(
  assignments: JsonFieldAssignment[],
  newScreenIndex: number,
  totalScreens: number
): JsonFieldAssignment[] {
  const uploadedJsonData = getUploadedJsonFromStorage();

  return assignments.map(assignment => {
    let updatedFieldPath = assignment.fieldPath;

    if (assignment.fieldPath.startsWith(FIELD_PATH_PATTERNS.QUESTIONS_PREFIX)) {
      const questionMatch = assignment.fieldPath.match(/^questions\[\d+\]\.(.+)$/);
      if (questionMatch) {
        const baseFieldPath = questionMatch[1];
        updatedFieldPath =
          totalScreens > 1
            ? `${FIELD_PATH_PATTERNS.QUESTIONS_PREFIX}${newScreenIndex}]${FIELD_PATH_PATTERNS.PATH_SEPARATOR}${baseFieldPath}`
            : baseFieldPath;
      }
    } else {
      updatedFieldPath =
        totalScreens > 1
          ? `${FIELD_PATH_PATTERNS.QUESTIONS_PREFIX}${newScreenIndex}]${FIELD_PATH_PATTERNS.PATH_SEPARATOR}${assignment.fieldPath}`
          : assignment.fieldPath;
    }

    let fieldValue = assignment.fieldValue;
    if (uploadedJsonData?.content) {
      const extractedValue = getValueFromJsonData(uploadedJsonData.content, updatedFieldPath);
      if (extractedValue !== undefined) {
        fieldValue = extractedValue;
      }
    }

    if (assignment.fieldPath.includes(FIELD_PATH_PATTERNS.SCREEN_CONTAINER_ID)) {
      const currentScreenData = getValueFromJsonData(
        uploadedJsonData?.content,
        `${FIELD_PATH_PATTERNS.QUESTIONS_PREFIX}${newScreenIndex}]`
      );
      if (
        currentScreenData &&
        typeof currentScreenData === DATA_PARSING.OBJECT_TYPE &&
        currentScreenData !== null &&
        FIELD_PATH_PATTERNS.SCREEN_CONTAINER_ID in (currentScreenData as Record<string, unknown>)
      ) {
        fieldValue = (currentScreenData as Record<string, unknown>)[
          FIELD_PATH_PATTERNS.SCREEN_CONTAINER_ID
        ];
      }
    }

    return {
      ...assignment,
      fieldPath: updatedFieldPath,
      fieldValue,
    };
  });
}

/**
 * Filters assignments for a specific screen
 * @param {JsonFieldAssignment[]} assignments - All assignments
 * @param {number} screenIndex - Screen index to filter for
 * @returns {JsonFieldAssignment[]} Filtered assignments for the screen
 */
export function filterAssignmentsForScreen(
  assignments: JsonFieldAssignment[],
  screenIndex: number
): JsonFieldAssignment[] {
  return assignments.filter(assignment => {
    // Include assignments that are already screen-specific for this screen
    if (assignment.fieldPath.startsWith(`${FIELD_PATH_PATTERNS.QUESTIONS_PREFIX}${screenIndex}]`)) {
      return true;
    }

    // Include assignments that don't have screen-specific prefixes (global assignments)
    if (!assignment.fieldPath.includes(FIELD_PATH_PATTERNS.QUESTIONS_PREFIX)) {
      return true;
    }

    // Exclude assignments that are screen-specific for other screens
    return false;
  });
}

/**
 * Calculates navigation bounds for screen navigation
 * @param {number} currentIndex - Current screen index
 * @param {number} totalScreens - Total number of screens
 * @returns {object} Navigation bounds
 */
export function calculateNavigationBounds(currentIndex: number, totalScreens: number) {
  return {
    nextIndex: Math.min(currentIndex + 1, totalScreens - 1),
    previousIndex: Math.max(currentIndex - 1, 0),
    canGoNext: currentIndex < totalScreens - 1,
    canGoPrevious: currentIndex > 0,
  };
}

/**
 * Checks if assignments have changed compared to a saved state
 * @param {JsonFieldAssignment[]} currentAssignments - Current assignments
 * @param {JsonFieldAssignment[]} savedAssignments - Saved assignments
 * @returns {boolean} True if assignments have changed
 */
export function hasAssignmentsChanged(
  currentAssignments: JsonFieldAssignment[],
  savedAssignments: JsonFieldAssignment[]
): boolean {
  if (currentAssignments.length !== savedAssignments.length) {
    return true;
  }

  return !currentAssignments.every((assignment, index) => {
    const savedAssignment = savedAssignments[index];
    return (
      savedAssignment &&
      savedAssignment.fieldPath === assignment.fieldPath &&
      savedAssignment.fieldValue === assignment.fieldValue &&
      savedAssignment.containerId === assignment.containerId
    );
  });
}

/**
 * Attaches field assignments to containers by embedding them in the assignedField property
 * @param containers - Array of containers
 * @param fieldAssignments - Array of field assignments
 * @returns Containers with embedded field assignments
 */
export function attachFieldAssignmentsToContainers(
  containers: QuizContainer[],
  fieldAssignments: JsonFieldAssignment[]
): QuizContainer[] {
  return containers.map(container => {
    // Find the field assignment for this container
    const fieldAssignment = fieldAssignments.find(fa => fa.containerId === container.id);

    if (fieldAssignment) {
      // Convert JsonFieldAssignment to ContainerField
      const assignedField: ContainerField = {
        path: fieldAssignment.fieldPath,
        value: fieldAssignment.fieldValue,
        displayName: fieldAssignment.fieldPath, // Use fieldPath as displayName for now
        fieldStyles: fieldAssignment.fieldStyles,
        progressBarStyles: fieldAssignment.progressBarStyles,
        buttonStyles: fieldAssignment.buttonStyles,
        logoStyles: fieldAssignment.logoStyles,
        inputStyles: fieldAssignment.inputStyles,
        questionStyles: fieldAssignment.questionStyles,
      };

      return {
        ...container,
        assignedField,
      };
    }

    return container;
  });
}

/**
 * Extracts field assignments from containers
 * @param containers - Array of containers with embedded field assignments
 * @returns Array of field assignments
 */
export function extractFieldAssignmentsFromContainers(
  containers: QuizContainer[]
): JsonFieldAssignment[] {
  return containers
    .filter(container => container.assignedField)
    .map(container => {
      const field = container.assignedField!;
      return {
        fieldPath: field.path,
        fieldValue: field.value,
        containerId: container.id,
        fieldStyles: field.fieldStyles,
        progressBarStyles: field.progressBarStyles,
        buttonStyles: field.buttonStyles,
        logoStyles: field.logoStyles,
        inputStyles: field.inputStyles,
        questionStyles: field.questionStyles,
      };
    });
}

/**
 * Loads field assignments into containers by looking up field types in the fieldAssignments array
 * @param containers - Array of containers with assignedFieldType
 * @param fieldAssignments - Array of field assignments to look up
 * @returns Containers with loaded field assignments
 */
export function loadFieldAssignmentsIntoContainers(
  containers: QuizContainer[],
  fieldAssignments: JsonFieldAssignment[]
): QuizContainer[] {
  return containers.map(container => {
    if (!container.assignedFieldType) {
      return container;
    }

    // Find the field assignment for this container's field type
    const fieldAssignment = fieldAssignments.find(
      fa => fa.fieldPath === container.assignedFieldType
    );

    if (fieldAssignment) {
      // Convert JsonFieldAssignment to ContainerField
      const assignedField: ContainerField = {
        path: fieldAssignment.fieldPath,
        value: fieldAssignment.fieldValue,
        displayName: fieldAssignment.fieldPath, // Use fieldPath as displayName for now
        fieldStyles: fieldAssignment.fieldStyles,
        progressBarStyles: fieldAssignment.progressBarStyles,
        buttonStyles: fieldAssignment.buttonStyles,
        logoStyles: fieldAssignment.logoStyles,
        inputStyles: fieldAssignment.inputStyles,
        questionStyles: fieldAssignment.questionStyles,
      };

      return {
        ...container,
        assignedField,
      };
    }

    return container;
  });
}

/**
 * Validates that each field type appears only once per screen
 * @param containers - Array of containers to validate
 * @returns Object with validation result and duplicate field types
 */
export function validateUniqueFieldTypes(containers: QuizContainer[]): {
  isValid: boolean;
  duplicates: string[];
} {
  const fieldTypes = containers
    .map(container => container.assignedFieldType)
    .filter(Boolean) as string[];

  const duplicates = fieldTypes.filter(
    (fieldType, index) => fieldTypes.indexOf(fieldType) !== index
  );

  return {
    isValid: duplicates.length === 0,
    duplicates: [...new Set(duplicates)],
  };
}
