/**
 * Tests for dashboard custom hooks
 * Tests useFileUpload and useDragAndDrop hooks following BDD structure
 */

import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  FILE_TOO_LARGE_MESSAGE,
  INVALID_JSON_MESSAGE,
  MAX_FILE_SIZE_BYTES,
} from '../../../app/dashboard/constants/dashboard.constants';
import { useDragAndDrop } from '../../../app/dashboard/hooks/useDragAndDrop';
import { useFileUpload } from '../../../app/dashboard/hooks/useFileUpload';
import { TEST_CONSTANTS } from '../constants/test.constants';
import {
  createLargeFile,
  createMockDragEvent,
  createMockFileList,
  createTestFile,
} from '../utils/test.utils';

const MAX_FILE_SIZE = MAX_FILE_SIZE_BYTES;

describe('useFileUpload', () => {
  describe('Sanity Tests', () => {
    it('should initialize with correct default state and handle valid upload', async () => {
      const { result } = renderHook(() => useFileUpload());

      // Initial state
      expect(result.current.file).toBeNull();
      expect(result.current.isUploading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(typeof result.current.uploadFile).toBe(TEST_CONSTANTS.TEXT_CONTENT.FUNCTION);
      expect(typeof result.current.clearFile).toBe(TEST_CONSTANTS.TEXT_CONTENT.FUNCTION);
      expect(typeof result.current.clearError).toBe(TEST_CONSTANTS.TEXT_CONTENT.FUNCTION);

      // Upload valid file
      const validFile = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.VALID,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      act(() => {
        result.current.uploadFile(validFile);
      });

      expect(result.current.isUploading).toBe(true);

      await waitFor(() => {
        expect(result.current.isUploading).toBe(false);
        expect(result.current.file).not.toBeNull();
        expect(result.current.error).toBeNull();
      });

      expect(result.current.file?.name).toBe(TEST_CONSTANTS.FILE_NAMES.TEST_JSON);
      expect(result.current.file?.content).toBe(TEST_CONSTANTS.JSON_CONTENT.VALID);
    });
  });

  describe('Error Handling', () => {
    it('should handle various error scenarios', async () => {
      const errorCases = [
        { file: createLargeFile(MAX_FILE_SIZE), expectedError: FILE_TOO_LARGE_MESSAGE },
        {
          file: createTestFile(
            TEST_CONSTANTS.JSON_CONTENT.INVALID,
            TEST_CONSTANTS.FILE_NAMES.INVALID_JSON
          ),
          expectedError: TEST_CONSTANTS.TEXT_CONTENT.INVALID_JSON_FORMAT,
        },
        {
          file: createTestFile(
            TEST_CONSTANTS.TEXT_CONTENT.PLAIN_TEXT,
            TEST_CONSTANTS.FILE_NAMES.TEXT_FILE,
            TEST_CONSTANTS.MIME_TYPES.TEXT_PLAIN
          ),
          expectedError: INVALID_JSON_MESSAGE,
        },
      ];

      for (const { file, expectedError } of errorCases) {
        const { result } = renderHook(() => useFileUpload());

        await act(async () => {
          await result.current.uploadFile(file);
        });

        await waitFor(() => {
          expect(result.current.isUploading).toBe(false);
          expect(result.current.file).toBeNull();
          if (expectedError === TEST_CONSTANTS.TEXT_CONTENT.INVALID_JSON_FORMAT) {
            expect(result.current.error).toContain(TEST_CONSTANTS.TEXT_CONTENT.INVALID_JSON_FORMAT);
          } else {
            expect(result.current.error).toBe(expectedError);
          }
        });
      }
    });
  });

  describe('Edge Cases', () => {
    it('should handle state management and special files', async () => {
      const { result } = renderHook(() => useFileUpload());

      // Test clearing file
      const validFile = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.VALID,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      await act(async () => {
        await result.current.uploadFile(validFile);
      });
      await waitFor(() => expect(result.current.file).not.toBeNull());

      act(() => result.current.clearFile());
      expect(result.current.file).toBeNull();
      expect(result.current.isUploading).toBe(false);
      expect(result.current.error).toBeNull();

      // Test special characters and multiple uploads
      const specialFiles = [
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.EMPTY_OBJECT,
          TEST_CONSTANTS.FILE_NAMES.EMPTY_JSON
        ),
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.SPECIAL_CHARS,
          TEST_CONSTANTS.FILE_NAMES.SPECIAL_JSON
        ),
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.SECOND_FILE,
          TEST_CONSTANTS.FILE_NAMES.SECOND_JSON
        ),
      ];

      for (const file of specialFiles) {
        await act(async () => {
          await result.current.uploadFile(file);
        });
        await waitFor(() => {
          expect(result.current.file?.name).toBe(file.name);
          expect(result.current.error).toBeNull();
        });
      }

      // Test error clearing
      const invalidFile = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.INVALID,
        TEST_CONSTANTS.FILE_NAMES.INVALID_JSON
      );
      await act(async () => {
        await result.current.uploadFile(invalidFile);
      });
      await waitFor(() => expect(result.current.error).not.toBeNull());

      act(() => result.current.clearError());
      expect(result.current.error).toBeNull();
    });
  });
});

describe('useDragAndDrop', () => {
  describe('Sanity Tests', () => {
    it('should handle complete drag and drop flow', () => {
      const mockOnDrop = vi.fn();
      const { result } = renderHook(() => useDragAndDrop(mockOnDrop));
      const testFile = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.VALID,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      const fileList = createMockFileList([testFile]);
      const dragEvent = createMockDragEvent([testFile]);

      // Initial state
      expect(result.current.isDragOver).toBe(false);
      expect(result.current.dragHandlers).toHaveProperty('onDragEnter');
      expect(result.current.dragHandlers).toHaveProperty('onDragLeave');
      expect(result.current.dragHandlers).toHaveProperty('onDragOver');
      expect(result.current.dragHandlers).toHaveProperty('onDrop');

      // Drag enter
      act(() => {
        result.current.dragHandlers.onDragEnter(dragEvent as React.DragEvent);
      });
      expect(result.current.isDragOver).toBe(true);
      expect(dragEvent.preventDefault).toHaveBeenCalled();

      // Drag over (should maintain state)
      act(() => {
        result.current.dragHandlers.onDragOver(dragEvent as React.DragEvent);
      });
      expect(result.current.isDragOver).toBe(true);

      // Drop
      act(() => {
        result.current.dragHandlers.onDrop(dragEvent as React.DragEvent);
      });
      expect(mockOnDrop).toHaveBeenCalledWith(dragEvent.dataTransfer?.files);
      expect(result.current.isDragOver).toBe(false);

      // Drag leave
      act(() => {
        result.current.dragHandlers.onDragEnter(dragEvent as React.DragEvent);
        result.current.dragHandlers.onDragLeave(dragEvent as React.DragEvent);
      });
      expect(result.current.isDragOver).toBe(false);
    });
  });

  describe('Edge Cases', () => {
    it('should handle various file scenarios and callback changes', () => {
      const mockOnDrop = vi.fn();
      const { result, rerender } = renderHook(({ onDrop }) => useDragAndDrop(onDrop), {
        initialProps: { onDrop: mockOnDrop },
      });

      // No files
      const emptyEvent = createMockDragEvent([]);
      act(() => {
        result.current.dragHandlers.onDrop(emptyEvent as React.DragEvent);
      });
      expect(mockOnDrop).not.toHaveBeenCalled();

      // Multiple files
      const multipleFiles = [
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.TEST1_DATA,
          TEST_CONSTANTS.FILE_NAMES.TEST1_JSON
        ),
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.TEST2_DATA,
          TEST_CONSTANTS.FILE_NAMES.TEST2_JSON
        ),
      ];
      const multiFileEvent = createMockDragEvent(multipleFiles);
      act(() => {
        result.current.dragHandlers.onDrop(multiFileEvent as React.DragEvent);
      });
      expect(mockOnDrop).toHaveBeenCalledWith(multiFileEvent.dataTransfer?.files);

      // Callback change
      const newOnDrop = vi.fn();
      rerender({ onDrop: newOnDrop });
      act(() => {
        result.current.dragHandlers.onDrop(multiFileEvent as React.DragEvent);
      });
      expect(newOnDrop).toHaveBeenCalledWith(multiFileEvent.dataTransfer?.files);
    });
  });
});
