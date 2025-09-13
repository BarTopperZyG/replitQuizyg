import React from 'react';
import { Text } from '~/components';
import { getQuizById, saveQuiz } from '~/utils/localStorage.utils';
import { showSuccess } from '~/utils/notification.utils';
import {
  convertQuizToUnifiedTemplate,
  convertUnifiedTemplateToQuiz,
  type UnifiedTemplate,
} from '~/utils/templateStorage.utils';
import { SESSION_STORAGE } from '../constants/hooks.constants';
import {
  NOTIFICATION_MESSAGES,
  POSITION_LIMITS,
  TEMPLATE_DEFAULTS,
} from '../constants/sidebar.constants';
import type { QuizContainer } from '../types/core-editor.types';
import { extractFieldAssignmentsFromContainers } from './field-assignment.utils';

/**
 * Creates a new template with the provided data
 * @param containers - Array of containers (with embedded field assignments)
 * @returns Created template
 */
export function createNewTemplate(containers: QuizContainer[]): UnifiedTemplate {
  return {
    id: `${TEMPLATE_DEFAULTS.ID_PREFIX}${Date.now()}`,
    title: TEMPLATE_DEFAULTS.TITLE_NEW,
    brand: TEMPLATE_DEFAULTS.BRAND,
    containers,
    createdAt: Date.now(),
    description: `Template with ${containers.length} containers`,
  };
}

/**
 * Creates an auto-saved template with the provided data
 * @param containers - Array of containers (with embedded field assignments)
 * @returns Auto-saved template
 */
export function createAutoSavedTemplate(containers: QuizContainer[]): UnifiedTemplate {
  const fieldAssignments = extractFieldAssignmentsFromContainers(containers);
  return {
    id: `${TEMPLATE_DEFAULTS.ID_PREFIX}${Date.now()}`,
    title: `${TEMPLATE_DEFAULTS.TITLE_AUTO_SAVED} ${new Date().toLocaleDateString()}`,
    brand: TEMPLATE_DEFAULTS.BRAND,
    containers,
    createdAt: Date.now(),
    description: `${TEMPLATE_DEFAULTS.DESCRIPTION_PREFIX} ${containers.length} ${TEMPLATE_DEFAULTS.CONTAINERS_SUFFIX} and ${fieldAssignments.length} ${TEMPLATE_DEFAULTS.FIELD_ASSIGNMENTS_SUFFIX}`,
  };
}

/**
 * Updates an existing template with new data
 * @param templateId - ID of template to update
 * @param containers - Updated containers (with embedded field assignments)
 * @returns Updated template or null if not found
 */
export function updateExistingTemplate(
  templateId: string,
  containers: QuizContainer[]
): UnifiedTemplate | null {
  console.log('[Update Template Debug] Looking for template ID:', templateId);
  const existingQuiz = getQuizById(templateId);
  const existingTemplate = existingQuiz ? convertQuizToUnifiedTemplate(existingQuiz) : null;
  console.log('[Update Template Debug] Found template:', existingTemplate ? 'YES' : 'NO');

  if (!existingTemplate) {
    console.warn('[Update Template] Template not found:', templateId);
    return null;
  }

  const updatedTemplate = {
    id: templateId,
    title: existingTemplate.title || `Template ${templateId}`,
    brand: existingTemplate.brand || TEMPLATE_DEFAULTS.BRAND,
    containers,
    createdAt: existingTemplate.createdAt || Date.now(),
    description: `${TEMPLATE_DEFAULTS.DESCRIPTION_PREFIX} ${containers.length} ${TEMPLATE_DEFAULTS.CONTAINERS_SUFFIX}`,
  };

  console.log('[Update Template Debug] Updated template:', updatedTemplate.title);
  return updatedTemplate;
}

/**
 * Saves a template and shows success notification
 * @param template - Template to save
 * @param isNewTemplate - Whether this is a new template
 */
export function saveTemplateWithNotification(
  template: UnifiedTemplate,
  isNewTemplate: boolean
): void {
  const quiz = convertUnifiedTemplateToQuiz(template);
  saveQuiz(quiz);

  if (isNewTemplate) {
    showSuccess(
      NOTIFICATION_MESSAGES.TEMPLATE_CREATED_SUCCESS,
      NOTIFICATION_MESSAGES.CONTAINERS_SAVED_SUCCESS(template.containers.length)
    );
  } else {
    showSuccess(
      NOTIFICATION_MESSAGES.TEMPLATE_UPDATED_SUCCESS,
      NOTIFICATION_MESSAGES.CONTAINERS_UPDATED_SUCCESS(template.containers.length)
    );
  }
}

/**
 * Clamps a position value to valid screen bounds
 * @param value - Value to clamp
 * @param field - Field type (x, y, or zIndex)
 * @param containerSize - Container size for boundary calculation
 * @returns Clamped value
 */
export function clampPositionValue(
  value: number,
  field: 'x' | 'y' | 'zIndex',
  containerSize?: { width: number; height: number }
): number {
  if (field === 'zIndex') {
    return value; // No clamping for z-index
  }

  if (!containerSize) {
    return Math.max(POSITION_LIMITS.MIN_VALUE, Math.min(POSITION_LIMITS.MAX_PERCENTAGE, value));
  }

  if (field === 'x') {
    const maxX = POSITION_LIMITS.MAX_PERCENTAGE - containerSize.width;
    return Math.max(POSITION_LIMITS.MIN_VALUE, Math.min(maxX, value));
  } else if (field === 'y') {
    const maxY = POSITION_LIMITS.MAX_PERCENTAGE - containerSize.height;
    return Math.max(POSITION_LIMITS.MIN_VALUE, Math.min(maxY, value));
  }

  return value;
}

/**
 * Clamps a size value to valid percentage range
 * @param value - Value to clamp
 * @returns Clamped value between 1-100%
 */
export function clampSizeValue(value: number): number {
  return Math.max(
    POSITION_LIMITS.MIN_SIZE_PERCENTAGE,
    Math.min(POSITION_LIMITS.MAX_PERCENTAGE, value)
  );
}

/**
 * Calculates new position when size changes to prevent container from going off-screen
 * @param currentPosition - Current container position
 * @param field - Size field being changed (width or height)
 * @param newSize - New size value
 * @returns Adjusted position
 */
export function calculateAdjustedPosition(
  currentPosition: { x: number; y: number },
  field: 'width' | 'height',
  newSize: number
): { x: number; y: number } {
  const newPosition = { ...currentPosition };

  if (field === 'width') {
    const maxX = POSITION_LIMITS.MAX_PERCENTAGE - newSize;
    if (currentPosition.x > maxX) {
      newPosition.x = Math.max(POSITION_LIMITS.MIN_VALUE, maxX);
    }
  } else if (field === 'height') {
    const maxY = POSITION_LIMITS.MAX_PERCENTAGE - newSize;
    if (currentPosition.y > maxY) {
      newPosition.y = Math.max(POSITION_LIMITS.MIN_VALUE, maxY);
    }
  }

  return newPosition;
}

/**
 * Calculates screen limits for container positioning and sizing
 * @param selectedContainer - Currently selected container
 * @returns Screen limits object
 */
export function calculateScreenLimits(selectedContainer: QuizContainer | null) {
  if (!selectedContainer) {
    return {
      maxX: POSITION_LIMITS.MAX_PERCENTAGE,
      maxY: POSITION_LIMITS.MAX_PERCENTAGE,
      maxWidth: POSITION_LIMITS.MAX_PERCENTAGE,
      maxHeight: POSITION_LIMITS.MAX_PERCENTAGE,
    };
  }

  return {
    maxX: Math.max(
      POSITION_LIMITS.MIN_VALUE,
      POSITION_LIMITS.MAX_PERCENTAGE - selectedContainer.size.width
    ),
    maxY: Math.max(
      POSITION_LIMITS.MIN_VALUE,
      POSITION_LIMITS.MAX_PERCENTAGE - selectedContainer.size.height
    ),
    maxWidth: Math.max(
      POSITION_LIMITS.MIN_SIZE_PERCENTAGE,
      POSITION_LIMITS.MAX_PERCENTAGE - selectedContainer.position.x
    ),
    maxHeight: Math.max(
      POSITION_LIMITS.MIN_SIZE_PERCENTAGE,
      POSITION_LIMITS.MAX_PERCENTAGE - selectedContainer.position.y
    ),
  };
}

/**
 * Checks if the system is currently loading from session storage
 * @returns True if loading from session storage
 */
export function isLoadingFromSession(): boolean {
  return (
    typeof window !== 'undefined' &&
    sessionStorage.getItem(SESSION_STORAGE.SELECTED_TEMPLATE_KEY) !== null
  );
}

/**
 * Checks if the user has made meaningful changes that warrant auto-saving
 * @param containers Current containers (with embedded field assignments)
 * @returns True if user has made changes worth saving
 */
export function hasUserMadeChanges(containers: QuizContainer[]): boolean {
  // Extract field assignments from containers
  const fieldAssignments = extractFieldAssignmentsFromContainers(containers);

  // Don't auto-save if there are no containers and no field assignments
  if (containers.length === 0 && fieldAssignments.length === 0) {
    return false;
  }

  // Don't auto-save if there are only containers without any field assignments
  // This prevents auto-saving when just dragging empty containers around
  if (containers.length > 0 && fieldAssignments.length === 0) {
    return false;
  }

  // Auto-save when there are field assignments (meaningful work)
  return fieldAssignments.length > 0;
}

/**
 * Extracts question information from uploaded JSON
 * @param uploadedContent - Uploaded JSON content
 * @returns Question information
 */
export function extractQuestionInfo(uploadedContent: unknown): { count: number; hasData: boolean } {
  if (!uploadedContent) {
    return { count: 0, hasData: false };
  }

  if (
    typeof uploadedContent === 'object' &&
    uploadedContent !== null &&
    'questions' in uploadedContent &&
    Array.isArray(uploadedContent.questions)
  ) {
    return { count: uploadedContent.questions.length, hasData: true };
  }

  return { count: 1, hasData: true };
}

/**
 * Gets data for a specific question index
 * @param uploadedContent - Uploaded JSON content
 * @param questionIndex - Index of question to retrieve
 * @returns Question data or null
 */
export function getQuestionDataByIndex(uploadedContent: unknown, questionIndex: number): unknown {
  if (!uploadedContent) return null;

  if (
    typeof uploadedContent === 'object' &&
    uploadedContent !== null &&
    'questions' in uploadedContent &&
    Array.isArray((uploadedContent as { questions: unknown[] }).questions)
  ) {
    const questions = (uploadedContent as { questions: unknown[] }).questions;
    return questions[questionIndex] || null;
  }

  return uploadedContent;
}

/**
 * Extracts base field path from assignment path
 * @param fieldPath - Full field path
 * @returns Base field path without question index
 */
export function extractBaseFieldPath(fieldPath: string): string {
  if (fieldPath.includes('questions[')) {
    const match = fieldPath.match(/questions\[\d+\]\.(.+)/);
    if (match) {
      return match[1];
    }
  }
  return fieldPath;
}

/**
 * Handles template save logic
 * @param editorState - Current editor state
 */
export function handleTemplateSave(editorState: {
  currentTemplateId: string | null;
  containers: QuizContainer[];
}): void {
  if (!editorState.currentTemplateId) {
    const newTemplate = createNewTemplate(editorState.containers);
    saveTemplateWithNotification(newTemplate, true);
  } else {
    const updatedTemplate = updateExistingTemplate(
      editorState.currentTemplateId,
      editorState.containers
    );
    if (updatedTemplate) {
      saveTemplateWithNotification(updatedTemplate, false);
    }
  }
}

/**
 * Handles position field changes with validation
 * @param selectedContainer - Currently selected container
 * @param field - Field being changed
 * @param value - New value
 * @param onUpdateContainer - Callback to update container
 */
export function handleContainerPositionChange(
  selectedContainer: QuizContainer,
  field: string,
  value: number,
  onUpdateContainer: (containerId: string, updates: Partial<QuizContainer>) => void
): void {
  const fieldType = field === 'x' ? 'x' : field === 'y' ? 'y' : 'zIndex';
  const clampedValue = clampPositionValue(value, fieldType, selectedContainer.size);

  onUpdateContainer(selectedContainer.id, {
    position: {
      ...selectedContainer.position,
      [field]: clampedValue,
    },
  });
}

/**
 * Handles size field changes with validation and position adjustment
 * @param selectedContainer - Currently selected container
 * @param field - Field being changed ('width' or 'height')
 * @param value - New value
 * @param onUpdateContainer - Callback to update container
 */
export function handleContainerSizeChange(
  selectedContainer: QuizContainer,
  field: 'width' | 'height',
  value: number,
  onUpdateContainer: (containerId: string, updates: Partial<QuizContainer>) => void
): void {
  const clampedValue = clampSizeValue(value);
  const newPosition = calculateAdjustedPosition(selectedContainer.position, field, clampedValue);

  onUpdateContainer(selectedContainer.id, {
    position: newPosition,
    size: {
      ...selectedContainer.size,
      [field]: clampedValue,
    },
  });
}

/**
 * Creates tab button props with consistent styling logic
 * @param activeTab - Currently active tab
 * @param tabValue - Value of this specific tab
 * @param baseClass - Base CSS class for tab button
 * @param activeClass - CSS class for active state
 * @param onTabClick - Click handler function
 * @returns Tab button props
 */
export function createTabButtonProps(
  activeTab: string,
  tabValue: string,
  baseClass: string,
  activeClass: string,
  onTabClick: (tab: string) => void
) {
  return {
    className: `${baseClass} ${activeTab === tabValue ? activeClass : ''}`,
    onClick: () => onTabClick(tabValue),
  };
}

/**
 * Creates navigation button style with consistent logic
 * @param isDisabled - Whether button should be disabled
 * @param baseStyle - Base button styles
 * @param enabledStyle - Enabled button styles
 * @param disabledStyle - Disabled button styles
 * @returns Merged button styles
 */
export function createNavigationButtonStyle(
  isDisabled: boolean,
  baseStyle: React.CSSProperties,
  enabledStyle: React.CSSProperties,
  disabledStyle: React.CSSProperties
): React.CSSProperties {
  return {
    ...baseStyle,
    ...(isDisabled ? disabledStyle : enabledStyle),
  };
}

/**
 * Gets human-readable question number (1-based)
 * @param questionIndex - 0-based question index
 * @returns 1-based question number
 */
export function getQuestionNumber(questionIndex: number): number {
  return questionIndex + 1;
}

/**
 * Creates props for a numeric field TextField with consistent configuration
 * @param label - Field label text
 * @param value - Current field value
 * @param onChange - Change handler function
 * @param disabled - Whether field is disabled
 * @param min - Minimum value
 * @param max - Maximum value
 * @param suffix - Field suffix (e.g., '%')
 * @returns TextField props object
 */
export function createNumericFieldProps(
  label: string,
  value: number,
  onChange: (value: number) => void,
  disabled: boolean,
  min: number,
  max: number,
  suffix?: string
) {
  return {
    label: '', // Always empty for consistent styling
    type: 'number' as const,
    value: value.toString(),
    autoComplete: 'off' as const,
    onChange: (val: string) => onChange(Number(val)),
    disabled,
    step: 1,
    min,
    max,
    suffix,
  };
}

/**
 * Creates a labeled field container with consistent structure
 * @param label - Field label text
 * @param fieldElement - The field element (TextField, etc.)
 * @param containerStyle - Optional container style
 * @returns JSX element with label and field
 */
export function createLabeledFieldContainer(
  label: string,
  fieldElement: React.ReactNode,
  containerStyle?: React.CSSProperties
): React.ReactElement {
  return React.createElement('div', { style: containerStyle }, [
    React.createElement(Text, {
      variant: 'bodyMd' as const,
      as: 'p' as const,
      key: 'label',
      children: label,
    }),
    React.createElement('div', { key: 'field' }, fieldElement),
  ]);
}

/**
 * Renders tab buttons with consistent styling and behavior
 * @param tabs - Array of tab configurations
 * @param activeTab - Currently active tab
 * @param onTabChange - Tab change handler
 * @param baseClass - Base CSS class for tab buttons
 * @param activeClass - CSS class for active state
 * @returns Array of tab button elements
 */
export function renderTabButtons(
  tabs: ReadonlyArray<{ readonly value: string; readonly label: string }>,
  activeTab: string,
  onTabChange: (tab: string) => void,
  baseClass: string,
  activeClass: string
): React.ReactElement[] {
  return tabs.map(tab =>
    React.createElement(
      'button',
      {
        key: tab.value,
        className: `${baseClass} ${activeTab === tab.value ? activeClass : ''}`,
        onClick: () => onTabChange(tab.value),
      },
      tab.label
    )
  );
}
