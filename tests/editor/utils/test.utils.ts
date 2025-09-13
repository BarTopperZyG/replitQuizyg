/**
 * Test utility functions for editor tests
 * Common helper functions to reduce code duplication across editor test files
 */

import { vi } from 'vitest';
import {
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_WIDTH,
  DEFAULT_CONTAINER_X,
  DEFAULT_CONTAINER_Y,
  DEFAULT_CONTAINER_Z_INDEX,
  PIXEL_UNIT,
} from '../../../app/editor-template/constants/container.constants';
import { QuizContainer, QuizContainerType } from '../../../app/editor-template/types/editor.types';
import {
  CONSOLE_ERROR,
  CONSOLE_LOG,
  CONSOLE_WARN,
  EXISTING_TEMPLATE_DESCRIPTION,
  EXISTING_TEMPLATE_ID,
  EXISTING_TEMPLATE_NAME,
  GENERATED_CONTAINER_ID,
  NEW_TEMPLATE_ID,
  NEW_TEMPLATE_NAME,
  SAMPLE_CONTAINER_ID,
  TEMPLATE_DESCRIPTION_SINGLE,
} from '../constants/test.constants';

/**
 * Creates a mock container with default values and optional overrides
 */
export const createMockContainer = (overrides: Partial<QuizContainer> = {}): QuizContainer => ({
  id: SAMPLE_CONTAINER_ID,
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

/**
 * Creates a default container for testing with optional overrides
 */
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

/**
 * Creates a mock template object for testing
 */
export const createMockTemplate = (overrides: any = {}) => ({
  id: NEW_TEMPLATE_ID,
  name: NEW_TEMPLATE_NAME,
  containers: [],
  createdAt: Date.now(),
  description: TEMPLATE_DESCRIPTION_SINGLE,
  ...overrides,
});

/**
 * Creates a mock existing template object for testing
 */
export const createMockExistingTemplate = (overrides: any = {}) => ({
  id: EXISTING_TEMPLATE_ID,
  name: EXISTING_TEMPLATE_NAME,
  containers: [],
  createdAt: Date.now() - 1000,
  description: EXISTING_TEMPLATE_DESCRIPTION,
  ...overrides,
});

/**
 * Creates a mock hook return object for editor state
 */
export const createMockEditorState = (overrides: any = {}) => ({
  containers: [],
  selectedContainerId: null,
  isDragging: false,
  ...overrides,
});

/**
 * Creates a mock setState function for testing
 */
export const createMockSetState = () => vi.fn();

/**
 * Sets up console method mocks to avoid test noise
 */
export const setupConsoleMocks = () => {
  vi.spyOn(console, CONSOLE_LOG).mockImplementation(() => {});
  vi.spyOn(console, CONSOLE_WARN).mockImplementation(() => {});
  vi.spyOn(console, CONSOLE_ERROR).mockImplementation(() => {});
};

/**
 * Restores all mocked functions
 */
export const restoreAllMocks = () => {
  vi.restoreAllMocks();
};

/**
 * Creates a mock template storage module
 */
export const createMockTemplateStorage = () => ({
  createTemplateFromContainers: vi.fn(),
  getMostRecentTemplate: vi.fn(),
  saveContainerTemplate: vi.fn(),
  updateExistingTemplate: vi.fn(),
});

/**
 * Creates a mock container with generated ID
 */
export const createGeneratedContainer = (overrides: Partial<QuizContainer> = {}): QuizContainer =>
  createDefaultContainer({
    id: GENERATED_CONTAINER_ID,
    ...overrides,
  });

/**
 * Waits for a specified amount of time (for testing async operations)
 */
export const waitFor = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Creates a mock file list for drag and drop testing
 */
export const createMockFileList = (files: File[] = []): FileList =>
  ({
    ...files,
    length: files.length,
    item: (index: number) => files[index] || null,
    [Symbol.iterator]: function* () {
      yield* files;
    },
  }) as FileList;

/**
 * Helper to generate template description based on container count
 */
export const generateTemplateDescription = (count: number): string =>
  `Template with ${count} container${count === 1 ? '' : 's'}`;

/**
 * Creates multiple containers for testing
 */
export const createMultipleContainers = (count: number): QuizContainer[] =>
  Array.from({ length: count }, (_, index) =>
    createDefaultContainer({ id: `container-${index + 1}` })
  );
