import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ScreenManager } from '../../../storage';
import { getUploadedJsonFromStorage } from '../../../utils/localStorage.utils';
import { DEFAULT_THEME_VALUES } from '../../theme/constants/styling-constants';
import type { ThemeStyles } from '../../theme/types/theme.types';
import { FIELD_ASSIGNMENT_CONTEXT_ERROR } from '../constants/editor-core.constants';
import {
  NAVIGATION_LIMITS,
  TEMPLATE_CREATION_DEFAULTS,
} from '../constants/field-assignment.constants';
import type {
  ButtonStyles,
  InputStyles,
  JsonField,
  JsonFieldAssignment,
  LogoStyles,
  ProgressBarStyles,
  QuizContainer,
  TextFieldStyles,
} from '../types/core-editor.types';
import type { GlobalComponent, ScreenTemplate } from '../types/screen-template.types';
import {
  assignFieldToContainer as assignFieldToContainerUtil,
  getButtonStyles as getButtonStylesUtil,
  getFieldAssignment as getFieldAssignmentUtil,
  getFieldStyles as getFieldStylesUtil,
  getInputStyles as getInputStylesUtil,
  getLogoStyles as getLogoStylesUtil,
  getProgressBarStyles as getProgressBarStylesUtil,
  isFieldAssigned as isFieldAssignedUtil,
  removeFieldFromContainer as removeFieldFromContainerUtil,
  updateButtonStyles as updateButtonStylesUtil,
  updateFieldStyles as updateFieldStylesUtil,
  updateFieldValue as updateFieldValueUtil,
  updateInputStyles as updateInputStylesUtil,
  updateLogoStyles as updateLogoStylesUtil,
  updateProgressBarStyles as updateProgressBarStylesUtil,
} from '../utils/field-assignment-operations.utils';
import {
  assignmentToJsonField,
  calculateNavigationBounds,
  updateAssignmentsForScreen,
} from '../utils/field-assignment.utils';
import { useEditorShortcuts } from '../utils/keyboard-shortcuts.utils';
import {
  autoCreateMissingScreens,
  createNewTemplate as createNewTemplateUtil,
  getCurrentGlobalComponents as getCurrentGlobalComponentsUtil,
  getCurrentScreenTemplate as getCurrentScreenTemplateUtil,
  loadMultiScreenTemplate as loadMultiScreenTemplateUtil,
  saveCurrentGlobalComponents as saveCurrentGlobalComponentsUtil,
  shouldAutoCreateScreens,
} from '../utils/template-management.utils';
import {
  getThemeStyles as getThemeStylesUtil,
  updateThemeStyles as updateThemeStylesUtil,
} from '../utils/theme-management.utils';
import {
  hasUnsavedChanges as hasUnsavedChangesUtil,
  shouldAutoSave,
  type LastSavedState,
} from '../utils/unsaved-changes.utils';

// Type for uploaded JSON content with questions
interface UploadedJsonContent {
  questions?: unknown[];
  [key: string]: unknown;
}

/**
 * Context type definition for field assignment management
 * @interface FieldAssignmentContextType
 */
interface FieldAssignmentContextType {
  assignments: JsonFieldAssignment[];
  /** Assign a JSON field to a container */
  assignFieldToContainer: (containerId: string, field: JsonField) => void;
  /** Remove a field assignment from a container */
  removeFieldFromContainer: (containerId: string, fieldPath: string) => void;
  /** Get all fields assigned to a specific container */
  getAssignedFields: (containerId: string) => JsonField[];
  /** Get the first field assigned to a container */
  getAssignedField: (containerId: string) => JsonField | undefined;
  /** Check if a field is already assigned to any container */
  isFieldAssigned: (fieldPath: string) => boolean;
  /** Get the assignment details for a specific field */
  getFieldAssignment: (fieldPath: string) => JsonFieldAssignment | undefined;
  /** Load assignments from template data */
  loadAssignments: (assignments: JsonFieldAssignment[]) => void;
  /** Whether preview mode is currently active */
  isPreviewMode: boolean;
  /** Enable or disable preview mode */
  setPreviewMode: (enabled: boolean) => void;
  /** Current screen index being viewed/edited */
  currentScreenIndex: number;
  /** Total number of screens available */
  totalScreens: number;
  /** Navigate to a specific screen */
  setCurrentScreenIndex: (index: number) => void;
  /** Navigate to next screen */
  nextScreen: () => void;
  /** Navigate to previous screen */
  previousScreen: () => void;
  /** Set the total number of screens */
  setTotalScreens: (count: number) => void;
  /** Current question index for navigation */
  currentQuestionIndex: number;
  /** Set current question index */
  setCurrentQuestionIndex: (index: number) => void;
  /** Navigate to a specific question and update screen accordingly */
  navigateToQuestion: (questionIndex: number) => void;
  /** Total number of questions */
  totalQuestions: number;
  /** Set total number of questions */
  setTotalQuestions: (count: number) => void;
  /** Update the value of a field assignment */
  updateFieldValue: (fieldPath: string, newValue: unknown) => void;
  /** Update the styles of a field assignment */
  updateFieldStyles: (fieldPath: string, styles: Partial<TextFieldStyles>) => void;
  /** Get the styles of a field assignment */
  getFieldStyles: (fieldPath: string) => TextFieldStyles | undefined;
  /** Update the progress bar styles of a field assignment */
  updateProgressBarStyles: (fieldPath: string, styles: Partial<ProgressBarStyles>) => void;
  /** Get the progress bar styles of a field assignment */
  getProgressBarStyles: (fieldPath: string) => ProgressBarStyles | undefined;
  /** Update the button styles of a field assignment */
  updateButtonStyles: (fieldPath: string, styles: Partial<ButtonStyles>) => void;
  /** Get the button styles of a field assignment */
  getButtonStyles: (fieldPath: string) => ButtonStyles | undefined;
  /** Update the logo styles of a field assignment */
  updateLogoStyles: (fieldPath: string, styles: Partial<LogoStyles>) => void;
  /** Get the logo styles of a field assignment */
  getLogoStyles: (fieldPath: string) => LogoStyles | undefined;
  /** Update the input styles of a field assignment */
  updateInputStyles: (fieldPath: string, styles: Partial<InputStyles>) => void;
  /** Get the input styles of a field assignment */
  getInputStyles: (fieldPath: string) => InputStyles | undefined;
  /** Global theme styles */
  themeStyles: ThemeStyles;
  /** Update theme styles */
  updateThemeStyles: (styles: Partial<ThemeStyles>) => void;
  /** Get theme styles */
  getThemeStyles: () => ThemeStyles;
  /** Load field assignments from a template */
  loadFieldAssignments: (assignments: JsonFieldAssignment[]) => void;
  /** Get all current field assignments for template saving */
  getAllFieldAssignments: () => JsonFieldAssignment[];
  /** Manually save current state */
  manualSave: () => void;
  /** Show keyboard shortcuts help */
  showKeyboardHelp: () => void;
  /** Current multi-screen template ID */
  currentTemplateId: string | null;
  /** Set current template ID */
  setCurrentTemplateId: (templateId: string | null) => void;
  /** Save current screen as template */
  saveCurrentScreen: (templateId?: string, containers?: QuizContainer[]) => void;
  /** Save all screens as template */
  saveAllScreens: (templateId?: string) => void;
  /** Load screen template */
  loadScreenTemplate: (templateId: string, screenIndex: number) => void;
  /** Load multi-screen template */
  loadMultiScreenTemplate: (templateId: string) => void;
  /** Switch to a specific screen */
  switchToScreen: (screenIndex: number) => void;
  /** Create new multi-screen template */
  createNewTemplate: (title: string, brand?: string, description?: string) => string;
  /** Get current screen template data */
  getCurrentScreenTemplate: () => ScreenTemplate | null;
  /** Get global components for current template */
  getCurrentGlobalComponents: () => GlobalComponent[];
  /** Save global components */
  saveCurrentGlobalComponents: (components: GlobalComponent[]) => void;
  /** Check if current screen has unsaved changes */
  hasUnsavedChanges: () => boolean;
  /** Auto-save current screen */
  autoSaveCurrentScreen: () => void;
  /** Whether the context is fully initialized */
  isInitialized: boolean;
}

/**
 * React context for field assignment management
 */
export const FieldAssignmentContext = createContext<FieldAssignmentContextType | undefined>(
  undefined
);

/**
 * Custom hook to access field assignment context
 *
 * Provides access to field assignment functionality including:
 * - Managing assignments between JSON fields and containers
 * - Preview mode toggling for testing assigned fields
 * - Local storage persistence of assignments
 * - Query functions for checking assignment status
 *
 * @hook
 * @returns {FieldAssignmentContextType} Field assignment context methods and state
 * @throws {Error} Throws error if used outside FieldAssignmentProvider
 *
 * @example
 * ```tsx
 * function ContainerEditor() {
 *   const {
 *     assignFieldToContainer,
 *     getAssignedField,
 *     isPreviewMode,
 *     setPreviewMode
 *   } = useFieldAssignment();
 *
 *   const handleFieldDrop = (field, containerId) => {
 *     assignFieldToContainer(containerId, field);
 *   };
 *
 *   return <div>...</div>;
 * }
 * ```
 */
export function useFieldAssignment() {
  const context = useContext(FieldAssignmentContext);
  if (!context) {
    throw new Error(FIELD_ASSIGNMENT_CONTEXT_ERROR);
  }

  // Return context with default values if not fully initialized
  if (!context.isInitialized) {
    return {
      ...context,
      assignments: [],
      currentScreenIndex: 0,
      totalScreens: 1,
      currentTemplateId: null,
      isPreviewMode: false,
    };
  }

  return context;
}

/**
 * Props for the FieldAssignmentProvider component
 * @interface FieldAssignmentProviderProps
 */
interface FieldAssignmentProviderProps {
  /** Child components that need access to field assignment context */
  children: React.ReactNode;
}

/**
 * Context provider for managing JSON field assignments to containers
 *
 * Provides comprehensive field assignment management including:
 * - Persistent storage of field-to-container assignments
 * - CRUD operations for field assignments
 * - Preview mode for testing assigned field rendering
 * - Automatic local storage synchronization
 * - Query methods for checking assignment status
 *
 * The provider automatically loads assignments from local storage on mount
 * and saves changes back to storage, providing seamless persistence across
 * editor sessions.
 *
 * @component
 * @param {FieldAssignmentProviderProps} props - The component props
 * @returns {JSX.Element} Context provider wrapping children
 *
 * @example
 * ```tsx
 * function App() {
 *   return (
 *     <FieldAssignmentProvider>
 *       <QuizEditor />
 *       <FieldAssignments />
 *     </FieldAssignmentProvider>
 *   );
 * }
 * ```
 */
export function FieldAssignmentProvider({ children }: FieldAssignmentProviderProps) {
  const [assignments, setAssignments] = useState<JsonFieldAssignment[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [themeStyles, setThemeStyles] = useState<ThemeStyles>(DEFAULT_THEME_VALUES);
  const [currentScreenIndex, setCurrentScreenIndex] = useState<number>(
    NAVIGATION_LIMITS.FIRST_SCREEN_INDEX
  );
  const [totalScreens, setTotalScreens] = useState<number>(NAVIGATION_LIMITS.MIN_SCREEN_COUNT);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    NAVIGATION_LIMITS.FIRST_SCREEN_INDEX
  );
  const [totalQuestions, setTotalQuestions] = useState<number>(NAVIGATION_LIMITS.MIN_SCREEN_COUNT);
  const [currentTemplateId, setCurrentTemplateId] = useState<string | null>(null);
  const [lastSavedState, setLastSavedState] = useState<LastSavedState | null>(null);

  useEffect(() => {
    setAssignments([]);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      // Field assignments are now stored within the Quiz structure
      // This will be saved to the current Quiz when needed
      // TODO: Implement Quiz-based field assignment persistence
    }
  }, [assignments, isInitialized]);

  /**
   * Synchronize currentQuestionIndex with currentScreenIndex
   */
  useEffect(() => {
    setCurrentQuestionIndex(currentScreenIndex);
  }, [currentScreenIndex]);

  /**
   * Assigns a JSON field to a container, removing any existing assignments
   * @param {string} containerId - The target container ID
   * @param {JsonField} field - The field to assign
   */
  const assignFieldToContainer = useCallback(
    (containerId: string, field: JsonField) => {
      setAssignments(prevAssignments =>
        assignFieldToContainerUtil(
          prevAssignments,
          containerId,
          field,
          currentScreenIndex,
          totalScreens
        )
      );
    },
    [currentScreenIndex, totalScreens]
  );

  /**
   * Removes a field assignment from a specific container
   * @param {string} containerId - The container ID
   * @param {string} fieldPath - The field path to remove
   */
  const removeFieldFromContainer = useCallback((containerId: string, fieldPath: string) => {
    setAssignments(prevAssignments =>
      removeFieldFromContainerUtil(prevAssignments, containerId, fieldPath)
    );
  }, []);

  /**
   * Gets all fields assigned to a specific container
   * @param {string} containerId - The container ID
   * @returns {JsonField[]} Array of assigned fields
   */
  const getAssignedFields = useCallback(
    (containerId: string): JsonField[] => {
      return assignments
        .filter(assignment => assignment.containerId === containerId)
        .map(assignment => assignmentToJsonField(assignment, currentScreenIndex, totalScreens));
    },
    [assignments, currentScreenIndex, totalScreens]
  );

  /**
   * Gets the first field assigned to a container
   * @param {string} containerId - The container ID
   * @returns {JsonField | undefined} The assigned field or undefined
   */
  const getAssignedField = useCallback(
    (containerId: string): JsonField | undefined => {
      const assignment = assignments.find(assignment => assignment.containerId === containerId);
      return assignment
        ? assignmentToJsonField(assignment, currentScreenIndex, totalScreens)
        : undefined;
    },
    [assignments, currentScreenIndex, totalScreens]
  );

  /**
   * Checks if a field is assigned to any container
   * @param {string} fieldPath - The field path to check
   * @returns {boolean} True if field is assigned
   */
  const isFieldAssigned = useCallback(
    (fieldPath: string): boolean => {
      return isFieldAssignedUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Gets the assignment details for a specific field
   * @param {string} fieldPath - The field path
   * @returns {JsonFieldAssignment | undefined} The assignment or undefined
   */
  const getFieldAssignment = useCallback(
    (fieldPath: string): JsonFieldAssignment | undefined => {
      return getFieldAssignmentUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the value of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {unknown} newValue - The new value for the field
   */
  const updateFieldValue = useCallback((fieldPath: string, newValue: unknown) => {
    setAssignments(prevAssignments => updateFieldValueUtil(prevAssignments, fieldPath, newValue));
  }, []);

  /**
   * Updates the styles of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {Partial<TextFieldStyles>} styles - The new styles for the field
   */
  const updateFieldStyles = useCallback((fieldPath: string, styles: Partial<TextFieldStyles>) => {
    setAssignments(prevAssignments => updateFieldStylesUtil(prevAssignments, fieldPath, styles));
  }, []);

  /**
   * Gets the styles of a field assignment
   * @param {string} fieldPath - The field path
   * @returns {TextFieldStyles | undefined} The field styles or undefined
   */
  const getFieldStyles = useCallback(
    (fieldPath: string): TextFieldStyles | undefined => {
      return getFieldStylesUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the progress bar styles of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {Partial<ProgressBarStyles>} styles - The new progress bar styles for the field
   */
  const updateProgressBarStyles = useCallback(
    (fieldPath: string, styles: Partial<ProgressBarStyles>) => {
      setAssignments(current => updateProgressBarStylesUtil(current, fieldPath, styles));
    },
    []
  );

  /**
   * Gets the progress bar styles of a field assignment
   * @param {string} fieldPath - The field path
   * @returns {ProgressBarStyles | undefined} The progress bar styles or undefined
   */
  const getProgressBarStyles = useCallback(
    (fieldPath: string): ProgressBarStyles | undefined => {
      return getProgressBarStylesUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the button styles of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {Partial<ButtonStyles>} styles - The new button styles for the field
   */
  const updateButtonStyles = useCallback((fieldPath: string, styles: Partial<ButtonStyles>) => {
    setAssignments(current => updateButtonStylesUtil(current, fieldPath, styles));
  }, []);

  /**
   * Gets the button styles of a field assignment
   * @param {string} fieldPath - The field path
   * @returns {ButtonStyles | undefined} The button styles or undefined
   */
  const getButtonStyles = useCallback(
    (fieldPath: string): ButtonStyles | undefined => {
      return getButtonStylesUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the logo styles of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {Partial<LogoStyles>} styles - The new logo styles for the field
   */
  const updateLogoStyles = useCallback((fieldPath: string, styles: Partial<LogoStyles>) => {
    setAssignments(current => updateLogoStylesUtil(current, fieldPath, styles));
  }, []);

  /**
   * Gets the logo styles of a field assignment
   * @param {string} fieldPath - The field path
   * @returns {LogoStyles | undefined} The logo styles or undefined
   */
  const getLogoStyles = useCallback(
    (fieldPath: string): LogoStyles | undefined => {
      return getLogoStylesUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the input styles of a field assignment
   * @param {string} fieldPath - The field path to update
   * @param {Partial<InputStyles>} styles - The new input styles for the field
   */
  const updateInputStyles = useCallback((fieldPath: string, styles: Partial<InputStyles>) => {
    setAssignments(current => updateInputStylesUtil(current, fieldPath, styles));
  }, []);

  /**
   * Gets the input styles of a field assignment
   * @param {string} fieldPath - The field path
   * @returns {InputStyles | undefined} The input styles or undefined
   */
  const getInputStyles = useCallback(
    (fieldPath: string): InputStyles | undefined => {
      return getInputStylesUtil(assignments, fieldPath);
    },
    [assignments]
  );

  /**
   * Updates the global theme styles
   * @param {Partial<ThemeStyles>} styles - The theme styles to update
   */
  const updateThemeStyles = useCallback((styles: Partial<ThemeStyles>) => {
    setThemeStyles(current => updateThemeStylesUtil(current, styles));
  }, []);

  /**
   * Gets the current theme styles
   * @returns {ThemeStyles} The current theme styles
   */
  const getThemeStyles = useCallback((): ThemeStyles => {
    return getThemeStylesUtil(themeStyles);
  }, [themeStyles]);

  /**
   * Load field assignments from a template
   * @param {JsonFieldAssignment[]} assignments - Field assignments to load
   */
  const loadFieldAssignments = useCallback((assignments: JsonFieldAssignment[]) => {
    setAssignments(assignments);
  }, []);

  /**
   * Get all current field assignments for template saving
   * @returns {JsonFieldAssignment[]} All current field assignments
   */
  const getAllFieldAssignments = useCallback(() => {
    return assignments;
  }, [assignments]);

  /**
   * Manually save current state to local storage
   */
  const manualSave = useCallback(() => {
    if (isInitialized) {
      // Field assignments are now stored within the Quiz structure
      // This will be saved to the current Quiz when needed
    }
  }, [assignments, isInitialized]);

  /**
   * Show keyboard shortcuts help modal
   */
  const showKeyboardHelp = useCallback(() => {}, []);

  /**
   * Creates a new quiz template
   * @param {string} title - The quiz title
   * @param {string} brand - The quiz brand (defaults to 'Custom')
   * @param {string} description - Optional quiz description
   * @returns {string} The created quiz ID
   */
  const createNewTemplate = useCallback(
    (
      title: string,
      brand: string = TEMPLATE_CREATION_DEFAULTS.DEFAULT_BRAND,
      description?: string
    ): string => {
      const quizId = createNewTemplateUtil(title, brand, description);
      setCurrentTemplateId(quizId);

      // Check for uploaded JSON data to detect number of questions
      const uploadedJsonData = getUploadedJsonFromStorage();
      if (
        uploadedJsonData?.content &&
        typeof uploadedJsonData.content === 'object' &&
        uploadedJsonData.content !== null &&
        'questions' in uploadedJsonData.content &&
        Array.isArray((uploadedJsonData.content as UploadedJsonContent).questions)
      ) {
        const detectedScreens = (uploadedJsonData.content as UploadedJsonContent).questions!.length;
        setTotalScreens(detectedScreens);
        console.log(
          `[Template Create] Detected ${detectedScreens} questions from uploaded JSON data`
        );
      }

      return quizId;
    },
    []
  );

  /**
   * Gets the current screen template data
   * @returns {ScreenTemplate | null} The current screen template or null
   */
  const getCurrentScreenTemplate = useCallback((): ScreenTemplate | null => {
    return getCurrentScreenTemplateUtil(currentTemplateId, currentScreenIndex);
  }, [currentTemplateId, currentScreenIndex]);

  /**
   * Gets global components for the current quiz
   * @returns {GlobalComponent[]} Array of global components
   */
  const getCurrentGlobalComponents = useCallback((): GlobalComponent[] => {
    return getCurrentGlobalComponentsUtil(currentTemplateId);
  }, [currentTemplateId]);

  /**
   * Saves global components for the current quiz
   * @param {GlobalComponent[]} components - The global components to save
   */
  const saveCurrentGlobalComponents = useCallback(
    (components: GlobalComponent[]) => {
      if (currentTemplateId) {
        saveCurrentGlobalComponentsUtil(currentTemplateId, components);
      }
    },
    [currentTemplateId]
  );

  /**
   * Saves the current screen to the quiz (called when save button is clicked)
   */
  const saveCurrentScreen = useCallback(
    (templateId?: string, containers: QuizContainer[] = []) => {
      const targetTemplateId = templateId || currentTemplateId;
      if (!targetTemplateId) {
        console.warn('[SaveCurrentScreen] No template ID provided');
        return null;
      }

      console.log(
        '[SaveCurrentScreen] Saving to quiz - templateId:',
        targetTemplateId,
        'screenIndex:',
        currentScreenIndex,
        'assignments:',
        assignments.length
      );

      const success = ScreenManager.saveScreen(targetTemplateId, currentScreenIndex, {
        containers: containers.length > 0 ? containers : undefined,
        assignments: assignments,
      });

      if (success) {
        console.log('[SaveCurrentScreen] Successfully saved to quiz');
        const savedState = {
          assignments: assignments,
          screenIndex: currentScreenIndex,
          timestamp: Date.now(),
        };
        setLastSavedState(savedState);
        return savedState;
      } else {
        console.log('[SaveCurrentScreen] Failed to save to quiz');
        return null;
      }
    },
    [currentTemplateId, currentScreenIndex, assignments]
  );

  /**
   * Saves all screens as a template
   * @param {string} templateId - Optional template ID to save to
   */
  const saveAllScreens = useCallback(
    (templateId?: string) => {
      const targetTemplateId = templateId || currentTemplateId;
      if (targetTemplateId) {
        saveCurrentScreen(targetTemplateId);
      }
    },
    [currentTemplateId, saveCurrentScreen]
  );

  /**
   * Loads a screen template
   * @param {string} templateId - The template ID to load
   * @param {number} screenIndex - The screen index to load
   */
  const loadScreenTemplate = useCallback((templateId: string, screenIndex: number) => {
    const screenData = ScreenManager.loadScreen(templateId, screenIndex);
    if (screenData) {
      setCurrentTemplateId(templateId);
      setCurrentScreenIndex(screenIndex);
      setAssignments(screenData.assignments);
      setLastSavedState({
        assignments: screenData.assignments,
        screenIndex: screenIndex,
        timestamp: Date.now(),
      });
    }
  }, []);

  /**
   * Loads a multi-screen template
   * @param {string} templateId - The template ID to load
   */
  const loadMultiScreenTemplate = useCallback((templateId: string) => {
    const templateData = loadMultiScreenTemplateUtil(templateId);
    if (templateData) {
      setCurrentTemplateId(templateId);

      // Check for uploaded JSON data to detect number of questions
      const uploadedJsonData = getUploadedJsonFromStorage();
      let detectedScreens = templateData.totalScreens;

      if (
        uploadedJsonData?.content &&
        typeof uploadedJsonData.content === 'object' &&
        uploadedJsonData.content !== null &&
        'questions' in uploadedJsonData.content &&
        Array.isArray((uploadedJsonData.content as UploadedJsonContent).questions)
      ) {
        detectedScreens = (uploadedJsonData.content as UploadedJsonContent).questions!.length;
        console.log(
          `[Template Load] Detected ${detectedScreens} questions from uploaded JSON data`
        );
      }

      setTotalScreens(detectedScreens);
      setCurrentScreenIndex(templateData.screenIndex);
      setAssignments(templateData.assignments);
      setLastSavedState({
        assignments: templateData.assignments,
        screenIndex: templateData.screenIndex,
        timestamp: templateData.timestamp,
      });
    }
  }, []);

  /**
   * Checks if the current screen has unsaved changes
   * @returns {boolean} True if there are unsaved changes
   */
  const hasUnsavedChanges = useCallback((): boolean => {
    return hasUnsavedChangesUtil(assignments, currentScreenIndex, lastSavedState);
  }, [assignments, currentScreenIndex, lastSavedState]);

  /**
   * Auto-saves the current screen
   */
  const autoSaveCurrentScreen = useCallback(() => {
    const shouldSave = shouldAutoSave(
      currentTemplateId,
      assignments,
      currentScreenIndex,
      lastSavedState
    );
    console.log(
      '[Auto-save] shouldAutoSave result:',
      shouldSave,
      'templateId:',
      currentTemplateId,
      'assignments:',
      assignments.length,
      'screenIndex:',
      currentScreenIndex
    );

    if (shouldSave) {
      console.log('[Auto-save] Saving current screen to quiz...');
      const result = saveCurrentScreen();
      console.log('[Auto-save] Save result:', result ? 'SUCCESS' : 'FAILED');
    }
  }, [currentTemplateId, assignments, currentScreenIndex, lastSavedState, saveCurrentScreen]);

  /**
   * Auto-save current screen when assignments change
   */
  useEffect(() => {
    if (isInitialized && currentTemplateId) {
      console.log(
        '[Auto-save] Triggering auto-save for template:',
        currentTemplateId,
        'assignments:',
        assignments.length
      );
      autoSaveCurrentScreen();
    }
  }, [isInitialized, currentTemplateId, assignments, autoSaveCurrentScreen]);

  /**
   * Auto-create screens based on number of questions
   */
  useEffect(() => {
    if (
      shouldAutoCreateScreens(isInitialized, currentTemplateId, totalScreens) &&
      currentTemplateId
    ) {
      autoCreateMissingScreens(currentTemplateId, totalScreens);
    }
  }, [isInitialized, currentTemplateId, totalScreens]);

  /**
   * Updates field assignments when screen changes to reflect current screen's data
   * @param {number} newScreenIndex - The new screen index
   */
  const updateAssignmentsForScreenIndex = useCallback(
    (newScreenIndex: number) => {
      setAssignments(prevAssignments =>
        updateAssignmentsForScreen(prevAssignments, newScreenIndex, totalScreens)
      );
    },
    [totalScreens]
  );

  /**
   * Navigate to the next screen
   */
  const nextScreen = useCallback(() => {
    const bounds = calculateNavigationBounds(currentScreenIndex, totalScreens);
    if (bounds.canGoNext && currentTemplateId) {
      const nextIndex = bounds.nextIndex;

      console.log(
        `[Next Screen] Navigating from screen ${currentScreenIndex + 1} to ${nextIndex + 1}`
      );

      // Use ScreenManager to handle navigation (saves current, loads next)
      const success = ScreenManager.navigateToScreen(
        currentTemplateId,
        currentScreenIndex,
        nextIndex,
        {
          containers: [], // Will be populated from current state
          assignments: assignments,
        }
      );

      if (success) {
        // Check if the next screen exists, create if not
        const nextScreenData = ScreenManager.loadScreen(currentTemplateId, nextIndex);
        if (!nextScreenData) {
          // Create new screen by copying current screen
          ScreenManager.createScreen(currentTemplateId, nextIndex, currentScreenIndex);
          console.log(`[Next Screen] Created new screen ${nextIndex + 1} with copied data`);
        }

        setCurrentScreenIndex(nextIndex);
        updateAssignmentsForScreenIndex(nextIndex);
      }
    }
  }, [
    currentScreenIndex,
    totalScreens,
    updateAssignmentsForScreenIndex,
    currentTemplateId,
    assignments,
  ]);

  /**
   * Navigate to the previous screen
   */
  const previousScreen = useCallback(() => {
    const bounds = calculateNavigationBounds(currentScreenIndex, totalScreens);
    if (bounds.canGoPrevious && currentTemplateId) {
      console.log(
        `[Previous Screen] Navigating from screen ${currentScreenIndex + 1} to ${bounds.previousIndex + 1}`
      );

      // Use ScreenManager to handle navigation (saves current, loads previous)
      const success = ScreenManager.navigateToScreen(
        currentTemplateId,
        currentScreenIndex,
        bounds.previousIndex,
        {
          containers: [], // Will be populated from current state
          assignments: assignments,
        }
      );

      if (success) {
        setCurrentScreenIndex(bounds.previousIndex);
        updateAssignmentsForScreenIndex(bounds.previousIndex);
      }
    }
  }, [
    currentScreenIndex,
    totalScreens,
    updateAssignmentsForScreenIndex,
    currentTemplateId,
    assignments,
  ]);

  /**
   * Sets the current screen index and updates field assignments accordingly
   * @param {number} index - The screen index to set
   */
  const setCurrentScreenIndexWithUpdate = useCallback(
    (index: number) => {
      if (
        index !== currentScreenIndex &&
        index >= NAVIGATION_LIMITS.FIRST_SCREEN_INDEX &&
        index < totalScreens
      ) {
        setCurrentScreenIndex(index);
        updateAssignmentsForScreenIndex(index);
      }
    },
    [currentScreenIndex, totalScreens, updateAssignmentsForScreenIndex]
  );

  /**
   * Navigate to a specific question and update the corresponding screen
   * @param {number} questionIndex - The question index to navigate to
   */
  const navigateToQuestion = useCallback(
    (questionIndex: number) => {
      if (questionIndex < 0 || questionIndex >= totalQuestions) {
        console.warn(`[Question Navigation] Invalid question index: ${questionIndex}`);
        return;
      }

      if (currentTemplateId) {
        console.log(
          `[Question Navigation] Navigating to Question ${questionIndex + 1}, Screen ${questionIndex + 1}`
        );

        // Use ScreenManager to handle navigation (saves current, loads target)
        const success = ScreenManager.navigateToScreen(
          currentTemplateId,
          currentScreenIndex,
          questionIndex,
          {
            containers: [], // Will be populated from current state
            assignments: assignments,
          }
        );

        if (success) {
          // Update question index
          setCurrentQuestionIndex(questionIndex);

          // Update screen index to match question index
          setCurrentScreenIndexWithUpdate(questionIndex);

          // Load new screen data
          loadScreenTemplate(currentTemplateId, questionIndex);

          console.log(
            `[Question Navigation] Successfully navigated to Question ${questionIndex + 1}, Screen ${questionIndex + 1}`
          );
        }
      }
    },
    [
      totalQuestions,
      currentTemplateId,
      currentScreenIndex,
      assignments,
      setCurrentScreenIndexWithUpdate,
      loadScreenTemplate,
    ]
  );

  /**
   * Set up keyboard shortcuts for editor navigation
   */
  useEditorShortcuts({
    nextScreen,
    previousScreen,
    firstScreen: () => setCurrentScreenIndexWithUpdate(NAVIGATION_LIMITS.FIRST_SCREEN_INDEX),
    lastScreen: () =>
      setCurrentScreenIndexWithUpdate(totalScreens - NAVIGATION_LIMITS.MIN_SCREEN_COUNT),
    togglePreview: () => setIsPreviewMode(prev => !prev),
    save: manualSave,
    showHelp: showKeyboardHelp,
    escape: () => {},
  });

  /**
   * Switches to a specific screen and loads its data
   */
  const switchToScreenWithDataLoad = useCallback(
    (screenIndex: number) => {
      if (screenIndex < 0 || screenIndex >= totalScreens) {
        console.warn(`[Screen Switch] Invalid screen index: ${screenIndex}`);
        return;
      }

      if (currentTemplateId) {
        // Use ScreenManager to handle navigation (saves current, loads target)
        const success = ScreenManager.navigateToScreen(
          currentTemplateId,
          currentScreenIndex,
          screenIndex,
          {
            containers: [], // Will be populated from current state
            assignments: assignments,
          }
        );

        if (success) {
          // Switch to new screen
          setCurrentScreenIndexWithUpdate(screenIndex);
          setCurrentQuestionIndex(screenIndex);

          // Load new screen data
          loadScreenTemplate(currentTemplateId, screenIndex);

          console.log(`[Screen Switch] Switched to Screen ${screenIndex + 1}`);
        }
      }
    },
    [
      totalScreens,
      currentTemplateId,
      currentScreenIndex,
      assignments,
      setCurrentScreenIndexWithUpdate,
      setCurrentQuestionIndex,
      loadScreenTemplate,
    ]
  );

  const contextValue: FieldAssignmentContextType = {
    assignments,
    assignFieldToContainer,
    removeFieldFromContainer,
    getAssignedFields,
    getAssignedField,
    isFieldAssigned,
    getFieldAssignment,
    loadAssignments: loadFieldAssignments,
    isPreviewMode,
    setPreviewMode: setIsPreviewMode,
    updateFieldValue,
    updateFieldStyles,
    getFieldStyles,
    updateProgressBarStyles,
    getProgressBarStyles,
    updateButtonStyles,
    getButtonStyles,
    updateLogoStyles,
    getLogoStyles,
    updateInputStyles,
    getInputStyles,
    themeStyles,
    updateThemeStyles,
    getThemeStyles,
    loadFieldAssignments,
    getAllFieldAssignments,
    currentScreenIndex,
    totalScreens,
    setCurrentScreenIndex: setCurrentScreenIndexWithUpdate,
    nextScreen,
    previousScreen,
    setTotalScreens,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    navigateToQuestion,
    totalQuestions,
    setTotalQuestions,
    manualSave,
    showKeyboardHelp,
    currentTemplateId,
    setCurrentTemplateId,
    saveCurrentScreen,
    saveAllScreens,
    loadScreenTemplate,
    loadMultiScreenTemplate,
    switchToScreen: switchToScreenWithDataLoad,
    createNewTemplate,
    getCurrentScreenTemplate,
    getCurrentGlobalComponents,
    saveCurrentGlobalComponents,
    hasUnsavedChanges,
    autoSaveCurrentScreen,
    isInitialized,
  };

  return (
    <FieldAssignmentContext.Provider value={contextValue}>
      {children}
    </FieldAssignmentContext.Provider>
  );
}
