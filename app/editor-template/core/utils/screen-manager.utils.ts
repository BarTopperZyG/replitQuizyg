import { getQuizById, saveScreenToQuiz } from '../../../utils/localStorage.utils';
import type { QuizContainer } from '../types/core-editor.types';
import type { ScreenTemplate } from '../types/screen-template.types';

/**
 * Screen management utilities for handling multi-screen quizzes
 */

/**
 * Copies layout (containers and field assignments) from one screen to another
 * @param quizId - Quiz ID
 * @param fromScreenIndex - Source screen index
 * @param toScreenIndex - Target screen index
 * @returns Success status
 */
export function copyScreenLayout(
  quizId: string,
  fromScreenIndex: number,
  toScreenIndex: number
): boolean {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return false;

    const sourceScreen = quiz.screens.find(s => s.screenIndex === fromScreenIndex);
    const targetScreen = quiz.screens.find(s => s.screenIndex === toScreenIndex);

    if (!sourceScreen || !targetScreen) return false;

    // Copy layout but preserve screen-specific properties
    const updatedTargetScreen: ScreenTemplate = {
      ...targetScreen,
      containers: [...sourceScreen.containers], // Deep copy containers (with embedded field assignments)
      styles: { ...sourceScreen.styles }, // Copy styles
      layoutSource: fromScreenIndex,
      isCustomLayout: false, // This is now a shared layout
      updatedAt: Date.now(),
    };

    // Save the updated screen
    saveScreenToQuiz(quizId, updatedTargetScreen);

    console.log(
      `[Screen Manager] Copied layout from Screen ${fromScreenIndex + 1} to Screen ${toScreenIndex + 1}`
    );
    return true;
  } catch (error) {
    console.error('[Screen Manager] Error copying screen layout:', error);
    return false;
  }
}

/**
 * Copies layout from one screen to all other screens
 * @param quizId - Quiz ID
 * @param masterScreenIndex - Source screen index to copy from
 * @returns Number of screens updated
 */
export function copyLayoutToAllScreens(quizId: string, masterScreenIndex: number): number {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return 0;

    const masterScreen = quiz.screens.find(s => s.screenIndex === masterScreenIndex);
    if (!masterScreen) return 0;

    let updatedCount = 0;

    quiz.screens.forEach(screen => {
      if (screen.screenIndex !== masterScreenIndex) {
        const success = copyScreenLayout(quizId, masterScreenIndex, screen.screenIndex);
        if (success) updatedCount++;
      }
    });

    console.log(
      `[Screen Manager] Copied layout from Screen ${masterScreenIndex + 1} to ${updatedCount} other screens`
    );
    return updatedCount;
  } catch (error) {
    console.error('[Screen Manager] Error copying layout to all screens:', error);
    return 0;
  }
}

/**
 * Makes a screen use custom layout (breaks inheritance)
 * @param quizId - Quiz ID
 * @param screenIndex - Screen to make custom
 * @returns Success status
 */
export function makeScreenCustom(quizId: string, screenIndex: number): boolean {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return false;

    const screen = quiz.screens.find(s => s.screenIndex === screenIndex);
    if (!screen) return false;

    const updatedScreen: ScreenTemplate = {
      ...screen,
      layoutSource: null,
      isCustomLayout: true,
      updatedAt: Date.now(),
    };

    saveScreenToQuiz(quizId, updatedScreen);

    console.log(`[Screen Manager] Made Screen ${screenIndex + 1} use custom layout`);
    return true;
  } catch (error) {
    console.error('[Screen Manager] Error making screen custom:', error);
    return false;
  }
}

/**
 * Propagates layout changes from master screen to all shared screens
 * @param quizId - Quiz ID
 * @param masterScreenIndex - Screen that was updated
 * @returns Number of screens updated
 */
export function propagateLayoutChanges(quizId: string, masterScreenIndex: number): number {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return 0;

    // Find all screens that inherit from this master screen
    const sharedScreens = quiz.screens.filter(
      screen =>
        screen.layoutSource === masterScreenIndex &&
        !screen.isCustomLayout &&
        screen.screenIndex !== masterScreenIndex
    );

    let updatedCount = 0;

    sharedScreens.forEach(screen => {
      const success = copyScreenLayout(quizId, masterScreenIndex, screen.screenIndex);
      if (success) updatedCount++;
    });

    if (updatedCount > 0) {
      console.log(
        `[Screen Manager] Propagated changes from Screen ${masterScreenIndex + 1} to ${updatedCount} shared screens`
      );
    }

    return updatedCount;
  } catch (error) {
    console.error('[Screen Manager] Error propagating layout changes:', error);
    return 0;
  }
}

/**
 * Gets the current screen data for editing
 * @param quizId - Quiz ID
 * @param screenIndex - Screen index to load
 * @returns Screen data or null if not found
 */
export function getCurrentScreenData(
  quizId: string,
  screenIndex: number
): {
  containers: QuizContainer[];
  screen: ScreenTemplate;
} | null {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return null;

    const screen = quiz.screens.find(s => s.screenIndex === screenIndex);
    if (!screen) return null;

    return {
      containers: screen.containers,
      screen: screen,
    };
  } catch (error) {
    console.error('[Screen Manager] Error getting current screen data:', error);
    return null;
  }
}

/**
 * Saves current screen data
 * @param quizId - Quiz ID
 * @param screenIndex - Screen index
 * @param containers - Updated containers with embedded field assignments
 * @param propagateIfMaster - Whether to propagate changes if this is a master screen
 * @returns Success status
 */
export function saveCurrentScreenData(
  quizId: string,
  screenIndex: number,
  containers: QuizContainer[],
  propagateIfMaster: boolean = true
): boolean {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return false;

    const screen = quiz.screens.find(s => s.screenIndex === screenIndex);
    if (!screen) return false;

    const updatedScreen: ScreenTemplate = {
      ...screen,
      containers: containers,
      updatedAt: Date.now(),
    };

    saveScreenToQuiz(quizId, updatedScreen);

    // If this is a master screen with shared layouts, propagate changes
    if (propagateIfMaster && screen.isCustomLayout) {
      propagateLayoutChanges(quizId, screenIndex);
    }

    return true;
  } catch (error) {
    console.error('[Screen Manager] Error saving current screen data:', error);
    return false;
  }
}

/**
 * Gets screen layout status information
 * @param quizId - Quiz ID
 * @param screenIndex - Screen index
 * @returns Layout status info
 */
export function getScreenLayoutStatus(
  quizId: string,
  screenIndex: number
): {
  isCustom: boolean;
  masterScreen: number | null;
  sharedScreens: number[];
} | null {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz || !quiz.screens) return null;

    const screen = quiz.screens.find(s => s.screenIndex === screenIndex);
    if (!screen) return null;

    // Find screens that share this screen's layout
    const sharedScreens = quiz.screens
      .filter(s => s.layoutSource === screenIndex && !s.isCustomLayout)
      .map(s => s.screenIndex);

    return {
      isCustom: screen.isCustomLayout,
      masterScreen: screen.layoutSource ?? null,
      sharedScreens: sharedScreens,
    };
  } catch (error) {
    console.error('[Screen Manager] Error getting screen layout status:', error);
    return null;
  }
}
