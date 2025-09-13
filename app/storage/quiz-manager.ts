import {
  createQuiz as createQuizUtil,
  deleteQuiz as deleteQuizUtil,
  getQuizzes as getAllQuizzesUtil,
  getQuizById,
  saveQuiz,
  type Quiz,
} from '../utils/localStorage.utils';
import { ScreenManager } from './screen-manager';

/**
 * Quiz Manager
 *
 * Centralized quiz management operations.
 * Provides high-level quiz operations with screen management integration.
 *
 * @module QuizManager
 */
export class QuizManager {
  /**
   * Creates a new quiz with initial screen
   * @param name - Quiz name
   * @param brand - Quiz brand
   * @param description - Optional description
   * @param totalScreens - Number of screens to create
   * @returns Quiz ID
   */
  static createQuiz(
    name: string,
    brand: string = 'Custom',
    description?: string,
    totalScreens: number = 1
  ): string {
    try {
      const quiz = createQuizUtil(name, brand, description);
      const quizId = quiz.id;

      // Create initial screens
      for (let i = 0; i < totalScreens; i++) {
        ScreenManager.createScreen(quizId, i);
      }

      console.log(`[QuizManager] Created quiz "${name}" with ${totalScreens} screens`);
      return quizId;
    } catch (error) {
      console.error('[QuizManager] Error creating quiz:', error);
      throw error;
    }
  }

  /**
   * Gets a quiz by ID
   * @param quizId - Quiz ID
   * @returns Quiz data or null
   */
  static getQuiz(quizId: string): Quiz | null {
    try {
      return getQuizById(quizId);
    } catch (error) {
      console.error(`[QuizManager] Error getting quiz ${quizId}:`, error);
      return null;
    }
  }

  /**
   * Gets all quizzes
   * @returns Array of quizzes
   */
  static getAllQuizzes(): Quiz[] {
    try {
      return getAllQuizzesUtil();
    } catch (error) {
      console.error('[QuizManager] Error getting all quizzes:', error);
      return [];
    }
  }

  /**
   * Updates quiz metadata
   * @param quizId - Quiz ID
   * @param updates - Partial quiz data to update
   * @returns Success status
   */
  static updateQuiz(
    quizId: string,
    updates: Partial<{
      name: string;
      brand: string;
      description: string;
    }>
  ): boolean {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) return false;

      const updatedQuiz: Quiz = {
        ...quiz,
        ...updates,
      };

      saveQuiz(updatedQuiz);
      console.log(`[QuizManager] Updated quiz ${quizId}`);
      return true;
    } catch (error) {
      console.error(`[QuizManager] Error updating quiz ${quizId}:`, error);
      return false;
    }
  }

  /**
   * Deletes a quiz and all its screens
   * @param quizId - Quiz ID
   * @returns Success status
   */
  static deleteQuiz(quizId: string): boolean {
    try {
      const success = deleteQuizUtil(quizId);
      if (success) {
        console.log(`[QuizManager] Deleted quiz ${quizId}`);
      }
      return success;
    } catch (error) {
      console.error(`[QuizManager] Error deleting quiz ${quizId}:`, error);
      return false;
    }
  }

  /**
   * Duplicates a quiz with all its screens
   * @param quizId - Source quiz ID
   * @param newName - Name for the duplicated quiz
   * @returns New quiz ID or null if failed
   */
  static duplicateQuiz(quizId: string, newName: string): string | null {
    try {
      const sourceQuiz = getQuizById(quizId);
      if (!sourceQuiz) return null;

      // Create new quiz
      const newQuiz = createQuizUtil(newName, sourceQuiz.brand, sourceQuiz.description);
      const newQuizId = newQuiz.id;

      // Copy all screens
      const sourceScreens = ScreenManager.getAllScreens(quizId);
      sourceScreens.forEach(screen => {
        ScreenManager.saveScreen(newQuizId, screen.screenIndex, {
          containers: screen.containers,
          styles: screen.styles,
          name: screen.name,
        });
      });

      console.log(`[QuizManager] Duplicated quiz ${quizId} to ${newQuizId}`);
      return newQuizId;
    } catch (error) {
      console.error(`[QuizManager] Error duplicating quiz ${quizId}:`, error);
      return null;
    }
  }

  /**
   * Gets quiz statistics
   * @param quizId - Quiz ID
   * @returns Quiz statistics
   */
  static getQuizStats(quizId: string): {
    totalScreens: number;
    totalContainers: number;
    totalAssignments: number;
    lastUpdated: number;
  } | null {
    try {
      const quiz = getQuizById(quizId);
      if (!quiz) return null;

      const screens = ScreenManager.getAllScreens(quizId);
      let totalContainers = 0;
      let totalAssignments = 0;
      let lastUpdated = quiz.createdAt;

      screens.forEach(screen => {
        totalContainers += screen.containers.length;

        // Count assignments from containers
        screen.containers.forEach(container => {
          if (container.assignedField) {
            totalAssignments++;
          }
        });

        if (screen.updatedAt > lastUpdated) {
          lastUpdated = screen.updatedAt;
        }
      });

      return {
        totalScreens: screens.length,
        totalContainers,
        totalAssignments,
        lastUpdated,
      };
    } catch (error) {
      console.error(`[QuizManager] Error getting quiz stats for ${quizId}:`, error);
      return null;
    }
  }
}
