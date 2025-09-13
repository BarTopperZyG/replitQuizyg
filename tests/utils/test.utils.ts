import { act } from '@testing-library/react';
import {
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_WIDTH,
  DEFAULT_CONTAINER_X,
  DEFAULT_CONTAINER_Y,
  DEFAULT_CONTAINER_Z_INDEX,
  PIXEL_UNIT,
  TEST_CONTAINER_HEIGHT_LARGE,
  TEST_CONTAINER_WIDTH_LARGE,
  TEST_CONTAINER_X_OFFSET,
  TEST_CONTAINER_Y_OFFSET,
  TEST_CONTAINER_Z_INDEX_HIGH,
} from '../../app/editor-template/constants/container.constants';
import { QuizContainer, QuizContainerType } from '../../app/editor-template/types/editor.types';

// Test timing constants
export const TEST_TIMING = {
  SHORT_DELAY: 10,
  MEDIUM_DELAY: 50,
  LONG_DELAY: 100,
  DEFAULT_TIMEOUT: 1000,
} as const;

// Test interaction constants
export const TEST_MOUSE_POSITIONS = {
  START_X: 100,
  START_Y: 100,
  MOVED_X: 110,
  MOVED_Y: 110,
  LARGE_MOVE_X: 115,
  LARGE_MOVE_Y: 115,
  TARGET_X: 150,
  TARGET_Y: 150,
} as const;

// Test container factory functions
export const createMockContainer = (overrides: Partial<QuizContainer> = {}): QuizContainer => ({
  id: 'test-container-id',
  type: QuizContainerType.QUESTION,
  position: {
    x: TEST_CONTAINER_X_OFFSET,
    y: TEST_CONTAINER_Y_OFFSET,
    zIndex: TEST_CONTAINER_Z_INDEX_HIGH,
  },
  size: {
    width: TEST_CONTAINER_WIDTH_LARGE,
    height: TEST_CONTAINER_HEIGHT_LARGE,
    widthUnit: PIXEL_UNIT,
    heightUnit: PIXEL_UNIT,
  },
  properties: {},
  ...overrides,
});

export const createDefaultContainer = (overrides: Partial<QuizContainer> = {}): QuizContainer => ({
  id: 'default-container',
  type: QuizContainerType.QUESTION,
  position: {
    x: DEFAULT_CONTAINER_X,
    y: DEFAULT_CONTAINER_Y,
    zIndex: DEFAULT_CONTAINER_Z_INDEX,
  },
  size: {
    width: DEFAULT_CONTAINER_WIDTH,
    height: DEFAULT_CONTAINER_HEIGHT,
    widthUnit: PIXEL_UNIT,
    heightUnit: PIXEL_UNIT,
  },
  properties: {},
  ...overrides,
});

// Enhanced test utility functions
export async function testWaitAndValidate(
  testFn: () => Promise<void>,
  validateFn: () => Promise<void>,
  timeout: number = TEST_TIMING.SHORT_DELAY
): Promise<void> {
  return testFn()
    .then(() => new Promise(resolve => setTimeout(resolve, timeout)))
    .then(() => validateFn());
}

export async function actWithDelay(
  fn: () => void,
  delay: number = TEST_TIMING.SHORT_DELAY
): Promise<void> {
  return act(async () => {
    fn();
    await new Promise(resolve => setTimeout(resolve, delay));
  });
}

export async function waitForState(delay: number = TEST_TIMING.SHORT_DELAY): Promise<void> {
  return act(async () => {
    await new Promise(resolve => setTimeout(resolve, delay));
  });
}

// Drag and drop test helpers
export const dragTestHelpers = {
  startDrag: (
    element: Element,
    x: number = TEST_MOUSE_POSITIONS.START_X,
    y: number = TEST_MOUSE_POSITIONS.START_Y
  ) => {
    const { fireEvent } = require('@testing-library/react');
    fireEvent.mouseDown(element, { clientX: x, clientY: y });
  },

  moveMouse: (
    x: number = TEST_MOUSE_POSITIONS.MOVED_X,
    y: number = TEST_MOUSE_POSITIONS.MOVED_Y
  ) => {
    const { fireEvent } = require('@testing-library/react');
    fireEvent.mouseMove(document, { clientX: x, clientY: y });
  },

  endDrag: () => {
    const { fireEvent } = require('@testing-library/react');
    fireEvent.mouseUp(document);
  },

  performDragSequence: async (
    element: Element,
    targetX: number = TEST_MOUSE_POSITIONS.MOVED_X,
    targetY: number = TEST_MOUSE_POSITIONS.MOVED_Y
  ) => {
    dragTestHelpers.startDrag(element);
    dragTestHelpers.moveMouse(targetX, targetY);
    await waitForState(TEST_TIMING.SHORT_DELAY);
    dragTestHelpers.endDrag();
    await waitForState(TEST_TIMING.SHORT_DELAY);
  },
};
