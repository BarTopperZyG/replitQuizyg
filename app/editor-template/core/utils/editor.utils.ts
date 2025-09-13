import { v4 as uuidv4 } from 'uuid';
import { getQuizById } from '../../../utils/localStorage.utils';
import {
  convertQuizToUnifiedTemplate,
  createTemplateFromContainers,
  getContainerTemplateById,
  getMostRecentContainerTemplate,
  saveContainerTemplate,
  updateExistingTemplate,
} from '../../../utils/templateStorage.utils';
import {
  CONTAINER_OFFSET_STEP,
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_UNIT,
  DEFAULT_CONTAINER_WIDTH,
  DEFAULT_CONTAINER_X,
  DEFAULT_CONTAINER_Y,
  DEFAULT_CONTAINER_Z_INDEX,
  MIN_CONTAINER_HEIGHT,
  MIN_CONTAINER_WIDTH,
  RESIZE_HANDLE_EAST,
  RESIZE_HANDLE_NORTH,
  RESIZE_HANDLE_NORTHEAST,
  RESIZE_HANDLE_NORTHWEST,
  RESIZE_HANDLE_SOUTH,
  RESIZE_HANDLE_SOUTHEAST,
  RESIZE_HANDLE_SOUTHWEST,
  RESIZE_HANDLE_WEST,
} from '../../layout/constants/container.constants';
import { DEFAULT_DATE_FORMAT_OPTIONS } from '../constants/canvas.constants';
import {
  COMPONENT_BACK_BUTTON_PATH,
  COMPONENT_CONTINUE_BUTTON_PATH,
  ComponentType,
  CONTAINER_ID_PREFIX,
  DATA_IMAGE_PREFIX,
  DEFAULT_SEPARATOR,
  FIELD_BLACKLIST,
  FIELD_BLACKLIST_PATTERNS,
  IMAGE_EXTENSIONS,
  IMAGE_KEYWORD,
  VIDEO_EXTENSIONS,
} from '../constants/editor-core.constants';
import {
  CANVAS_BOUNDARIES,
  CONVERSION_SETTINGS,
  PROGRESS_CALCULATION,
} from '../constants/editor-utils.constants';
import {
  TEMPLATE_ERROR_MESSAGES,
  TEMPLATE_NAMING,
  TEMPLATE_OPERATIONS,
  TEMPLATE_SUCCESS_MESSAGES,
} from '../constants/template.constants';
import type {
  ButtonContent,
  EditorState,
  JsonField,
  JsonFieldAssignment,
  LogoContent,
  ProgressBarContent,
  QuizContainer,
  ResizeHandle,
} from '../types/core-editor.types';
import { MediaRenderMethod, QuizContainerType } from '../types/core-editor.types';

/**
 * Generates a unique identifier using UUID v4 with configurable prefix
 *
 * Creates a unique ID by combining a prefix with a UUID v4, useful for
 * generating identifiers for containers, templates, or other entities
 * that need guaranteed uniqueness.
 *
 * @param {string} prefix - The prefix to prepend to the UUID
 * @param {string} separator - The separator between prefix and UUID
 * @returns {string} A unique identifier in format: prefix + separator + uuid
 *
 * @example
 * ```tsx
 * const containerId = generateUniqueId('container', '_');
 * // Result: "container_a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *
 * const templateId = generateUniqueId('template', '-');
 * // Result: "template-a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 * ```
 */
export function generateUniqueId(prefix: string, separator: string = DEFAULT_SEPARATOR): string {
  return `${prefix}${separator}${uuidv4()}`;
}

/**
 * Generates a unique container identifier
 *
 * Creates a container ID using the standard container prefix and UUID v4,
 * ensuring all containers have unique identifiers within the editor.
 *
 * @returns {string} A unique container identifier
 *
 * @example
 * ```tsx
 * const newContainerId = generateContainerId();
 * // Result: "container_a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 * ```
 */
export function generateContainerId(): string {
  return generateUniqueId(CONTAINER_ID_PREFIX);
}

/**
 * Validates if a string is a valid quiz container type
 *
 * Checks if the provided type string matches one of the defined
 * QuizContainerType enum values, ensuring type safety when
 * processing container configurations.
 *
 * @param {string} type - The type string to validate
 * @returns {boolean} True if the type is valid, false otherwise
 *
 * @example
 * ```tsx
 * isValidContainerType('question'); // true
 * isValidContainerType('answer');   // true
 * isValidContainerType('invalid');  // false
 * ```
 */
export function isValidContainerType(type: string): boolean {
  return Object.values(QuizContainerType).includes(type as QuizContainerType);
}

/**
 * Creates a throttled function for performance optimization
 *
 * Implements throttling that combines immediate and delayed execution:
 * - If enough time has passed, executes immediately
 * - Otherwise, schedules delayed execution for smooth performance
 * - Cancels previous delayed executions when new calls arrive
 *
 * Ideal for handling high-frequency events like mouse movements,
 * scroll events, or resize operations while maintaining responsiveness.
 *
 * @template T - The function type being throttled
 * @param {T} func - The function to throttle
 * @param {number} delay - The throttling delay in milliseconds
 * @returns {T} The throttled function
 *
 * @example
 * ```tsx
 * const throttledResize = createThrottle((width: number, height: number) => {
 *   // Resizing to: width, height
 * }, 16); // ~60fps
 *
 * // Use in resize handler
 * window.addEventListener('resize', () => {
 *   throttledResize(window.innerWidth, window.innerHeight);
 * });
 * ```
 */
export function createThrottle<T extends (...args: never[]) => void>(func: T, delay: number): T {
  let timeoutId: NodeJS.Timeout | null = null;
  let lastExecTime = 0;

  return ((...args: Parameters<T>) => {
    const currentTime = Date.now();

    if (currentTime - lastExecTime > delay) {
      func(...args);
      lastExecTime = currentTime;
    } else {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(
        () => {
          func(...args);
          lastExecTime = Date.now();
        },
        delay - (currentTime - lastExecTime)
      );
    }
  }) as T;
}

/**
 * Creates a debounced function for delayed execution
 *
 * Delays function execution until after the specified delay period
 * has elapsed since the last call. Perfect for scenarios where you
 * want to wait for a "quiet period" before executing, such as:
 * - Search input processing
 * - API call optimization
 *
 * @template T - The function type being debounced
 * @param {T} func - The function to debounce
 * @param {number} delay - The debouncing delay in milliseconds
 * @returns {T} The debounced function
 *
 * @example
 * ```tsx
 * const debouncedSave = createDebounce((data: object) => {
 *   // Saving data
 *   // Perform save operation
 * }, 500);
 *
 * // Will only save after user stops typing for 500ms
 * input.addEventListener('input', (e) => {
 *   debouncedSave({ content: e.target.value });
 * });
 * ```
 */
export function createDebounce<T extends (...args: unknown[]) => void>(func: T, delay: number): T {
  let timeoutId: NodeJS.Timeout | null = null;

  return ((...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  }) as T;
}

/**
 * Converts pixel delta to percentage delta for smoother percentage-based operations
 *
 * When working with percentage-based positioning, raw pixel movements can feel
 * inconsistent across different canvas sizes. This function normalizes pixel
 * movements to percentage equivalents with an optional scaling factor for
 * finer control.
 *
 * @param {number} pixelDelta - Mouse movement delta in pixels
 * @param {number} canvasDimension - Canvas width or height in pixels
 * @param {number} scaleFactor - Scaling factor to adjust sensitivity (0.3 = 30% of calculated percentage)
 * @returns {number} Equivalent delta in percentage units
 *
 * @example
 * ```typescript
 * // Mouse moved 10px on 800px wide canvas with default scaling
 * const percentageDelta = convertPixelDeltaToPercentage(10, 800, 0.3);
 * // Result: ~0.375% (10/800 * 100 * 0.3)
 * ```
 */
function convertPixelDeltaToPercentage(
  pixelDelta: number,
  canvasDimension: number,
  scaleFactor: number = CONVERSION_SETTINGS.DEFAULT_SCALE_FACTOR
): number {
  return (pixelDelta / canvasDimension) * CONVERSION_SETTINGS.PERCENTAGE_MULTIPLIER * scaleFactor;
}

/**
 * Calculates new container dimensions during resize operations with canvas boundary constraints
 *
 * Computes updated width and height based on the resize handle direction and mouse movement deltas.
 * Enforces minimum dimensions and canvas boundary constraints to prevent containers from becoming
 * too small or extending outside the canvas area. For percentage units, applies scaling to make
 * movements more granular and controllable.
 *
 * @param {ResizeHandle} handle - The resize handle being dragged
 * @param {number} startWidth - Initial container width
 * @param {number} startHeight - Initial container height
 * @param {number} deltaX - Horizontal mouse movement in pixels
 * @param {number} deltaY - Vertical mouse movement in pixels
 * @param {Object} containerPosition - Current container position (optional for constraints)
 * @param {number} containerPosition.x - Current X position
 * @param {number} containerPosition.y - Current Y position
 * @param {Object} containerUnits - Container units (optional for constraints)
 * @param {string} containerUnits.xUnit - X position unit
 * @param {string} containerUnits.yUnit - Y position unit
 * @param {string} containerUnits.widthUnit - Width unit
 * @param {string} containerUnits.heightUnit - Height unit
 * @param {Object} canvasDimensions - Canvas dimensions (optional for constraints)
 * @param {number} canvasDimensions.width - Canvas width in pixels
 * @param {number} canvasDimensions.height - Canvas height in pixels
 * @returns {{width: number, height: number}} New constrained container dimensions
 *
 * @example
 * ```tsx
 * const newDimensions = calculateResizeDimensions(
 *   'southeast',
 *   200, 150,  // current width, height
 *   50, 30,    // mouse moved 50px right, 30px down
 *   { x: 100, y: 50 }, // current position
 *   { xUnit: '%', yUnit: '%', widthUnit: '%', heightUnit: '%' },
 *   { width: 800, height: 600 } // canvas dimensions
 * );
 * // Result: constrained dimensions within canvas bounds
 * ```
 */
export function calculateResizeDimensions(
  handle: ResizeHandle,
  startWidth: number,
  startHeight: number,
  deltaX: number,
  deltaY: number,
  containerPosition?: { x: number; y: number },
  containerUnits?: { xUnit: string; yUnit: string; widthUnit: string; heightUnit: string },
  canvasDimensions?: { width: number; height: number }
): { width: number; height: number } {
  // Convert pixel deltas to percentage deltas if using percentage units
  let adjustedDeltaX = deltaX;
  let adjustedDeltaY = deltaY;

  if (containerUnits && canvasDimensions) {
    if (containerUnits.widthUnit === '%') {
      adjustedDeltaX = convertPixelDeltaToPercentage(deltaX, canvasDimensions.width);
    }
    if (containerUnits.heightUnit === '%') {
      adjustedDeltaY = convertPixelDeltaToPercentage(deltaY, canvasDimensions.height);
    }
  }

  /**
   * Calculates new dimension value with minimum constraint
   * @param startValue - Initial dimension value
   * @param delta - Change amount (positive or negative)
   * @param minValue - Minimum allowed value
   * @returns Constrained dimension value
   */
  const calculateDimension = (startValue: number, delta: number, minValue: number): number =>
    Math.max(minValue, startValue + delta);

  let newWidth = startWidth;
  let newHeight = startHeight;

  const horizontalHandles = [RESIZE_HANDLE_SOUTHEAST, RESIZE_HANDLE_NORTHEAST, RESIZE_HANDLE_EAST];
  const leftHandles = [RESIZE_HANDLE_SOUTHWEST, RESIZE_HANDLE_NORTHWEST, RESIZE_HANDLE_WEST];

  if (horizontalHandles.includes(handle)) {
    newWidth = calculateDimension(startWidth, adjustedDeltaX, MIN_CONTAINER_WIDTH);
  } else if (leftHandles.includes(handle)) {
    newWidth = calculateDimension(startWidth, -adjustedDeltaX, MIN_CONTAINER_WIDTH);
  }

  const bottomHandles = [RESIZE_HANDLE_SOUTHEAST, RESIZE_HANDLE_SOUTHWEST, RESIZE_HANDLE_SOUTH];
  const topHandles = [RESIZE_HANDLE_NORTHEAST, RESIZE_HANDLE_NORTHWEST, RESIZE_HANDLE_NORTH];

  if (bottomHandles.includes(handle)) {
    newHeight = calculateDimension(startHeight, adjustedDeltaY, MIN_CONTAINER_HEIGHT);
  } else if (topHandles.includes(handle)) {
    newHeight = calculateDimension(startHeight, -adjustedDeltaY, MIN_CONTAINER_HEIGHT);
  }

  // Apply canvas boundary constraints if position and canvas info is provided
  if (containerPosition && containerUnits && canvasDimensions) {
    const constrainedWidth = constrainSizeToCanvas(
      newWidth,
      containerUnits.widthUnit,
      containerPosition.x,
      containerUnits.xUnit,
      canvasDimensions.width
    );

    const constrainedHeight = constrainSizeToCanvas(
      newHeight,
      containerUnits.heightUnit,
      containerPosition.y,
      containerUnits.yUnit,
      canvasDimensions.height
    );

    return { width: constrainedWidth, height: constrainedHeight };
  }

  return { width: newWidth, height: newHeight };
}

/**
 * Constrains a position value to stay within canvas boundaries for responsive units
 *
 * Ensures that position values remain within bounds to prevent containers from being
 * positioned outside the visible canvas area. Only handles responsive units (%, rem, vh, vw).
 *
 * @param {number} value - Position value to constrain
 * @param {string} unit - Unit of measurement ('%', 'rem', 'vh', 'vw')
 * @param {number} containerSize - Container dimension in the same axis
 * @param {string} containerSizeUnit - Container size unit
 * @param {number} canvasSize - Canvas dimension in pixels (unused for percentage calculations)
 * @returns {number} Constrained position value
 */
export function constrainPositionToCanvas(
  value: number,
  unit: string,
  containerSize: number,
  containerSizeUnit: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  canvasSize: number
): number {
  // For responsive units (%, rem, vh, vw), ensure position + size doesn't exceed maximum percentage
  // We treat all responsive units as percentage-based for positioning constraints
  if (unit === '%' || unit === 'rem' || unit === 'vh' || unit === 'vw') {
    // For simplicity, we assume all responsive units work like percentages for positioning
    // This prevents containers from going off-screen regardless of the specific unit
    const containerSizeInPercent =
      containerSizeUnit === '%' ||
      containerSizeUnit === 'rem' ||
      containerSizeUnit === 'vh' ||
      containerSizeUnit === 'vw'
        ? containerSize
        : containerSize; // For responsive units, use the value directly

    // Constrain position to [0, MAX_PERCENTAGE - containerSizeInPercent]
    const maxPosition = Math.max(
      CANVAS_BOUNDARIES.MIN_POSITION,
      CANVAS_BOUNDARIES.MAX_PERCENTAGE - containerSizeInPercent
    );
    return Math.max(CANVAS_BOUNDARIES.MIN_POSITION, Math.min(value, maxPosition));
  }

  // Fallback for unknown units - just ensure positive values
  return Math.max(CANVAS_BOUNDARIES.MIN_POSITION, value);
}

/**
 * Constrains a container size to stay within canvas boundaries for responsive units
 *
 * Ensures that container dimensions don't exceed canvas boundaries
 * when combined with the current position. Only handles responsive units (%, rem, vh, vw).
 *
 * @param {number} size - Size value to constrain
 * @param {string} sizeUnit - Size unit ('%', 'rem', 'vh', 'vw')
 * @param {number} position - Current position in the same axis
 * @param {string} positionUnit - Position unit
 * @param {number} canvasSize - Canvas dimension in pixels (unused for percentage calculations)
 * @returns {number} Constrained size value
 */
export function constrainSizeToCanvas(
  size: number,
  sizeUnit: string,
  position: number,
  positionUnit: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  canvasSize: number
): number {
  // For responsive units (%, rem, vh, vw), ensure position + size doesn't exceed maximum percentage
  if (sizeUnit === '%' || sizeUnit === 'rem' || sizeUnit === 'vh' || sizeUnit === 'vw') {
    // For responsive units, treat position values as percentages for constraint calculation
    const positionInPercent =
      positionUnit === '%' ||
      positionUnit === 'rem' ||
      positionUnit === 'vh' ||
      positionUnit === 'vw'
        ? position
        : position; // For responsive units, use value directly

    // Calculate maximum size that fits within remaining space
    const maxSize = Math.max(
      CANVAS_BOUNDARIES.MIN_SIZE,
      CANVAS_BOUNDARIES.MAX_PERCENTAGE - positionInPercent
    );
    return Math.max(CANVAS_BOUNDARIES.MIN_SIZE, Math.min(size, maxSize)); // Min size constraint
  }

  // Fallback for unknown units - ensure minimum size
  return Math.max(CANVAS_BOUNDARIES.MIN_SIZE, size);
}

/**
 * Calculates new container position during drag operations with canvas boundary constraints
 *
 * Computes the new position by adding mouse movement deltas to the starting position,
 * then constrains the result to stay within canvas boundaries (0-100% for percentages).
 * For percentage units, applies scaling to make movements more granular and controllable.
 *
 * @param {number} startX - Initial X coordinate
 * @param {number} startY - Initial Y coordinate
 * @param {number} deltaX - Horizontal movement distance in pixels
 * @param {number} deltaY - Vertical movement distance in pixels
 * @param {Object} containerSize - Container dimensions
 * @param {number} containerSize.width - Container width
 * @param {number} containerSize.height - Container height
 * @param {Object} containerUnits - Container units
 * @param {string} containerUnits.xUnit - X position unit
 * @param {string} containerUnits.yUnit - Y position unit
 * @param {string} containerUnits.widthUnit - Width unit
 * @param {string} containerUnits.heightUnit - Height unit
 * @param {Object} canvasDimensions - Canvas dimensions in pixels
 * @param {number} canvasDimensions.width - Canvas width
 * @param {number} canvasDimensions.height - Canvas height
 * @returns {{x: number, y: number}} New constrained container position
 *
 * @example
 * ```tsx
 * const newPosition = calculateDragPosition(
 *   100, 50, 25, -10,
 *   { width: 200, height: 150 },
 *   { xUnit: '%', yUnit: '%', widthUnit: '%', heightUnit: '%' },
 *   { width: 800, height: 600 }
 * );
 * // Result: constrained position within canvas bounds
 * ```
 */
export function calculateDragPosition(
  startX: number,
  startY: number,
  deltaX: number,
  deltaY: number,
  containerSize?: { width: number; height: number },
  containerUnits?: { xUnit: string; yUnit: string; widthUnit: string; heightUnit: string },
  canvasDimensions?: { width: number; height: number }
): { x: number; y: number } {
  // Convert pixel deltas to percentage deltas if using percentage units
  let adjustedDeltaX = deltaX;
  let adjustedDeltaY = deltaY;

  if (containerUnits && canvasDimensions) {
    if (containerUnits.xUnit === '%') {
      adjustedDeltaX = convertPixelDeltaToPercentage(deltaX, canvasDimensions.width);
    }
    if (containerUnits.yUnit === '%') {
      adjustedDeltaY = convertPixelDeltaToPercentage(deltaY, canvasDimensions.height);
    }
  }

  const newX = startX + adjustedDeltaX;
  const newY = startY + adjustedDeltaY;

  // Apply constraints if container and canvas info is provided
  if (containerSize && containerUnits && canvasDimensions) {
    const constrainedX = constrainPositionToCanvas(
      newX,
      containerUnits.xUnit,
      containerSize.width,
      containerUnits.widthUnit,
      canvasDimensions.width
    );

    const constrainedY = constrainPositionToCanvas(
      newY,
      containerUnits.yUnit,
      containerSize.height,
      containerUnits.heightUnit,
      canvasDimensions.height
    );

    return { x: constrainedX, y: constrainedY };
  }

  // Fallback to unconstrained position if no constraint info provided
  return { x: newX, y: newY };
}

/**
 * Calculates Euclidean distance using Pythagorean theorem
 *
 * Computes the straight-line distance between two points using
 * the provided delta X and Y values. Useful for determining
 * drag distances, collision detection, or proximity calculations.
 *
 * @param {number} deltaX - Horizontal distance between points
 * @param {number} deltaY - Vertical distance between points
 * @returns {number} The distance between the two points
 *
 * @example
 * ```tsx
 * const distance = calculateDistance(30, 40);
 * // Result: 50 (30² + 40² = 900 + 1600 = 2500, √2500 = 50)
 * ```
 */
export function calculateDistance(deltaX: number, deltaY: number): number {
  return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
}

const DEFAULT_CONTAINER_SIZE = {
  width: DEFAULT_CONTAINER_WIDTH,
  height: DEFAULT_CONTAINER_HEIGHT,
  widthUnit: DEFAULT_CONTAINER_UNIT,
  heightUnit: DEFAULT_CONTAINER_UNIT,
};

const DEFAULT_CONTAINER_POSITION = {
  x: DEFAULT_CONTAINER_X,
  y: DEFAULT_CONTAINER_Y,
  zIndex: DEFAULT_CONTAINER_Z_INDEX,
};

/**
 * Creates a new quiz container with default properties and smart positioning
 *
 * Generates a container with default dimensions, type, and properties.
 * Uses smart positioning that offsets new containers to avoid overlap
 * with existing containers, creating a cascade effect.
 *
 * @returns {QuizContainer} A new container with unique ID and smart positioning
 *
 * @example
 * ```tsx
 * const containers = [];
 * const newContainer = createNewContainer(containers);
 * // newContainer.id; // "container_uuid..."
 * ```
 */
export function createNewContainer(): QuizContainer {
  return {
    id: generateContainerId(),
    type: QuizContainerType.QUESTION,
    position: {
      ...DEFAULT_CONTAINER_POSITION,
      x: DEFAULT_CONTAINER_POSITION.x + CONTAINER_OFFSET_STEP,
      y: DEFAULT_CONTAINER_POSITION.y + CONTAINER_OFFSET_STEP,
    },
    size: DEFAULT_CONTAINER_SIZE,
    properties: {
      xUnit: DEFAULT_CONTAINER_UNIT,
      yUnit: DEFAULT_CONTAINER_UNIT,
    },
  };
}

/**
 * Creates a new container from a dropped field with specified type and position
 *
 * Creates a container with the appropriate type based on the field being dropped,
 * positioned at the specified coordinates. This enables the "drop field to create container"
 * workflow where users can drag fields directly onto the canvas.
 *
 * @param {JsonField} field - The field being dropped
 * @param {object} position - Drop position coordinates
 * @param {number} position.x - X coordinate of drop position
 * @param {number} position.y - Y coordinate of drop position
 * @returns {QuizContainer} A new container positioned at drop location
 *
 * @example
 * ```tsx
 * const field = { path: 'quiz.title', displayName: 'Title', value: 'Quiz Title' };
 * const container = createContainerFromField(field, { x: 100, y: 50 });
 * // container.position.x; // 100
 * // container.type; // Based on field type
 * ```
 */
export function createContainerFromField(
  field: JsonField,
  position: { x: number; y: number }
): QuizContainer {
  // Determine container type based on field characteristics
  let containerType = QuizContainerType.QUESTION; // default

  if (field.path.toLowerCase().includes('button') || field.path.toLowerCase().includes('submit')) {
    containerType = QuizContainerType.NAVIGATION;
  } else if (
    field.path.toLowerCase().includes('answer') ||
    field.path.toLowerCase().includes('choice')
  ) {
    containerType = QuizContainerType.ANSWER;
  } else if (
    field.path.toLowerCase().includes('result') ||
    field.path.toLowerCase().includes('score')
  ) {
    containerType = QuizContainerType.RESULT;
  } else if (field.path.toLowerCase().includes('progress')) {
    containerType = QuizContainerType.PROGRESS;
  }

  return {
    id: generateContainerId(),
    type: containerType,
    position: {
      x: position.x,
      y: position.y,
      zIndex: DEFAULT_CONTAINER_Z_INDEX,
    },
    size: DEFAULT_CONTAINER_SIZE,
    properties: {
      xUnit: DEFAULT_CONTAINER_UNIT,
      yUnit: DEFAULT_CONTAINER_UNIT,
    },
    assignedFieldType: field.path, // Use field path as the field type identifier
    assignedField: {
      path: field.path,
      value: field.value,
      displayName: field.displayName,
    },
  };
}

/**
 * Adds a new container created from a field drop to the editor state
 *
 * Creates a container from the dropped field and adds it to the state,
 * enabling the direct field-to-container workflow.
 *
 * @param {EditorState} state - Current editor state
 * @param {JsonField} field - The field being dropped
 * @param {object} position - Drop position coordinates
 * @returns {EditorState} New state with the added container
 *
 * @example
 * ```tsx
 * const newState = addContainerFromField(currentState, field, { x: 100, y: 50 });
 * // newState.containers.length;
 * ```
 */
export function addContainerFromField(
  state: EditorState,
  field: JsonField,
  position: { x: number; y: number }
): EditorState {
  const newContainer = createContainerFromField(field, position);
  return {
    ...state,
    containers: [...state.containers, newContainer],
    selectedContainerId: newContainer.id, // Auto-select the new container
  };
}

/**
 * Adds a new container to the editor state immutably
 *
 * Creates a new container and adds it to the state while preserving
 * immutability. The new state includes the existing containers plus
 * the newly created container with smart positioning.
 *
 * @param {EditorState} state - Current editor state
 * @returns {EditorState} New state with the added container
 *
 * @example
 * ```tsx
 * const newState = addContainer(currentState);
 * // newState.containers.length;
 * ```
 */
export function addContainer(state: EditorState): EditorState {
  const newContainer = createNewContainer();
  return {
    ...state,
    containers: [...state.containers, newContainer],
  };
}

/**
 * Updates editor state to select a specific container
 *
 * Sets the selectedContainerId in the editor state, enabling
 * editing operations on the specified container. Used when
 * users click on containers to select them for editing.
 *
 * @param {EditorState} state - Current editor state
 * @param {string} containerId - ID of container to select
 * @returns {EditorState} New state with updated selection
 *
 * @example
 * ```tsx
 * const newState = selectContainer(state, 'container-123');
 * // newState.selectedContainerId;
 * ```
 */
export function selectContainer(state: EditorState, containerId: string): EditorState {
  return {
    ...state,
    selectedContainerId: containerId,
  };
}

/**
 * Updates a container's size with canvas boundary constraints
 *
 * Applies size updates while ensuring containers remain within canvas bounds.
 * The constraint logic is primarily handled in calculateResizeDimensions,
 * but this function serves as the final state update point.
 *
 * @param {EditorState} state - Current editor state
 * @param {string} containerId - ID of container to update
 * @param {Object} size - New container dimensions
 * @param {number} size.width - New width value
 * @param {number} size.height - New height value
 * @returns {EditorState} Updated state with new container size
 */
export function updateContainerSize(
  state: EditorState,
  containerId: string,
  size: { width: number; height: number }
): EditorState {
  return {
    ...state,
    containers: state.containers.map(container =>
      container.id === containerId
        ? {
            ...container,
            size: {
              ...container.size,
              width: size.width,
              height: size.height,
            },
          }
        : container
    ),
  };
}

/**
 * Updates a container's position with canvas boundary constraints
 *
 * Applies position updates while ensuring containers remain within canvas bounds.
 * Uses percentage constraints (0-100%) for percentage units and pixel constraints
 * for pixel units based on canvas dimensions.
 *
 * @param {EditorState} state - Current editor state
 * @param {string} containerId - ID of container to update
 * @param {Object} position - New position coordinates
 * @param {number} position.x - New X coordinate
 * @param {number} position.y - New Y coordinate
 * @returns {EditorState} Updated state with constrained position
 */
export function updateContainerPosition(
  state: EditorState,
  containerId: string,
  position: { x: number; y: number }
): EditorState {
  return {
    ...state,
    containers: state.containers.map(container => {
      if (container.id !== containerId) {
        return container;
      }

      // For now, apply the position directly since constraints are handled
      // in the calculation functions. Future enhancement could add canvas
      // dimensions to state for additional validation here.
      return {
        ...container,
        position: {
          ...container.position,
          x: position.x,
          y: position.y,
        },
      };
    }),
  };
}

/**
 * Deletes a container from the editor state
 *
 * Removes the specified container from the state and clears the selection
 * if the deleted container was currently selected.
 *
 * @param {EditorState} state - Current editor state
 * @param {string} containerId - ID of container to delete
 * @returns {EditorState} New state with the container removed
 */
export function deleteContainer(state: EditorState, containerId: string): EditorState {
  return {
    ...state,
    containers: state.containers.filter(container => container.id !== containerId),
    selectedContainerId:
      state.selectedContainerId === containerId ? null : state.selectedContainerId,
  };
}

/**
 * Duplicates a container in the editor state
 *
 * Creates a copy of the specified container with a new ID and offset position
 * to avoid overlap with the original container.
 *
 * @param {EditorState} state - Current editor state
 * @param {string} containerId - ID of container to duplicate
 * @returns {EditorState} New state with the duplicated container added
 */
export function duplicateContainer(state: EditorState, containerId: string): EditorState {
  const containerToDuplicate = state.containers.find(container => container.id === containerId);

  if (!containerToDuplicate) {
    return state;
  }

  const duplicatedContainer: QuizContainer = {
    ...containerToDuplicate,
    id: generateContainerId(),
    position: {
      ...containerToDuplicate.position,
      x: containerToDuplicate.position.x + CONTAINER_OFFSET_STEP,
      y: containerToDuplicate.position.y + CONTAINER_OFFSET_STEP,
    },
  };

  return {
    ...state,
    containers: [...state.containers, duplicatedContainer],
    selectedContainerId: duplicatedContainer.id,
  };
}

/**
 * Sets the current template ID in the editor state
 */
export function setCurrentTemplate(state: EditorState, templateId: string | null): EditorState {
  return {
    ...state,
    currentTemplateId: templateId,
  };
}

/**
 * Loads a template into the editor state and field assignments
 * @param state Current editor state
 * @param templateId Template ID to load
 * @param loadFieldAssignments Callback to load field assignments into context
 * @returns Updated editor state
 */
export function loadTemplate(
  state: EditorState,
  templateId: string,
  loadFieldAssignments?: (assignments: JsonFieldAssignment[]) => void
): EditorState {
  // First try to get unified template
  const existingQuiz = getQuizById(templateId);
  const unifiedTemplate = existingQuiz ? convertQuizToUnifiedTemplate(existingQuiz) : null;
  if (unifiedTemplate) {
    // Load field assignments if callback is provided
    if (loadFieldAssignments) {
      const fieldAssignments = unifiedTemplate.containers
        .filter(container => container.assignedField)
        .map(container => {
          const field = container.assignedField!;
          return {
            fieldPath: field.path,
            fieldValue: field.value,
            containerId: container.id,
            fieldStyles: field.fieldStyles,
            progressBarStyles: field.progressBarStyles,
            buttonStyles: field.buttonStyles,
            logoStyles: field.logoStyles,
            inputStyles: field.inputStyles,
            questionStyles: field.questionStyles,
          };
        });
      loadFieldAssignments(fieldAssignments);
    }

    return {
      ...state,
      containers: unifiedTemplate.containers,
      currentTemplateId: templateId,
      selectedContainerId: null,
    };
  }

  // Fallback to legacy template system
  const legacyTemplate = getContainerTemplateById(templateId);
  if (!legacyTemplate) {
    return state;
  }

  // Load field assignments if callback is provided
  if (loadFieldAssignments) {
    const fieldAssignments = legacyTemplate.containers
      .filter(container => container.assignedField)
      .map(container => {
        const field = container.assignedField!;
        return {
          fieldPath: field.path,
          fieldValue: field.value,
          containerId: container.id,
          fieldStyles: field.fieldStyles,
          progressBarStyles: field.progressBarStyles,
          buttonStyles: field.buttonStyles,
          logoStyles: field.logoStyles,
          inputStyles: field.inputStyles,
          questionStyles: field.questionStyles,
        };
      });
    loadFieldAssignments(fieldAssignments);
  }

  return {
    ...state,
    containers: legacyTemplate.containers,
    currentTemplateId: templateId,
    selectedContainerId: null,
  };
}

/**
 * Saves the current containers as a template (improved version)
 * Returns success/error messages for UI display
 */
export function saveTemplate(
  containers: QuizContainer[],
  currentTemplateId?: string | null
): { success: boolean; message: string } {
  try {
    if (containers.length === 0) {
      return { success: false, message: TEMPLATE_ERROR_MESSAGES.NO_CONTAINERS };
    }

    // If we have a current template ID, update the existing template
    if (currentTemplateId) {
      const updatedTemplate = updateExistingTemplate(
        currentTemplateId,
        containers,
        TEMPLATE_OPERATIONS.REPLACE
      );
      if (updatedTemplate) {
        return { success: true, message: TEMPLATE_SUCCESS_MESSAGES.SAVE_SUCCESS };
      } else {
        // Template doesn't exist anymore, return error
        return {
          success: false,
          message: TEMPLATE_ERROR_MESSAGES.NOT_FOUND,
        };
      }
    } else {
      // Create a new template
      return saveNewTemplate(containers);
    }
  } catch (error) {
    return {
      success: false,
      message: `${TEMPLATE_ERROR_MESSAGES.SAVE_FAILED_PREFIX}${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

/**
 * Starts a new template (clears current template tracking)
 */
export function startNewTemplate(state: EditorState): EditorState {
  return {
    ...state,
    currentTemplateId: null,
  };
}

/**
 * Forces creation of a new template regardless of current template state
 * Returns success/error messages for UI display and the new template ID
 */
export function forceCreateNewTemplate(containers: QuizContainer[]): {
  success: boolean;
  message: string;
  templateId?: string;
} {
  try {
    if (containers.length === 0) {
      return { success: false, message: TEMPLATE_ERROR_MESSAGES.NO_CONTAINERS };
    }

    const result = saveNewTemplate(containers);
    if (result.success) {
      // Get the most recent template (which should be the one we just created)
      const newTemplate = getMostRecentContainerTemplate();
      return {
        success: true,
        message: result.message,
        templateId: newTemplate?.id,
      };
    }
    return result;
  } catch (error) {
    return {
      success: false,
      message: `${TEMPLATE_ERROR_MESSAGES.CREATE_FAILED_PREFIX}${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

/**
 * Creates and saves a new template
 */
function saveNewTemplate(containers: QuizContainer[]): { success: boolean; message: string } {
  const containerCount = containers.length;
  const templateDescription =
    containerCount === 1
      ? TEMPLATE_NAMING.DESCRIPTION_SINGLE
      : `${TEMPLATE_NAMING.DESCRIPTION_PREFIX}${TEMPLATE_NAMING.SPACE_CHARACTER}${containerCount}${TEMPLATE_NAMING.SPACE_CHARACTER}${TEMPLATE_NAMING.DESCRIPTION_MULTIPLE}`;

  const template = createTemplateFromContainers(
    containers,
    `${TEMPLATE_NAMING.DEFAULT_NAME}${TEMPLATE_NAMING.NAME_SEPARATOR}${new Date().toLocaleString(undefined, DEFAULT_DATE_FORMAT_OPTIONS)}`,
    templateDescription
  );

  saveContainerTemplate(template);
  return { success: true, message: TEMPLATE_SUCCESS_MESSAGES.SAVE_SUCCESS };
}

/**
 * Checks if URL is a video file based on extension
 */
export function isVideoUrl(url: string): boolean {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  return VIDEO_EXTENSIONS.some(ext => lowerUrl.includes(ext));
}

/**
 * Checks if URL is an image file based on extension or data URI
 */
export function isImageUrl(url: string): boolean {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  return (
    IMAGE_EXTENSIONS.some(ext => lowerUrl.includes(ext)) ||
    lowerUrl.includes(IMAGE_KEYWORD) ||
    lowerUrl.startsWith(DATA_IMAGE_PREFIX)
  );
}

/**
 * Checks if URL is any type of media file (image or video)
 */
export function isMediaUrl(url: string): boolean {
  return isImageUrl(url) || isVideoUrl(url);
}

// Button Utility Functions

/**
 * Determines button content based on field path and value
 */
export function getButtonContent(
  fieldPath: string,
  fieldValue: unknown,
  fieldDisplayName: string,
  buttonStyles: {
    continueButton: string;
    backButton: string;
    customButton: string;
  }
): ButtonContent {
  switch (fieldPath) {
    case COMPONENT_CONTINUE_BUTTON_PATH:
      return {
        type: ComponentType.CONTINUE_BUTTON,
        text: 'Continue',
        className: buttonStyles.continueButton,
      };
    case COMPONENT_BACK_BUTTON_PATH:
      return {
        type: ComponentType.BACK_BUTTON,
        text: 'Back',
        className: buttonStyles.backButton,
      };
    default:
      return {
        type: 'custom',
        text: String(fieldValue || fieldDisplayName),
        className: buttonStyles.customButton,
      };
  }
}
// Draggable JSON Field Utility Functions

/**
 * Generates CSS class names for the draggable field container
 */
export function generateDraggableFieldClassName(
  isAssigned: boolean,
  baseClasses: string,
  assignedClass: string
): string {
  return isAssigned ? `${baseClasses} ${assignedClass}` : baseClasses;
}

/**
 * Generates tooltip text for the draggable field
 */
export function generateDraggableFieldTooltip(
  isAssigned: boolean,
  fieldDisplayName: string,
  fieldAssignments: Array<{ containerId: string }>,
  dragTooltipTemplate: string
): string {
  if (!isAssigned) {
    return dragTooltipTemplate.replace('{fieldName}', fieldDisplayName);
  }

  const containerCount = fieldAssignments.length;
  const containerText = containerCount > 1 ? 's' : '';
  const containerIds = fieldAssignments.map(assignment => assignment.containerId).join(', ');

  return `"${fieldDisplayName}" is assigned to ${containerCount} container${containerText}: ${containerIds}`;
}

/**
 * Generates inline styles for the draggable field
 */
export function generateDraggableFieldStyles(cursor: string, opacity: number): React.CSSProperties {
  return {
    cursor,
    opacity,
  };
}

// Logo Preview Utility Functions

/**
 * Determines logo content based on field path and value
 */
export function getLogoContent(
  fieldPath: string,
  fieldValue: unknown,
  fieldDisplayName: string,
  logoPath: string,
  logoType: string,
  customType: string,
  defaultAltText: string
): LogoContent {
  const mediaUrl = typeof fieldValue === 'string' ? fieldValue : '';

  return {
    type: fieldPath === logoPath ? logoType : customType,
    url: mediaUrl,
    alt: fieldDisplayName || defaultAltText,
    isVideo: mediaUrl ? isVideoUrl(mediaUrl) : false,
    isImage: mediaUrl ? isImageUrl(mediaUrl) : false,
  };
}

/**
 * Determines which render method to use for logo preview
 */
export function determineLogoRenderMethod(
  hasUrl: boolean,
  isVideo: boolean,
  isImage: boolean,
  hasVideoError: boolean,
  hasImageError: boolean
): MediaRenderMethod {
  if (!hasUrl) return MediaRenderMethod.PLACEHOLDER;
  if (isVideo && !hasVideoError) return MediaRenderMethod.VIDEO;
  if (isImage && !hasImageError) return MediaRenderMethod.IMAGE;
  return MediaRenderMethod.PLACEHOLDER;
}

/**
 * Parses numeric value from unknown field value
 */
export function parseNumericValue(value: unknown): number {
  if (typeof value === 'number') {
    return value;
  }
  if (typeof value === 'string') {
    return parseFloat(value) || 0;
  }
  return 0;
}

/**
 * Clamps a value between min and max
 */
export function clampValue(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calculates question-based progress percentage
 * @param currentQuestionIndex - Current question index (0-based)
 * @param totalQuestions - Total number of questions
 * @returns Progress percentage (0-100)
 */
export function calculateQuestionProgress(
  currentQuestionIndex: number,
  totalQuestions: number
): number {
  if (totalQuestions <= 0) return 0;
  if (currentQuestionIndex < 0) return 0;
  if (currentQuestionIndex >= totalQuestions) return PROGRESS_CALCULATION.MAX_PROGRESS;

  return Math.round(
    ((currentQuestionIndex + 1) / totalQuestions) * PROGRESS_CALCULATION.PERCENTAGE_BASE
  );
}

/**
 * Extracts question information from JSON data
 * @param jsonData - The uploaded JSON data
 * @returns Object with current question index and total questions
 */
export function extractQuestionInfo(jsonData: unknown): {
  currentQuestionIndex: number;
  totalQuestions: number;
} {
  if (!jsonData || typeof jsonData !== 'object') {
    return { currentQuestionIndex: 0, totalQuestions: 1 };
  }

  const data = jsonData as Record<string, unknown>;

  // Check if it's a questions array format
  if (data.questions && Array.isArray(data.questions)) {
    return {
      currentQuestionIndex: 0,
      totalQuestions: data.questions.length,
    };
  }

  // Check for current question indicator
  let currentIndex = 0;
  if (typeof data.currentQuestion === 'number') {
    currentIndex = data.currentQuestion;
  } else if (typeof data.questionIndex === 'number') {
    currentIndex = data.questionIndex;
  }

  // Count total questions by looking for question-related fields
  let totalCount = 1;
  const questionKeys = Object.keys(data).filter(
    key => key.toLowerCase().includes('question') || key.startsWith('q') || key.match(/^\d+$/) // numeric keys might represent questions
  );

  if (questionKeys.length > 0) {
    totalCount = Math.max(questionKeys.length, totalCount);
  }

  return {
    currentQuestionIndex: Math.max(0, currentIndex),
    totalQuestions: Math.max(1, totalCount),
  };
}

/**
 * Determines progress bar content based on field path and value with enhanced question calculation
 */
export function getProgressBarContent(
  fieldPath: string,
  fieldValue: unknown,
  fieldDisplayName: string,
  progressBarPath: string,
  progressPercentagePath: string,
  progressBarType: string,
  progressPercentageType: string,
  customType: string,
  defaultLabel: string,
  primaryColor: string,
  successColor: string,
  minValue: number,
  maxValue: number,
  jsonData?: unknown,
  currentScreenIndex?: number,
  totalScreens?: number
): ProgressBarContent {
  // Enhanced progress calculation for question-based progress
  const shouldCalculateQuestionProgress =
    fieldPath === progressBarPath ||
    fieldPath === progressPercentagePath ||
    fieldPath.includes('progress') ||
    fieldPath.includes('percentage');

  if (
    shouldCalculateQuestionProgress &&
    (jsonData || (currentScreenIndex !== undefined && totalScreens !== undefined))
  ) {
    let calculatedPercentage: number;
    let calculatedLabel: string;

    // Use screen-based calculation if available
    if (currentScreenIndex !== undefined && totalScreens !== undefined && totalScreens > 1) {
      calculatedPercentage = calculateQuestionProgress(currentScreenIndex, totalScreens);
      calculatedLabel = `Question ${currentScreenIndex + 1} of ${totalScreens}`;
    } else if (jsonData) {
      // Use JSON data-based calculation
      const { currentQuestionIndex, totalQuestions } = extractQuestionInfo(jsonData);
      calculatedPercentage = calculateQuestionProgress(currentQuestionIndex, totalQuestions);
      calculatedLabel = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
    } else {
      calculatedPercentage = parseNumericValue(fieldValue);
      calculatedLabel = defaultLabel;
    }

    return {
      type: fieldPath === progressBarPath ? progressBarType : progressPercentageType,
      percentage: calculatedPercentage,
      label: calculatedLabel,
      showPercentage: true,
      animated: true,
      color: fieldPath === progressBarPath ? primaryColor : successColor,
    };
  }

  // Original logic for non-question-based progress
  switch (fieldPath) {
    case progressBarPath:
      return {
        type: progressBarType,
        percentage: parseNumericValue(fieldValue),
        label: defaultLabel,
        showPercentage: true,
        animated: true,
        color: primaryColor,
      };
    case progressPercentagePath:
      return {
        type: progressPercentageType,
        percentage: parseNumericValue(fieldValue),
        label: defaultLabel,
        showPercentage: true,
        animated: false,
        color: successColor,
      };
    default: {
      const numericValue = parseNumericValue(fieldValue);
      return {
        type: customType,
        percentage: clampValue(numericValue, minValue, maxValue),
        label: fieldDisplayName,
        showPercentage: true,
        animated: false,
        color: primaryColor,
      };
    }
  }
}

/**
 * Checks if a field should be blacklisted from the sidebar
 * @param fieldPath The field path to check
 * @returns True if the field should be hidden
 */

export function isFieldBlacklisted(fieldPath: string): boolean {
  // Extract the field name from the path
  const fieldName = fieldPath.split('.').pop() || '';

  // Split the path to check for nested blacklisted fields
  const pathParts = fieldPath.split('.');

  // Special exception: allow screen_container_id for screen navigation
  if (fieldName === 'screen_container_id') {
    return false;
  }

  // Check if any part of the path contains blacklisted field names
  // This handles nested objects like validation_rules.min_length, regex.title, etc.
  for (const part of pathParts) {
    if (FIELD_BLACKLIST.includes(part as (typeof FIELD_BLACKLIST)[number])) {
      return true;
    }
  }

  // Check against simple field name blacklist (final field name)
  if (FIELD_BLACKLIST.includes(fieldName as (typeof FIELD_BLACKLIST)[number])) {
    return true;
  }

  // Check against path patterns
  for (const pattern of FIELD_BLACKLIST_PATTERNS) {
    if (pattern.test(fieldPath)) {
      return true;
    }
  }

  return false;
}
