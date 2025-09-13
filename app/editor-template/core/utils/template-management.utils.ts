/**
 * Template Management Utility Functions
 * Contains utility functions for template and screen management operations
 */

import { ScreenManager } from '../../../storage';
import {
  createQuiz,
  getQuizById,
  getUploadedJsonFromStorage,
  saveGlobalComponentsToQuiz,
  saveQuiz,
} from '../../../utils/localStorage.utils';
import {
  NAVIGATION_LIMITS,
  TEMPLATE_CREATION_DEFAULTS,
} from '../constants/field-assignment.constants';
import type { JsonFieldAssignment, QuizContainer } from '../types/core-editor.types';
import type { GlobalComponent, ScreenTemplate } from '../types/screen-template.types';
import { filterAssignmentsForScreen } from './field-assignment.utils';

/**
 * Creates a new quiz template
 * @param {string} title - The quiz title
 * @param {string} brand - The quiz brand (defaults to 'Custom')
 * @param {string} description - Optional quiz description
 * @returns {string} The created quiz ID
 */
export function createNewTemplate(
  title: string,
  brand: string = TEMPLATE_CREATION_DEFAULTS.DEFAULT_BRAND,
  description?: string
): string {
  const quiz = createQuiz(title, brand, description);

  // Check for uploaded JSON data to detect number of questions
  const uploadedJsonData = getUploadedJsonFromStorage();
  if (
    uploadedJsonData?.content &&
    typeof uploadedJsonData.content === 'object' &&
    uploadedJsonData.content !== null &&
    'questions' in uploadedJsonData.content &&
    Array.isArray((uploadedJsonData.content as { questions: unknown[] }).questions)
  ) {
    const detectedScreens = (uploadedJsonData.content as { questions: unknown[] }).questions.length;
    quiz.layout.totalScreens = detectedScreens;
    console.log(
      `[Template Create] Setting totalScreens to ${detectedScreens} based on uploaded JSON data`
    );
  }

  saveQuiz(quiz);
  return quiz.id;
}

/**
 * Gets the current screen template data
 * @param {string | null} currentTemplateId - Current template ID
 * @param {number} currentScreenIndex - Current screen index
 * @returns {ScreenTemplate | null} The current screen template or null
 */
export function getCurrentScreenTemplate(
  currentTemplateId: string | null,
  currentScreenIndex: number
): ScreenTemplate | null {
  if (!currentTemplateId) {
    return null;
  }

  const quiz = getQuizById(currentTemplateId);
  if (!quiz) {
    return null;
  }

  return (
    quiz.screens.find((screen: ScreenTemplate) => screen.screenIndex === currentScreenIndex) || null
  );
}

/**
 * Gets global components for the current quiz
 * @param {string | null} currentTemplateId - Current template ID
 * @returns {GlobalComponent[]} Array of global components
 */
export function getCurrentGlobalComponents(currentTemplateId: string | null): GlobalComponent[] {
  if (!currentTemplateId) {
    return [];
  }

  const quiz = getQuizById(currentTemplateId);
  return quiz?.layout.globalComponents || [];
}

/**
 * Saves global components for the current quiz
 * @param {string} currentTemplateId - Current template ID
 * @param {GlobalComponent[]} components - The global components to save
 */
export function saveCurrentGlobalComponents(
  currentTemplateId: string,
  components: GlobalComponent[]
): void {
  if (!currentTemplateId) {
    return;
  }

  saveGlobalComponentsToQuiz(currentTemplateId, components);
}

/**
 * Saves the current screen to the quiz
 * @param {string | null} currentTemplateId - Current template ID
 * @param {number} currentScreenIndex - Current screen index
 * @param {JsonFieldAssignment[]} assignments - Current assignments
 * @param {string} templateId - Optional template ID to save to
 * @param {QuizContainer[]} containers - Containers for the screen
 * @returns {object | null} Last saved state object or null if failed
 */
export function saveCurrentScreen(
  currentTemplateId: string | null,
  currentScreenIndex: number,
  assignments: JsonFieldAssignment[],
  templateId?: string,
  containers: QuizContainer[] = []
): { assignments: JsonFieldAssignment[]; screenIndex: number; timestamp: number } | null {
  const targetTemplateId = templateId || currentTemplateId;
  if (!targetTemplateId) {
    return null;
  }

  const screenAssignments = filterAssignmentsForScreen(assignments, currentScreenIndex);

  // Use ScreenManager to save the screen
  const success = ScreenManager.saveScreen(targetTemplateId, currentScreenIndex, {
    containers: containers,
    assignments: screenAssignments,
  });

  if (!success) {
    return null;
  }

  return {
    assignments: screenAssignments, // Return only current screen assignments, not all assignments
    screenIndex: currentScreenIndex,
    timestamp: Date.now(),
  };
}

/**
 * Loads a screen template
 * @param {string} templateId - The template ID to load
 * @param {number} screenIndex - The screen index to load
 * @returns {object | null} Screen data or null if not found
 */
export function loadScreenTemplate(
  templateId: string,
  screenIndex: number
): { assignments: JsonFieldAssignment[]; screenIndex: number; timestamp: number } | null {
  const template = getQuizById(templateId);
  if (!template) {
    return null;
  }

  const screenTemplate = template.screens.find(
    (screen: ScreenTemplate) => screen.screenIndex === screenIndex
  );
  if (!screenTemplate) {
    return null;
  }

  return {
    assignments: [
      ...screenTemplate.containers.map(
        container =>
          ({
            fieldPath: container.assignedField?.path || '',
            fieldValue: container.assignedField?.value || '',
            containerId: container.id,
            fieldStyles: container.assignedField?.fieldStyles || {},
            progressBarStyles: container.assignedField?.progressBarStyles || {},
            buttonStyles: container.assignedField?.buttonStyles || {},
            logoStyles: container.assignedField?.logoStyles || {},
            inputStyles: container.assignedField?.inputStyles || {},
            questionStyles: container.assignedField?.questionStyles || {},
          }) as JsonFieldAssignment
      ),
    ],
    screenIndex,
    timestamp: Date.now(),
  };
}

/**
 * Loads a multi-screen template
 * @param {string} templateId - The template ID to load
 * @returns {object | null} Template data or null if not found
 */
export function loadMultiScreenTemplate(templateId: string): {
  totalScreens: number;
  assignments: JsonFieldAssignment[];
  screenIndex: number;
  timestamp: number;
} | null {
  const template = getQuizById(templateId);
  if (!template) {
    return null;
  }

  const result = {
    totalScreens: template.layout.totalScreens,
    assignments: [] as JsonFieldAssignment[],
    screenIndex: NAVIGATION_LIMITS.FIRST_SCREEN_INDEX,
    timestamp: Date.now(),
  };

  if (template.screens.length > NAVIGATION_LIMITS.FIRST_SCREEN_INDEX) {
    const firstScreen = template.screens[NAVIGATION_LIMITS.FIRST_SCREEN_INDEX];
    result.assignments = [
      ...firstScreen.containers.map(
        container =>
          ({
            fieldPath: container.assignedField?.path || '',
            fieldValue: container.assignedField?.value || '',
            containerId: container.id,
            fieldStyles: container.assignedField?.fieldStyles || {},
            progressBarStyles: container.assignedField?.progressBarStyles || {},
            buttonStyles: container.assignedField?.buttonStyles || {},
            logoStyles: container.assignedField?.logoStyles || {},
            inputStyles: container.assignedField?.inputStyles || {},
            questionStyles: container.assignedField?.questionStyles || {},
          }) as JsonFieldAssignment
      ),
    ];
  }

  return result;
}

/**
 * Auto-creates missing screens for a quiz
 * @param {string} currentTemplateId - Current template ID
 * @param {number} totalScreens - Total screens needed
 */
export function autoCreateMissingScreens(currentTemplateId: string, totalScreens: number): void {
  const quiz = getQuizById(currentTemplateId);
  if (!quiz) {
    return;
  }

  const existingScreenCount = quiz.screens.length;
  const neededScreenCount = totalScreens;

  if (neededScreenCount > existingScreenCount) {
    for (let i = existingScreenCount; i < neededScreenCount; i++) {
      ScreenManager.createScreen(currentTemplateId, i);
    }
    console.log(
      `[AutoCreateScreens] Created ${neededScreenCount - existingScreenCount} new screens for ${neededScreenCount} total screens`
    );
  }
}

/**
 * Checks if a template should be auto-created
 * @param {boolean} isInitialized - Whether context is initialized
 * @param {string | null} currentTemplateId - Current template ID
 * @param {number} assignmentsLength - Number of current assignments
 * @returns {boolean} True if template should be auto-created
 */
export function shouldAutoCreateTemplate(
  isInitialized: boolean,
  currentTemplateId: string | null,
  assignmentsLength: number
): boolean {
  return (
    isInitialized && !currentTemplateId && assignmentsLength > NAVIGATION_LIMITS.FIRST_SCREEN_INDEX
  );
}

/**
 * Checks if screens should be auto-created
 * @param {boolean} isInitialized - Whether context is initialized
 * @param {string | null} currentTemplateId - Current template ID
 * @param {number} totalScreens - Total screens needed
 * @returns {boolean} True if screens should be auto-created
 */
export function shouldAutoCreateScreens(
  isInitialized: boolean,
  currentTemplateId: string | null,
  totalScreens: number
): boolean {
  return (
    isInitialized && !!currentTemplateId && totalScreens > NAVIGATION_LIMITS.FIRST_SCREEN_INDEX
  );
}
