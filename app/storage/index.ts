/**
 * Storage Module
 *
 * Centralized storage management for the Quizyg application.
 * Provides organized access to all storage-related functionality.
 */

// Core Managers
export { QuizManager } from './quiz-manager';
export { ScreenManager } from './screen-manager';
export { TemplateManager } from './template-manager';

// Re-export basic storage utilities
export {
  clearUploadedJsonFromStorage,
  createQuiz,
  deleteQuiz,
  getQuizById,
  getQuizzes,
  getUploadedJsonFromStorage,
  saveQuiz,
  saveUploadedJsonToStorage,
  type Quiz,
} from '../utils/localStorage.utils';
