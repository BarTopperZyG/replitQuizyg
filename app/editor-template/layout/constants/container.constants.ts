/**
 * Container Constants
 * Contains constants specific to container components and functionality
 */

// Default Container Dimensions (responsive units - percentage-based)
export const DEFAULT_CONTAINER_WIDTH = 30;
export const DEFAULT_CONTAINER_HEIGHT = 20;

// Default Container Position (responsive units - 50% x 50% y)
export const DEFAULT_CONTAINER_X = 50;
export const DEFAULT_CONTAINER_Y = 50;
export const DEFAULT_CONTAINER_Z_INDEX = 1;

// Container Positioning (responsive units - percentage-based offset)
export const CONTAINER_OFFSET_STEP = 5;

// CSS Units
export const PIXEL_UNIT = 'px';
export const DEFAULT_CONTAINER_UNIT = '%';

// Container Properties
export const EMPTY_PROPERTIES_OBJECT = {};

// Container CSS Classes
export const CONTAINER_CSS_CLASS = 'container';
export const SELECTED_CSS_CLASS = 'selected';
export const LABEL_CSS_CLASS = 'label';

// Container Test ID Prefix
export const CONTAINER_TEST_ID_PREFIX = 'container-';

// String Manipulation Constants
export const FIRST_CHARACTER_INDEX = 0;
export const SECOND_CHARACTER_INDEX = 1;

// Position Type Constants
export const ABSOLUTE_POSITION_TYPE = 'absolute';
export const RELATIVE_POSITION_TYPE = 'relative';
export const STATIC_POSITION_TYPE = 'static';
export const FIXED_POSITION_TYPE = 'fixed';
export const STICKY_POSITION_TYPE = 'sticky';
export const REFLOW_POSITION_TYPE = 'reflow';
export const TABLE_POSITION_TYPE = 'table';

// Array Index Constants
export const FIRST_ARRAY_INDEX = 0;
export const EMPTY_ARRAY_LENGTH = 0;

// Test Constants
export const TEST_CONTAINER_WIDTH_LARGE = 300;
export const TEST_CONTAINER_HEIGHT_LARGE = 150;
export const TEST_CONTAINER_X_OFFSET = 100;
export const TEST_CONTAINER_Y_OFFSET = 200;
export const TEST_CONTAINER_Z_INDEX_HIGH = 2;
export const TEST_CONTAINER_WIDTH_SMALL = 200;
export const TEST_CONTAINER_HEIGHT_SMALL = 100;
export const TEST_EXPECTED_CALL_COUNT_SINGLE = 1;
export const TEST_EXPECTED_CALL_COUNT_TRIPLE = 3;
export const TEST_CONTAINER_X_OFFSET_SECOND = 200;
export const TEST_CONTAINER_Y_OFFSET_SECOND = 200;

// Resize Constants (responsive units - percentage-based)
export const MIN_CONTAINER_WIDTH = 5; // 5% minimum width
export const MIN_CONTAINER_HEIGHT = 3; // 3% minimum height
export const RESIZE_THROTTLE_DELAY = 16; // ~60fps
export const RESIZE_HANDLE_SIZE_CORNER = 10;
export const RESIZE_HANDLE_SIZE_EDGE_LARGE = 10;
export const RESIZE_HANDLE_SIZE_EDGE_SMALL = 6;
export const RESIZE_HANDLE_OFFSET = -5;

// CSS Transition Constants
export const CONTAINER_TRANSITION_DURATION = '0.15s';
export const CONTAINER_TRANSITION_TIMING = 'cubic-bezier(0.4, 0, 0.2, 1)';
export const HANDLE_TRANSITION_DURATION = '0.2s';

// Resize Handle Types
export const RESIZE_HANDLE_NORTHWEST = 'nw';
export const RESIZE_HANDLE_NORTHEAST = 'ne';
export const RESIZE_HANDLE_SOUTHWEST = 'sw';
export const RESIZE_HANDLE_SOUTHEAST = 'se';
export const RESIZE_HANDLE_NORTH = 'n';
export const RESIZE_HANDLE_SOUTH = 's';
export const RESIZE_HANDLE_EAST = 'e';
export const RESIZE_HANDLE_WEST = 'w';

// Resize Handle Set
export const RESIZE_HANDLES = {
  NORTHWEST: RESIZE_HANDLE_NORTHWEST,
  NORTHEAST: RESIZE_HANDLE_NORTHEAST,
  SOUTHWEST: RESIZE_HANDLE_SOUTHWEST,
  SOUTHEAST: RESIZE_HANDLE_SOUTHEAST,
  NORTH: RESIZE_HANDLE_NORTH,
  SOUTH: RESIZE_HANDLE_SOUTH,
  EAST: RESIZE_HANDLE_EAST,
  WEST: RESIZE_HANDLE_WEST,
} as const;

// CSS Style Constants
export const USER_SELECT_NONE = 'none';
export const CURSOR_EMPTY = '';
export const CURSOR_MOVE = 'move';
export const CURSOR_GRAB = 'grab';
export const CURSOR_GRABBING = 'grabbing';
export const OPACITY_HIDDEN = 0;
export const OPACITY_SELECTED = 0.7;
export const OPACITY_HOVER = 0.9;
export const OPACITY_FULL = 1;
export const OPACITY_DRAGGING = 0.8;
export const TRANSFORM_SCALE_HOVER = 1.15;
export const TRANSFORM_SCALE_ACTIVE = 1.1;
export const TRANSFORM_SCALE_RESIZING = 1.2;
export const TRANSFORM_SCALE_DRAGGING = 1.02;

// Drag and Drop Constants
export const DRAG_THRESHOLD = 5;
export const DRAG_THROTTLE_DELAY = 16;
export const DRAG_Z_INDEX_OFFSET = 1000;
