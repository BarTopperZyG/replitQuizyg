import { useCallback } from 'react';
import {
  DRAG_DATA_TYPE,
  DROP_EFFECT_COPY,
  OPACITY_FULL,
  OPACITY_HALF,
} from '../constants/editor-core.constants';
import type { JsonField } from '../types/core-editor.types';

/**
 * Drag event handlers for JSON field elements
 * @interface DragHandlers
 */
export interface DragHandlers {
  /** Handler for drag start events */
  onDragStart: (event: React.DragEvent<HTMLDivElement>) => void;
  /** Handler for drag end events */
  onDragEnd: (event: React.DragEvent<HTMLDivElement>) => void;
}

/**
 * Return type for useDragAndDrop hook
 * @interface UseDragAndDropReturn
 */
export interface UseDragAndDropReturn {
  /** Object containing drag event handlers */
  dragHandlers: DragHandlers;
}

/**
 * Configuration options for useDragAndDrop hook
 * @interface UseDragAndDropOptions
 */
export interface UseDragAndDropOptions {
  /** The JSON field to make draggable */
  field: JsonField;
  /** Optional callback when drag starts */
  onDragStart?: (field: JsonField) => void;
  /** Optional callback when drag ends */
  onDragEnd?: () => void;
}

/**
 * Custom hook for JSON field drag-and-drop functionality
 *
 * Provides complete drag-and-drop implementation for JSON fields:
 * - Data transfer management (field serialization)
 * - Visual feedback during drag operations
 * - Event handler optimization with useCallback
 * - Configurable callbacks for drag lifecycle events
 * - Proper opacity transitions for drag feedback
 *
 * The hook manages the HTML5 drag-and-drop API complexity while
 * providing a simple interface for making JSON fields draggable
 * within the editor environment.
 *
 * @hook
 * @param {UseDragAndDropOptions} options - Configuration for drag behavior
 * @returns {UseDragAndDropReturn} Drag event handlers
 *
 * @example
 * ```tsx
 * function DraggableField({ field }) {
 *   const { dragHandlers } = useDragAndDrop({
 *     field,
 *     onDragStart: (draggedField) => {
 *       // Started dragging: draggedField.path
 *     },
 *     onDragEnd: () => {
 *       // Drag operation completed
 *     }
 *   });
 *
 *   return (
 *     <div
 *       {...dragHandlers}
 *       draggable
 *       className="draggable-field"
 *     >
 *       {field.displayName}: {field.value}
 *     </div>
 *   );
 * }
 * ```
 */
export function useDragAndDrop({
  field,
  onDragStart,
  onDragEnd,
}: UseDragAndDropOptions): UseDragAndDropReturn {
  /**
   * Handles drag start event with data transfer setup and visual feedback
   */
  const handleDragStart = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.dataTransfer.setData(DRAG_DATA_TYPE, JSON.stringify(field));
      event.dataTransfer.effectAllowed = DROP_EFFECT_COPY;

      event.currentTarget.style.opacity = OPACITY_HALF;

      onDragStart?.(field);
    },
    [field, onDragStart]
  );

  /**
   * Handles drag end event with visual feedback cleanup
   */
  const handleDragEnd = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.currentTarget.style.opacity = OPACITY_FULL;
      onDragEnd?.();
    },
    [onDragEnd]
  );

  return {
    dragHandlers: {
      onDragStart: handleDragStart,
      onDragEnd: handleDragEnd,
    },
  };
}
