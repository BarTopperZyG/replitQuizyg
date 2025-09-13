import { useCallback, useState } from 'react';
import { EMPTY_FILE_LIST_LENGTH } from '../constants/dashboard.constants';

/**
 * Drag and drop event handlers interface
 * @interface DragHandlers
 */
export interface DragHandlers {
  /** Handler for drag enter events */
  onDragEnter: (e: React.DragEvent) => void;
  /** Handler for drag leave events */
  onDragLeave: (e: React.DragEvent) => void;
  /** Handler for drag over events */
  onDragOver: (e: React.DragEvent) => void;
  /** Handler for drop events */
  onDrop: (e: React.DragEvent) => void;
}

/**
 * Return type for useDragAndDrop hook
 * @interface UseDragAndDropReturn
 */
export interface UseDragAndDropReturn {
  /** Whether a drag operation is currently active over the drop zone */
  isDragOver: boolean;
  /** Object containing all drag and drop event handlers */
  dragHandlers: DragHandlers;
}

/**
 * Custom hook for implementing drag-and-drop file functionality
 *
 * Provides complete drag-and-drop state management and event handling:
 * - Visual feedback through isDragOver state
 * - Prevents default browser drag/drop behavior
 * - Validates dropped items contain files
 * - Automatically resets drag state after drop
 * - Optimized with useCallback to prevent unnecessary re-renders
 *
 * The hook manages all the complexity of HTML5 drag-and-drop API,
 * providing a simple interface for components that need file drop zones.
 *
 * @hook
 * @param {Function} onDrop - Callback function to handle dropped files
 * @returns {UseDragAndDropReturn} Drag state and event handlers
 * @returns {boolean} returns.isDragOver - Whether drag is currently active
 * @returns {DragHandlers} returns.dragHandlers - Event handlers for drag/drop
 *
 * @example
 * ```tsx
 * function DropZone() {
 *   const handleFileDrop = (files: FileList) => {
 *     console.debug('Files dropped:', files.length);
 *     // Process the dropped files
 *   };
 *
 *   const { isDragOver, dragHandlers } = useDragAndDrop(handleFileDrop);
 *
 *   return (
 *     <div
 *       {...dragHandlers}
 *       className={isDragOver ? 'drag-over' : 'drop-zone'}
 *     >
 *       {isDragOver ? 'Drop files here' : 'Drag files here'}
 *     </div>
 *   );
 * }
 * ```
 */
export const useDragAndDrop = (onDrop: (files: FileList) => void): UseDragAndDropReturn => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const files = e.dataTransfer?.files;
      if (files && files.length > EMPTY_FILE_LIST_LENGTH) {
        onDrop(files);
      }
    },
    [onDrop]
  );

  return {
    isDragOver,
    dragHandlers: {
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
    },
  };
};
