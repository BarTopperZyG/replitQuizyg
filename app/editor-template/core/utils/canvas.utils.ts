import { getQuizById, saveQuiz } from '~/utils/localStorage.utils';
import {
  convertQuizToUnifiedTemplate,
  convertUnifiedTemplateToQuiz,
  type UnifiedTemplate,
} from '~/utils/templateStorage.utils';
import { CANVAS_POSITIONING } from '../constants/canvas-layout.constants';
import type { JsonField, JsonFieldAssignment, QuizContainer } from '../types/core-editor.types';

/**
 * Converts pixel coordinates to percentage coordinates within a canvas
 * @param pixelPosition - Position in pixels
 * @param canvasRect - Canvas bounding rectangle
 * @returns Position as percentage coordinates
 */
export function convertPixelToPercentage(
  pixelPosition: { x: number; y: number },
  canvasRect: DOMRect
): { x: number; y: number } {
  return {
    x: (pixelPosition.x / canvasRect.width) * 100,
    y: (pixelPosition.y / canvasRect.height) * 100,
  };
}

/**
 * Calculates the drop position ensuring container remains visible
 * @param pixelPosition - Raw pixel position from drop event
 * @param canvasRect - Canvas bounding rectangle
 * @returns Capped percentage position
 */
export function calculateDropPosition(
  pixelPosition: { x: number; y: number },
  canvasRect: DOMRect
): { x: number; y: number } {
  const percentagePosition = convertPixelToPercentage(pixelPosition, canvasRect);

  return {
    x: Math.min(CANVAS_POSITIONING.MAX_X_POSITION, percentagePosition.x),
    y: Math.min(CANVAS_POSITIONING.MAX_Y_POSITION, percentagePosition.y),
  };
}

/**
 * Creates a field assignment object
 * @param containerId - Container ID to assign field to
 * @param field - Field to assign
 * @returns Field assignment object
 */
export function createFieldAssignment(containerId: string, field: JsonField): JsonFieldAssignment {
  return {
    containerId,
    fieldPath: field.path,
    fieldValue: field.value,
  };
}

/**
 * Saves template with newly added field
 * @param templateId - ID of template to update
 * @param containers - Updated containers array
 * @param assignments - Current field assignments (optional)
 * @param fieldAssignments - Current field assignments (optional)
 * @param newAssignment - New field assignment to add
 */
export function saveTemplateWithNewField(
  templateId: string,
  containers: QuizContainer[],
  fieldAssignments: JsonFieldAssignment[] = [],
  newAssignment: JsonFieldAssignment
): void {
  const existingQuiz = getQuizById(templateId);
  const existingTemplate = existingQuiz ? convertQuizToUnifiedTemplate(existingQuiz) : null;
  if (!existingTemplate) {
    return;
  }

  const updatedTemplate: UnifiedTemplate = {
    ...existingTemplate,
    containers,
    fieldAssignments: [...fieldAssignments, newAssignment],
  };
  const quiz = convertUnifiedTemplateToQuiz(updatedTemplate);
  saveQuiz(quiz);
}
