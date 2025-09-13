import React, { useCallback, useMemo, useRef, useState } from 'react';
import { RESIZE_HANDLE_CSS_CLASS } from '../../core/constants/editor-core.constants';
import { MouseEventName } from '../../core/constants/dom-events.constants';
import { useFieldAssignment } from '../../core/contexts/FieldAssignmentContext';
import type { JsonField, QuizContainer, ResizeHandle } from '../../core/types/core-editor.types';
import {
  calculateDistance,
  calculateResizeDimensions,
  constrainPositionToCanvas,
  createThrottle,
} from '../../core/utils/editor.utils';
import {
  ABSOLUTE_POSITION_TYPE,
  CONTAINER_TEST_ID_PREFIX,
  CURSOR_EMPTY,
  CURSOR_GRABBING,
  DEFAULT_CONTAINER_UNIT,
  DEFAULT_CONTAINER_Z_INDEX,
  DRAG_THRESHOLD,
  DRAG_THROTTLE_DELAY,
  DRAG_Z_INDEX_OFFSET,
  FIRST_CHARACTER_INDEX,
  RESIZE_HANDLE_EAST,
  RESIZE_HANDLE_NORTH,
  RESIZE_HANDLE_NORTHEAST,
  RESIZE_HANDLE_NORTHWEST,
  RESIZE_HANDLE_SOUTH,
  RESIZE_HANDLE_SOUTHEAST,
  RESIZE_HANDLE_SOUTHWEST,
  RESIZE_HANDLE_WEST,
  RESIZE_THROTTLE_DELAY,
  SECOND_CHARACTER_INDEX,
  USER_SELECT_NONE,
} from '../constants/container.constants';
import styles from '../styles/Container.module.scss';
import { ContextMenu } from './ContextMenu';
import { DroppableContainer } from './DroppableContainer';

/**
 * Props interface for the Container component
 * @interface ContainerProps
 */
interface ContainerProps {
  /** The quiz container data to render */
  container: QuizContainer;
  /** Whether this container is currently selected */
  isSelected: boolean;
  /** Callback fired when the container is selected */
  onSelect: (id: string) => void;
  /** Optional callback fired when the container is resized */
  onResize?: (id: string, size: { width: number; height: number }) => void;
  /** Optional callback fired when the container is moved */
  onMove?: (id: string, position: { x: number; y: number }) => void;
  /** Optional callback fired when the container should be deleted */
  onDelete?: (id: string) => void;
  /** Optional callback fired when the container should be duplicated */
  onDuplicate?: (id: string) => void;
}

/**
 * Internal state interface for container resizing operations
 * @interface ResizeState
 */
interface ResizeState {
  /** Whether a resize operation is currently in progress */
  isResizing: boolean;
  /** The resize handle currently being used */
  handle: ResizeHandle | null;
  /** Starting X coordinate of the resize operation */
  startX: number;
  /** Starting Y coordinate of the resize operation */
  startY: number;
  /** Starting width of the container when resize began */
  startWidth: number;
  /** Starting height of the container when resize began */
  startHeight: number;
}

/**
 * Internal state interface for container dragging operations
 * @interface DragState
 */
interface DragState {
  /** Whether a drag operation is currently in progress */
  isDragging: boolean;
  /** Starting X coordinate of the drag operation */
  startX: number;
  /** Starting Y coordinate of the drag operation */
  startY: number;
  /** Starting X position of the container when drag began */
  startContainerX: number;
  /** Starting Y position of the container when drag began */
  startContainerY: number;
  /** Whether the container has been moved during the drag operation */
  hasMoved: boolean;
}

/**
 * Interactive quiz container component with drag and resize functionality
 *
 * Provides a fully interactive container that can be positioned, resized, and
 * assigned with JSON fields. Supports drag-and-drop operations, visual selection
 * feedback, and field assignment through the DroppableContainer wrapper. Features
 * throttled resize and drag operations for smooth performance.
 *
 * @component
 * @param {ContainerProps} props - Component props
 * @returns {JSX.Element} Interactive container with drag, resize, and drop capabilities
 *
 * @example
 * ```tsx
 * // Basic usage with all handlers
 * <Container
 *   container={quizContainer}
 *   isSelected={selectedId === quizContainer.id}
 *   onSelect={(id) => setSelectedId(id)}
 *   onResize={(id, size) => {
 *     // Container resized to: size
 *     updateContainer(id, { size });
 *   }}
 *   onMove={(id, position) => {
 *     // Container moved to: position
 *     updateContainer(id, { position });
 *   }}
 * />
 *
 * // The component automatically:
 * // - Handles drag operations with throttling
 * // - Provides resize handles when selected
 * // - Accepts JSON field drops
 * // - Shows visual feedback for interactions
 * // - Manages z-index during drag operations
 * ```
 */
export function Container({
  container,
  isSelected,
  onSelect,
  onResize,
  onMove,
  onDelete,
  onDuplicate,
}: ContainerProps) {
  const { assignFieldToContainer, removeFieldFromContainer, getAssignedField, isPreviewMode } =
    useFieldAssignment();

  const handleFieldDrop = useCallback(
    (containerId: string, field: JsonField) => {
      assignFieldToContainer(containerId, field);
    },
    [assignFieldToContainer]
  );

  const handleFieldRemove = useCallback(
    (containerId: string, fieldPath: string) => {
      removeFieldFromContainer(containerId, fieldPath);
    },
    [removeFieldFromContainer]
  );

  // Update container with assigned field for display
  const assignedField = getAssignedField(container.id);
  const containerWithAssignedFields: QuizContainer = {
    ...container,
    assignedField: assignedField ? assignedField : undefined,
  };
  const [resizeState, setResizeState] = useState<ResizeState>({
    isResizing: false,
    handle: null,
    startX: 0,
    startY: 0,
    startWidth: 0,
    startHeight: 0,
  });
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    startContainerX: 0,
    startContainerY: 0,
    hasMoved: false,
  });
  const [contextMenu, setContextMenu] = useState<{
    isVisible: boolean;
    position: { x: number; y: number };
  }>({
    isVisible: false,
    position: { x: 0, y: 0 },
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = () => {
    // Don't trigger selection if we just finished dragging
    if (!dragState.hasMoved) {
      onSelect(container.id);
    }
    // Close context menu on click
    if (contextMenu.isVisible) {
      setContextMenu({ isVisible: false, position: { x: 0, y: 0 } });
    }
  };

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      // Don't show context menu if we're in preview mode
      if (isPreviewMode) {
        return;
      }

      // Select the container if not already selected
      if (!isSelected) {
        onSelect(container.id);
      }

      // Show context menu at cursor position
      setContextMenu({
        isVisible: true,
        position: { x: e.clientX, y: e.clientY },
      });
    },
    [container.id, isSelected, onSelect, isPreviewMode]
  );

  const handleContextMenuClose = useCallback(() => {
    setContextMenu({ isVisible: false, position: { x: 0, y: 0 } });
  }, []);

  const handleDelete = useCallback(() => {
    if (onDelete) {
      onDelete(container.id);
    }
  }, [container.id, onDelete]);

  const handleDuplicate = useCallback(() => {
    if (onDuplicate) {
      onDuplicate(container.id);
    }
  }, [container.id, onDuplicate]);

  const handleContainerMouseDown = useCallback(
    (e: React.MouseEvent) => {
      // Don't start drag if clicking on resize handle
      if ((e.target as Element).className.includes(RESIZE_HANDLE_CSS_CLASS)) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      // Disable text selection during drag
      document.body.style.userSelect = USER_SELECT_NONE;
      document.body.style.cursor = CURSOR_GRABBING;

      setDragState({
        isDragging: true,
        startX: e.clientX,
        startY: e.clientY,
        startContainerX: container.position.x,
        startContainerY: container.position.y,
        hasMoved: false,
      });
    },
    [container.position.x, container.position.y]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, handle: ResizeHandle) => {
      e.preventDefault();
      e.stopPropagation();

      // Disable text selection during resize
      document.body.style.userSelect = USER_SELECT_NONE;
      document.body.style.cursor = getComputedStyle(e.target as Element).cursor;

      setResizeState({
        isResizing: true,
        handle,
        startX: e.clientX,
        startY: e.clientY,
        startWidth: container.size.width,
        startHeight: container.size.height,
      });
    },
    [container.size.width, container.size.height]
  );

  // Create throttled resize function for smoother performance
  const throttledResize = useMemo(() => {
    if (!onResize) return () => {};
    return createThrottle((containerId: string, size: { width: number; height: number }) => {
      onResize(containerId, size);
    }, RESIZE_THROTTLE_DELAY);
  }, [onResize]);

  // Create throttled drag function for smoother performance
  const throttledDrag = useMemo(() => {
    if (!onMove) return () => {};
    return createThrottle((containerId: string, position: { x: number; y: number }) => {
      onMove(containerId, position);
    }, DRAG_THROTTLE_DELAY);
  }, [onMove]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      // Get position units from properties (fallback to percentage)
      const xUnit = (container.properties?.xUnit as string) || DEFAULT_CONTAINER_UNIT;
      const yUnit = (container.properties?.yUnit as string) || DEFAULT_CONTAINER_UNIT;

      // Handle resizing
      if (resizeState.isResizing && resizeState.handle) {
        // Prevent default to avoid text selection during resize
        e.preventDefault();

        const deltaX = e.clientX - resizeState.startX;
        const deltaY = e.clientY - resizeState.startY;

        // Get canvas dimensions for constraints
        const canvasElement = containerRef.current?.closest(
          '[data-testid="canvas"]'
        ) as HTMLElement;
        const canvasDimensions = canvasElement
          ? {
              width: canvasElement.clientWidth,
              height: canvasElement.clientHeight,
            }
          : undefined;

        const containerUnits = {
          xUnit: xUnit,
          yUnit: yUnit,
          widthUnit: container.size.widthUnit || DEFAULT_CONTAINER_UNIT,
          heightUnit: container.size.heightUnit || DEFAULT_CONTAINER_UNIT,
        };

        const { width: newWidth, height: newHeight } = calculateResizeDimensions(
          resizeState.handle,
          resizeState.startWidth,
          resizeState.startHeight,
          deltaX,
          deltaY,
          container.position,
          containerUnits,
          canvasDimensions
        );

        throttledResize(container.id, { width: newWidth, height: newHeight });
        return;
      }

      // Handle dragging
      if (dragState.isDragging) {
        e.preventDefault();

        const deltaX = e.clientX - dragState.startX;
        const deltaY = e.clientY - dragState.startY;

        // Check if we've moved enough to start dragging
        const distance = calculateDistance(deltaX, deltaY);
        if (!dragState.hasMoved && distance > DRAG_THRESHOLD) {
          setDragState(prev => ({ ...prev, hasMoved: true }));
        }

        if (dragState.hasMoved) {
          // Get canvas dimensions for constraints
          const canvasElement = containerRef.current?.closest(
            '[data-testid="canvas"]'
          ) as HTMLElement;

          if (canvasElement) {
            const canvasDimensions = {
              width: canvasElement.clientWidth,
              height: canvasElement.clientHeight,
            };

            // Get canvas position to calculate relative mouse position
            const canvasRect = canvasElement.getBoundingClientRect();
            const mouseXRelativeToCanvas = e.clientX - canvasRect.left;
            const mouseYRelativeToCanvas = e.clientY - canvasRect.top;

            // Calculate where the container should be positioned so its center aligns with mouse
            // Convert mouse position from pixels to percentage
            const mouseXPercent = (mouseXRelativeToCanvas / canvasDimensions.width) * 100;
            const mouseYPercent = (mouseYRelativeToCanvas / canvasDimensions.height) * 100;

            // Position container so its center is at the mouse position
            // Container center = position + (size / 2), so position = mouse - (size / 2)
            const newX = mouseXPercent - container.size.width / 2;
            const newY = mouseYPercent - container.size.height / 2;

            // Apply constraints to prevent container from going off-screen
            const constrainedX = constrainPositionToCanvas(
              newX,
              xUnit,
              container.size.width,
              container.size.widthUnit || DEFAULT_CONTAINER_UNIT,
              canvasDimensions.width
            );
            const constrainedY = constrainPositionToCanvas(
              newY,
              yUnit,
              container.size.height,
              container.size.heightUnit || DEFAULT_CONTAINER_UNIT,
              canvasDimensions.height
            );

            throttledDrag(container.id, { x: constrainedX, y: constrainedY });
          } else {
            // Fallback: use basic delta-based dragging if canvas not found
            const deltaX = e.clientX - dragState.startX;
            const deltaY = e.clientY - dragState.startY;

            // Convert pixel deltas to approximate percentage (assuming 800x600 default canvas)
            const deltaXPercent = (deltaX / 800) * 100;
            const deltaYPercent = (deltaY / 600) * 100;

            const newX = dragState.startContainerX + deltaXPercent;
            const newY = dragState.startContainerY + deltaYPercent;

            // Apply basic constraints
            const constrainedX = Math.max(0, Math.min(100 - container.size.width, newX));
            const constrainedY = Math.max(0, Math.min(100 - container.size.height, newY));

            throttledDrag(container.id, { x: constrainedX, y: constrainedY });
          }
        }
      }
    },
    [
      resizeState,
      dragState,
      throttledResize,
      throttledDrag,
      container.id,
      container.position,
      container.size,
      container.properties,
    ]
  );

  const handleMouseUp = useCallback(() => {
    setResizeState(prev => ({ ...prev, isResizing: false, handle: null }));

    // Reset drag state after a short delay to allow click handler to check hasMoved
    if (dragState.isDragging) {
      setTimeout(() => {
        setDragState(prev => ({ ...prev, isDragging: false, hasMoved: false }));
      }, 0);
    }

    // Re-enable body selection
    document.body.style.userSelect = CURSOR_EMPTY;
    document.body.style.cursor = CURSOR_EMPTY;
  }, [dragState.isDragging]);

  // Add global mouse event listeners when resizing or dragging
  React.useEffect(() => {
    if (resizeState.isResizing || dragState.isDragging) {
      document.addEventListener(MouseEventName.MOUSE_MOVE, handleMouseMove);
      document.addEventListener(MouseEventName.MOUSE_UP, handleMouseUp);
      return () => {
        document.removeEventListener(MouseEventName.MOUSE_MOVE, handleMouseMove);
        document.removeEventListener(MouseEventName.MOUSE_UP, handleMouseUp);
      };
    }
  }, [resizeState.isResizing, dragState.isDragging, handleMouseMove, handleMouseUp]);

  const renderResizeHandle = (handle: ResizeHandle) => (
    <div
      key={handle}
      className={`${styles.resizeHandle} ${styles[`handle-${handle}`]}`}
      onMouseDown={e => handleResizeMouseDown(e, handle)}
    />
  );

  const resizeHandles: ResizeHandle[] = [
    RESIZE_HANDLE_NORTHWEST,
    RESIZE_HANDLE_NORTHEAST,
    RESIZE_HANDLE_SOUTHWEST,
    RESIZE_HANDLE_SOUTHEAST,
    RESIZE_HANDLE_NORTH,
    RESIZE_HANDLE_SOUTH,
    RESIZE_HANDLE_EAST,
    RESIZE_HANDLE_WEST,
  ];

  // Get position units from properties (fallback to percentage)
  const xUnit = (container.properties?.xUnit as string) || DEFAULT_CONTAINER_UNIT;
  const yUnit = (container.properties?.yUnit as string) || DEFAULT_CONTAINER_UNIT;

  // Calculate positioning with proper percentage handling
  const calculatePosition = (value: number, unit: string, axis: 'x' | 'y') => {
    if (unit === '%') {
      // For percentage positioning, we need to handle edge cases properly
      if (value === 100) {
        // 100% should align the right/bottom edge of container with parent's right/bottom edge
        return {
          [axis === 'x' ? 'left' : 'top']: `${value}${unit}`,
          transform: axis === 'x' ? 'translateX(-100%)' : 'translateY(-100%)',
        };
      } else if (value === 50) {
        // 50% should center the container
        return {
          [axis === 'x' ? 'left' : 'top']: `${value}${unit}`,
          transform: axis === 'x' ? 'translateX(-50%)' : 'translateY(-50%)',
        };
      }
    }

    // Default positioning (0% or pixel values)
    return {
      [axis === 'x' ? 'left' : 'top']: `${value}${unit}`,
    };
  };

  const xPosition = calculatePosition(container.position.x, xUnit, 'x');
  const yPosition = calculatePosition(container.position.y, yUnit, 'y');

  // Combine transforms if both x and y need transforms
  const transforms = [];
  if (xPosition.transform) transforms.push(xPosition.transform.replace('transform: ', ''));
  if (yPosition.transform) transforms.push(yPosition.transform.replace('transform: ', ''));

  const containerStyle = {
    position: ABSOLUTE_POSITION_TYPE as typeof ABSOLUTE_POSITION_TYPE,
    left: xPosition.left,
    top: yPosition.top,
    ...(transforms.length > 0 && { transform: transforms.join(' ') }),
    width: `${container.size.width}${container.size.widthUnit || DEFAULT_CONTAINER_UNIT}`,
    height: `${container.size.height}${container.size.heightUnit || DEFAULT_CONTAINER_UNIT}`,
    zIndex: dragState.hasMoved
      ? (container.position.zIndex || DEFAULT_CONTAINER_Z_INDEX) + DRAG_Z_INDEX_OFFSET
      : container.position.zIndex || DEFAULT_CONTAINER_Z_INDEX,
  };

  const containerLabel =
    container.type.charAt(FIRST_CHARACTER_INDEX).toUpperCase() +
    container.type.slice(SECOND_CHARACTER_INDEX);

  return (
    <>
      <DroppableContainer
        container={containerWithAssignedFields}
        onFieldDrop={handleFieldDrop}
        onFieldRemove={handleFieldRemove}
      >
        <div
          ref={containerRef}
          style={containerStyle}
          onClick={handleClick}
          onMouseDown={handleContainerMouseDown}
          onContextMenu={handleContextMenu}
          className={`${styles.container} ${isSelected ? styles.selected : ''} ${resizeState.isResizing ? styles.resizing : ''} ${dragState.hasMoved ? styles.dragging : ''} ${isPreviewMode ? styles.previewMode : ''}`}
          data-testid={`${CONTAINER_TEST_ID_PREFIX}${container.id}`}
        >
          {!isPreviewMode && <span className={styles.label}>{containerLabel}</span>}
          {isSelected && onResize && <>{resizeHandles.map(renderResizeHandle)}</>}
        </div>
      </DroppableContainer>

      {/* Context Menu */}
      <ContextMenu
        isVisible={contextMenu.isVisible}
        position={contextMenu.position}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
        onClose={handleContextMenuClose}
      />
    </>
  );
}
