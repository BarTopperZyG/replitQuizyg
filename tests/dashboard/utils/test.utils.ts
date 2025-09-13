/**
 * Test utility functions for dashboard tests
 * Common helper functions to reduce code duplication across test files
 */

import { vi } from 'vitest';
import { TEST_CONSTANTS } from '../constants/test.constants';

/**
 * Creates a test file with the specified content, name, and type
 */
export const createTestFile = (
  content: string,
  name: string,
  type: string = TEST_CONSTANTS.MIME_TYPES.JSON
): File => new File([content], name, { type, lastModified: Date.now() });

/**
 * Creates a large file that exceeds the maximum file size limit
 */
export const createLargeFile = (maxFileSize: number): File =>
  createTestFile(
    new Array(maxFileSize + 1).fill(TEST_CONSTANTS.TEST_DATA_GENERATION.FILL_CHAR).join(''),
    TEST_CONSTANTS.FILE_NAMES.LARGE_JSON
  );

/**
 * Creates a mock FileList from an array of files
 */
export const createMockFileList = (files: File[]): FileList =>
  ({
    ...files,
    length: files.length,
    item: (index: number) => files[index] || null,
    [Symbol.iterator]: function* () {
      yield* files;
    },
  }) as FileList;

/**
 * Creates a mock drag event with optional files
 */
export const createMockDragEvent = (files: File[] = []): Partial<React.DragEvent> => ({
  preventDefault: vi.fn(),
  stopPropagation: vi.fn(),
  dataTransfer: {
    files: createMockFileList(files),
  } as unknown as DataTransfer,
});

/**
 * Creates a mock hook return object with optional overrides
 */
export const createMockHookReturn = <T extends Record<string, any>>(
  overrides: Partial<T> = {}
) => ({
  file: null,
  isUploading: false,
  error: null,
  uploadFile: vi.fn(),
  clearFile: vi.fn(),
  clearError: vi.fn(),
  ...overrides,
});

/**
 * Creates an empty FileList for testing no file selected scenarios
 */
export const createEmptyFileList = (): FileList =>
  ({
    length: 0,
    item: () => null,
    [Symbol.iterator]: function* () {},
  }) as FileList;
