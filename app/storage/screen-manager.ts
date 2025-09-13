import type {
  JsonFieldAssignment,
  QuizContainer,
} from '../editor-template/core/types/core-editor.types';
import type {
  ScreenStyles,
  ScreenTemplate,
} from '../editor-template/core/types/screen-template.types';
import { generateUniqueId } from '../editor-template/core/utils/editor.utils';
import { getQuizById, saveQuiz } from '../utils/localStorage.utils';

/**
 * Centralized Screen Manager
 *
 * Single source of truth for all screen operations.
 * Replaces multiple scattered functions across different files.
 *
 * @module ScreenManager
 */
export class ScreenManager {
  /**
   * Saves screen data to a quiz
   * @param quizId - The quiz ID
   * @param screenIndex - The screen index to save
   * @param data - Screen data to save
   * @returns Success status
   */
  static saveScreen(
    quizId: string,
    screenIndex: number,
    data: {
      containers?: QuizContainer[];
      assignments?: JsonFieldAssignment[];
      styles?: ScreenStyles;
      name?: string;
    }
  ): boolean {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) {
        console.error(`[ScreenManager] Quiz ${quizId} not found`);
        return false;
      }

      const existingScreen = quiz.screens.find(s => s.screenIndex === screenIndex);

      const screenTemplate: ScreenTemplate = {
        screenIndex,
        name: data.name || `Screen ${screenIndex + 1}`,
        containers: data.containers || [],
        styles: data.styles || ({} as ScreenStyles),
        active: true,
        isCustomLayout: true,
        layoutSource: null,
        questionDataPath: `questions[${screenIndex}]`,
        createdAt: existingScreen?.createdAt || Date.now(),
        updatedAt: Date.now(),
      };

      // Update or add screen
      const screenIndex_inArray = quiz.screens.findIndex(s => s.screenIndex === screenIndex);
      if (screenIndex_inArray >= 0) {
        quiz.screens[screenIndex_inArray] = screenTemplate;
      } else {
        quiz.screens.push(screenTemplate);
      }

      saveQuiz(quiz);
      console.log(`[ScreenManager] Saved screen ${screenIndex + 1} to quiz ${quizId}`);
      return true;
    } catch (error) {
      console.error(`[ScreenManager] Error saving screen ${screenIndex + 1}:`, error);
      return false;
    }
  }

  /**
   * Loads screen data from a quiz
   * @param quizId - The quiz ID
   * @param screenIndex - The screen index to load
   * @returns Screen data or null if not found
   */
  static loadScreen(
    quizId: string,
    screenIndex: number
  ): {
    containers: QuizContainer[];
    assignments: JsonFieldAssignment[];
    screen: ScreenTemplate;
  } | null {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) return null;

      const screen = quiz.screens.find(s => s.screenIndex === screenIndex);
      if (!screen) return null;

      // Extract assignments from containers
      const assignments: JsonFieldAssignment[] = [];
      screen.containers.forEach(container => {
        if (container.assignedField && container.assignedFieldType) {
          assignments.push({
            containerId: container.id,
            fieldPath: container.assignedFieldType,
            fieldValue: container.assignedField.value,
            fieldStyles: container.assignedField.fieldStyles || {},
          });
        }
      });

      return {
        containers: screen.containers || [],
        assignments: assignments,
        screen: screen,
      };
    } catch (error) {
      console.error(`[ScreenManager] Error loading screen ${screenIndex + 1}:`, error);
      return null;
    }
  }

  /**
   * Updates specific properties of a screen
   * @param quizId - The quiz ID
   * @param screenIndex - The screen index to update
   * @param updates - Partial screen data to update
   * @returns Success status
   */
  static updateScreen(
    quizId: string,
    screenIndex: number,
    updates: Partial<{
      containers: QuizContainer[];
      assignments: JsonFieldAssignment[];
      styles: ScreenStyles;
      name: string;
    }>
  ): boolean {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) return false;

      const screenIndex_inArray = quiz.screens.findIndex(s => s.screenIndex === screenIndex);
      if (screenIndex_inArray < 0) return false;

      const currentScreen = quiz.screens[screenIndex_inArray];
      const updatedScreen: ScreenTemplate = {
        ...currentScreen,
        containers: updates.containers || currentScreen.containers,
        styles: updates.styles || currentScreen.styles,
        name: updates.name || currentScreen.name,
        updatedAt: Date.now(),
      };

      quiz.screens[screenIndex_inArray] = updatedScreen;
      saveQuiz(quiz);

      console.log(`[ScreenManager] Updated screen ${screenIndex + 1}`);
      return true;
    } catch (error) {
      console.error(`[ScreenManager] Error updating screen ${screenIndex + 1}:`, error);
      return false;
    }
  }

  /**
   * Navigates from one screen to another (saves current, loads target)
   * @param quizId - The quiz ID
   * @param fromIndex - Current screen index
   * @param toIndex - Target screen index
   * @param currentData - Current screen data to save
   * @returns Success status
   */
  static navigateToScreen(
    quizId: string,
    fromIndex: number,
    toIndex: number,
    currentData: {
      containers: QuizContainer[];
      assignments: JsonFieldAssignment[];
    }
  ): boolean {
    try {
      // Save current screen data
      if (fromIndex !== toIndex) {
        const saveSuccess = this.saveScreen(quizId, fromIndex, currentData);
        if (!saveSuccess) {
          console.warn(`[ScreenManager] Failed to save current screen ${fromIndex + 1}`);
        }
      }

      // Load target screen data
      const targetScreen = this.loadScreen(quizId, toIndex);
      if (!targetScreen) {
        console.warn(`[ScreenManager] Target screen ${toIndex + 1} not found`);
        return false;
      }

      console.log(`[ScreenManager] Navigated from screen ${fromIndex + 1} to ${toIndex + 1}`);
      return true;
    } catch (error) {
      console.error(
        `[ScreenManager] Error navigating from screen ${fromIndex + 1} to ${toIndex + 1}:`,
        error
      );
      return false;
    }
  }

  /**
   * Navigates to the next screen
   * @param quizId - The quiz ID
   * @param currentIndex - Current screen index
   * @param totalScreens - Total number of screens
   * @param currentData - Current screen data to save
   * @returns Success status
   */
  static nextScreen(
    quizId: string,
    currentIndex: number,
    totalScreens: number,
    currentData: {
      containers: QuizContainer[];
      assignments: JsonFieldAssignment[];
    }
  ): boolean {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalScreens) {
      console.warn(`[ScreenManager] Cannot go to next screen, already at last screen`);
      return false;
    }

    return this.navigateToScreen(quizId, currentIndex, nextIndex, currentData);
  }

  /**
   * Navigates to the previous screen
   * @param quizId - The quiz ID
   * @param currentIndex - Current screen index
   * @param currentData - Current screen data to save
   * @returns Success status
   */
  static previousScreen(
    quizId: string,
    currentIndex: number,
    currentData: {
      containers: QuizContainer[];
      assignments: JsonFieldAssignment[];
    }
  ): boolean {
    const prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      console.warn(`[ScreenManager] Cannot go to previous screen, already at first screen`);
      return false;
    }

    return this.navigateToScreen(quizId, currentIndex, prevIndex, currentData);
  }

  /**
   * Copies layout from one screen to another
   * @param quizId - The quiz ID
   * @param fromIndex - Source screen index
   * @param toIndex - Target screen index
   * @returns Success status
   */
  static copyLayout(quizId: string, fromIndex: number, toIndex: number): boolean {
    try {
      const sourceScreen = this.loadScreen(quizId, fromIndex);
      if (!sourceScreen) {
        console.error(`[ScreenManager] Source screen ${fromIndex + 1} not found`);
        return false;
      }

      const success = this.saveScreen(quizId, toIndex, {
        containers: sourceScreen.containers,
        assignments: sourceScreen.assignments,
        styles: sourceScreen.screen.styles,
      });

      if (success) {
        console.log(`[ScreenManager] Copied layout from screen ${fromIndex + 1} to ${toIndex + 1}`);
      }

      return success;
    } catch (error) {
      console.error(`[ScreenManager] Error copying layout:`, error);
      return false;
    }
  }

  /**
   * Creates a new screen with default data
   * @param quizId - The quiz ID
   * @param screenIndex - The screen index to create
   * @param copyFromIndex - Optional screen index to copy from
   * @returns Success status
   */
  static createScreen(quizId: string, screenIndex: number, copyFromIndex?: number): boolean {
    try {
      let screenData = {
        containers: [] as QuizContainer[],
        assignments: [] as JsonFieldAssignment[],
        styles: {} as ScreenStyles,
        name: `Screen ${screenIndex + 1}`,
      };

      // If copying from another screen, load its data
      if (copyFromIndex !== undefined) {
        const sourceScreen = this.loadScreen(quizId, copyFromIndex);
        if (sourceScreen) {
          screenData = {
            containers: sourceScreen.containers.map(container => ({
              ...container,
              id: generateUniqueId('container', '_'), // Generate new IDs
            })),
            assignments: sourceScreen.assignments,
            styles: sourceScreen.screen.styles,
            name: `Screen ${screenIndex + 1}`,
          };
        }
      }

      return this.saveScreen(quizId, screenIndex, screenData);
    } catch (error) {
      console.error(`[ScreenManager] Error creating screen ${screenIndex + 1}:`, error);
      return false;
    }
  }

  /**
   * Gets all screens for a quiz
   * @param quizId - The quiz ID
   * @returns Array of screen templates
   */
  static getAllScreens(quizId: string): ScreenTemplate[] {
    try {
      const quiz = getQuizById(quizId);
      return quiz?.screens || [];
    } catch (error) {
      console.error(`[ScreenManager] Error getting all screens:`, error);
      return [];
    }
  }

  /**
   * Deletes a screen
   * @param quizId - The quiz ID
   * @param screenIndex - The screen index to delete
   * @returns Success status
   */
  static deleteScreen(quizId: string, screenIndex: number): boolean {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) return false;

      quiz.screens = quiz.screens.filter(s => s.screenIndex !== screenIndex);
      saveQuiz(quiz);

      console.log(`[ScreenManager] Deleted screen ${screenIndex + 1}`);
      return true;
    } catch (error) {
      console.error(`[ScreenManager] Error deleting screen ${screenIndex + 1}:`, error);
      return false;
    }
  }
}
