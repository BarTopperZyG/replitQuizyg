/**
 * Consolidated Local Storage Utility Functions
 *
 * This module provides a centralized interface for all localStorage operations
 * in the application, ensuring consistency and preventing storage conflicts.
 * All storage operations should go through this utility.
 */

import {
  LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY,
  LOCAL_STORAGE_UPLOADED_JSON_KEY,
  LOCAL_STORAGE_UPLOAD_HISTORY_KEY,
  MAX_TEMPLATE_HISTORY_SIZE,
  MAX_UPLOAD_HISTORY_SIZE,
  QUIZZES_STORAGE_KEY,
} from '../dashboard/constants/dashboard.constants';
import type { UploadedFile } from '../dashboard/types/dashboard.types';
import type {
  JsonFieldAssignment,
  QuizContainer,
} from '../editor-template/core/types/core-editor.types';
import type {
  GlobalComponent,
  ScreenTemplate,
} from '../editor-template/core/types/screen-template.types';
import { showStorageError } from './notification.utils';

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * Quiz interface with per-screen structure
 */
export interface Quiz {
  /** Unique quiz identifier */
  id: string;
  /** Quiz name/title */
  name: string;
  /** Creation timestamp */
  createdAt: number;
  /** Brand/category */
  brand: string;
  /** Layout configuration (global across all screens) */
  layout: {
    /** Total number of screens */
    totalScreens: number;
    /** Global components that appear on every screen */
    globalComponents: GlobalComponent[];
    /** Global styling applied to all screens */
    globalStyles: {
      colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
      };
      typography: {
        fontFamily: string;
        baseFontSize: number;
        headingFontFamily: string;
      };
      spacing: {
        unit: number;
        scale: number;
      };
    };
  };
  /** Individual screen templates */
  screens: ScreenTemplate[];
  /** Optional description */
  description?: string;
}

// ============================================================================
// UPLOADED JSON STORAGE FUNCTIONS
// ============================================================================

/**
 * Saves uploaded JSON file data to local storage
 * @param file - The uploaded file to save
 */
export const saveUploadedJsonToStorage = (file: UploadedFile): void => {
  try {
    localStorage.setItem(LOCAL_STORAGE_UPLOADED_JSON_KEY, JSON.stringify(file));

    const history = getUploadHistory();
    const newHistoryEntry = {
      ...file,
      uploadedAt: Date.now(),
    };

    const updatedHistory = [newHistoryEntry, ...history.slice(0, MAX_UPLOAD_HISTORY_SIZE - 1)];
    localStorage.setItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    showStorageError('save uploaded JSON to local storage', error);
  }
};

/**
 * Retrieves the last uploaded JSON file from local storage
 * @returns The last uploaded file or null if none exists
 */
export const getUploadedJsonFromStorage = (): UploadedFile | null => {
  try {
    const storedData = localStorage.getItem(LOCAL_STORAGE_UPLOADED_JSON_KEY);
    return storedData ? JSON.parse(storedData) : null;
  } catch (error) {
    showStorageError('retrieve uploaded JSON from local storage', error);
    return null;
  }
};

/**
 * Retrieves the upload history from local storage
 * @returns Array of previously uploaded files
 */
export const getUploadHistory = (): (UploadedFile & { uploadedAt: number })[] => {
  try {
    const storedHistory = localStorage.getItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY);
    return storedHistory ? JSON.parse(storedHistory) : [];
  } catch (error) {
    showStorageError('retrieve upload history from local storage', error);
    return [];
  }
};

/**
 * Clears the uploaded JSON file from local storage
 */
export const clearUploadedJsonFromStorage = (): void => {
  try {
    localStorage.removeItem(LOCAL_STORAGE_UPLOADED_JSON_KEY);
  } catch (error) {
    showStorageError('clear uploaded JSON from local storage', error);
  }
};

/**
 * Clears the entire upload history from local storage
 */
export const clearUploadHistory = (): void => {
  try {
    localStorage.removeItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY);
  } catch (error) {
    showStorageError('clear upload history from local storage', error);
  }
};

// ============================================================================
// QUIZ STORAGE FUNCTIONS
// ============================================================================

/**
 * Saves a quiz to local storage
 * @param quiz - The quiz object to save
 */
export const saveQuiz = (quiz: Quiz): void => {
  try {
    const quizzes = getQuizzes();
    const existingIndex = quizzes.findIndex(q => q.id === quiz.id);

    let updatedQuizzes: Quiz[];
    if (existingIndex >= 0) {
      // Update existing quiz
      updatedQuizzes = [...quizzes];
      updatedQuizzes[existingIndex] = {
        ...quiz,
        createdAt: quiz.createdAt, // Keep original creation time
      };
    } else {
      // Add new quiz
      updatedQuizzes = [quiz, ...quizzes.slice(0, MAX_TEMPLATE_HISTORY_SIZE - 1)];
    }

    localStorage.setItem(QUIZZES_STORAGE_KEY, JSON.stringify(updatedQuizzes));
  } catch (error) {
    showStorageError('save quiz', error);
  }
};

/**
 * Retrieves all quizzes from local storage
 * @returns Array of Quiz objects
 */
export const getQuizzes = (): Quiz[] => {
  try {
    const storedQuizzes = localStorage.getItem(QUIZZES_STORAGE_KEY);
    if (!storedQuizzes) {
      return [];
    }

    const quizzes: Quiz[] = JSON.parse(storedQuizzes);
    return quizzes.sort((a, b) => b.createdAt - a.createdAt); // Newest first
  } catch (error) {
    showStorageError('retrieve quizzes', error);
    return [];
  }
};

/**
 * Retrieves a specific quiz by ID
 * @param quizId - The quiz ID to retrieve
 * @returns The quiz object or null if not found
 */
export const getQuizById = (quizId: string): Quiz | null => {
  try {
    const quizzes = getQuizzes();
    return quizzes.find(quiz => quiz.id === quizId) || null;
  } catch (error) {
    showStorageError('retrieve quiz by ID', error);
    return null;
  }
};

/**
 * Deletes a quiz
 * @param quizId - The quiz ID to delete
 * @returns True if deleted, false if not found
 */
export const deleteQuiz = (quizId: string): boolean => {
  try {
    const quizzes = getQuizzes();
    const filteredQuizzes = quizzes.filter(quiz => quiz.id !== quizId);

    if (filteredQuizzes.length === quizzes.length) {
      return false;
    }

    localStorage.setItem(QUIZZES_STORAGE_KEY, JSON.stringify(filteredQuizzes));
    return true;
  } catch (error) {
    showStorageError('delete quiz', error);
    return false;
  }
};

// ============================================================================
// CONTAINER TEMPLATE STORAGE FUNCTIONS (LEGACY - DEPRECATED)
// ============================================================================

/**
 * @deprecated Use Quiz storage functions instead
 * Legacy container template interface
 */
export interface ContainerTemplate {
  id: string;
  name: string;
  title: string;
  brand: string;
  containers: QuizContainer[];
  fieldAssignments?: JsonFieldAssignment[];
  createdAt: number;
  description?: string;
}

/**
 * @deprecated Use Quiz storage functions instead
 * Saves a container template to local storage
 */
export const saveContainerTemplate = (template: ContainerTemplate): void => {
  try {
    const templates = getContainerTemplates();
    const existingIndex = templates.findIndex(t => t.id === template.id);

    let updatedTemplates: ContainerTemplate[];
    if (existingIndex >= 0) {
      updatedTemplates = [...templates];
      updatedTemplates[existingIndex] = template;
    } else {
      updatedTemplates = [template, ...templates.slice(0, MAX_TEMPLATE_HISTORY_SIZE - 1)];
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(updatedTemplates));
  } catch (error) {
    showStorageError('save container template', error);
  }
};

/**
 * @deprecated Use Quiz storage functions instead
 * Retrieves all container templates from local storage
 */
export const getContainerTemplates = (): ContainerTemplate[] => {
  try {
    const storedTemplates = localStorage.getItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
    if (!storedTemplates) {
      return [];
    }

    const templates = JSON.parse(storedTemplates);
    return Array.isArray(templates) ? templates : [];
  } catch (error) {
    showStorageError('retrieve container templates', error);
    return [];
  }
};

/**
 * @deprecated Use Quiz storage functions instead
 * Retrieves a specific container template by ID
 */
export const getContainerTemplateById = (templateId: string): ContainerTemplate | null => {
  try {
    const templates = getContainerTemplates();
    return templates.find(template => template.id === templateId) || null;
  } catch (error) {
    showStorageError('retrieve container template by ID', error);
    return null;
  }
};

/**
 * @deprecated Use Quiz storage functions instead
 * Deletes a container template
 */
export const deleteContainerTemplate = (templateId: string): boolean => {
  try {
    const templates = getContainerTemplates();
    const filteredTemplates = templates.filter(template => template.id !== templateId);

    if (filteredTemplates.length === templates.length) {
      return false;
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(filteredTemplates));
    return true;
  } catch (error) {
    showStorageError('delete container template', error);
    return false;
  }
};

// ============================================================================
// CLEANUP FUNCTIONS
// ============================================================================

/**
 * Removes the old quizyg_templates storage key completely
 * This function should be called to clean up the old storage system
 */
export const removeOldTemplatesStorage = (): void => {
  try {
    localStorage.removeItem('quizyg_templates');
    localStorage.removeItem('user-templates');
  } catch (error) {
    showStorageError('remove old templates storage', error);
  }
};

/**
 * Initializes storage cleanup on app startup
 * This should be called when the app starts to clean up old storage keys
 */
export const initializeStorageCleanup = (): void => {
  try {
    // Remove old storage keys
    removeOldTemplatesStorage();
  } catch (error) {
    console.error('Failed to initialize cleanup:', error);
  }
};

/**
 * Clears all application data from local storage
 * Use with caution - this will remove all saved data
 */
export const clearAllApplicationData = (): void => {
  try {
    localStorage.removeItem(LOCAL_STORAGE_UPLOADED_JSON_KEY);
    localStorage.removeItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY);
    localStorage.removeItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
    localStorage.removeItem(QUIZZES_STORAGE_KEY);
    localStorage.removeItem('quizyg_templates'); // Old storage key
    localStorage.removeItem('user-templates'); // Legacy storage key
  } catch (error) {
    showStorageError('clear all application data', error);
  }
};

// ============================================================================
// QUIZ HELPER FUNCTIONS
// ============================================================================

/**
 * Creates a new quiz with default structure
 * @param name - Quiz name
 * @param brand - Quiz brand
 * @param description - Optional description
 * @returns New Quiz object
 */
export const createQuiz = (name: string, brand: string = 'Custom', description?: string): Quiz => {
  return {
    id: generateQuizId(),
    name,
    createdAt: Date.now(),
    brand,
    layout: {
      totalScreens: 1,
      globalComponents: [],
      globalStyles: {
        colors: {
          primary: '#007bff',
          secondary: '#6c757d',
          accent: '#28a745',
          background: '#ffffff',
          text: '#212529',
        },
        typography: {
          fontFamily: 'Arial, sans-serif',
          baseFontSize: 16,
          headingFontFamily: 'Arial, sans-serif',
        },
        spacing: {
          unit: 8,
          scale: 1.5,
        },
      },
    },
    screens: [],
    description,
  };
};

/**
 * Creates a screen template for a quiz
 * @param screenIndex - Screen index (0-based)
 * @param name - Screen name
 * @param containers - Screen containers
 * @param fieldAssignments - Screen field assignments
 * @param styles - Screen styles
 * @returns ScreenTemplate object
 */
export const createScreenTemplate = (
  screenIndex: number,
  name: string = `Screen ${screenIndex + 1}`,
  containers: QuizContainer[] = [],
  styles: { backgroundColor: string } = { backgroundColor: '#ffffff' }
): ScreenTemplate => {
  return {
    screenIndex,
    name,
    containers: containers.map(sanitizeContainerForJson),
    styles,
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    layoutSource: null,
    isCustomLayout: true,
    questionDataPath: `questions[${screenIndex}]`,
  };
};

/**
 * Saves a specific screen to a quiz
 * @param quizId - The quiz ID
 * @param screenTemplate - The screen template to save
 */
export const saveScreenToQuiz = (quizId: string, screenTemplate: ScreenTemplate): void => {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz) {
      throw new Error(`Quiz with ID ${quizId} not found`);
    }

    const updatedScreens = [...quiz.screens];
    const existingIndex = updatedScreens.findIndex(
      screen => screen.screenIndex === screenTemplate.screenIndex
    );

    if (existingIndex >= 0) {
      // Update existing screen
      updatedScreens[existingIndex] = {
        ...screenTemplate,
        updatedAt: Date.now(),
      };
    } else {
      // Add new screen
      updatedScreens.push({
        ...screenTemplate,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      updatedScreens.sort((a, b) => a.screenIndex - b.screenIndex);
    }

    const updatedQuiz: Quiz = {
      ...quiz,
      screens: updatedScreens,
      layout: {
        ...quiz.layout,
        totalScreens: Math.max(quiz.layout.totalScreens, screenTemplate.screenIndex + 1),
      },
    };

    saveQuiz(updatedQuiz);
  } catch (error) {
    showStorageError('save screen to quiz', error);
  }
};

/**
 * Saves global components to a quiz
 * @param quizId - The quiz ID
 * @param globalComponents - Array of global components
 */
export const saveGlobalComponentsToQuiz = (
  quizId: string,
  globalComponents: GlobalComponent[]
): void => {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz) {
      throw new Error(`Quiz with ID ${quizId} not found`);
    }

    const updatedQuiz: Quiz = {
      ...quiz,
      layout: {
        ...quiz.layout,
        globalComponents,
      },
    };

    saveQuiz(updatedQuiz);
  } catch (error) {
    showStorageError('save global components to quiz', error);
  }
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Generates a unique quiz ID
 * @returns Unique quiz ID
 */
const generateQuizId = (): string => {
  return `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Sanitizes container data to ensure pure JSON serializability
 * @param container - Container object to sanitize
 * @returns Clean, JSON-serializable container
 */
const sanitizeContainerForJson = (container: QuizContainer): QuizContainer => {
  return JSON.parse(
    JSON.stringify({
      id: container.id,
      type: container.type,
      position: {
        x: container.position.x,
        y: container.position.y,
        zIndex: container.position.zIndex || 1,
      },
      size: {
        width: container.size.width,
        height: container.size.height,
        widthUnit: container.size.widthUnit || '%',
        heightUnit: container.size.heightUnit || '%',
      },
      properties: container.properties || {},
      assignedFieldType: container.assignedFieldType,
      assignedField: container.assignedField,
    })
  );
};
