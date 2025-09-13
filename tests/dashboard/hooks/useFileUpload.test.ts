/**
 * Tests for dashboard custom hooks
 * Tests useFileUpload and useDragAndDrop hooks following BDD structure
 */

import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  FILE_TOO_LARGE_MESSAGE,
  INVALID_JSON_MESSAGE,
  MAX_FILE_SIZE_BYTES,
} from '../../../app/dashboard/constants/dashboard.constants';
import { useDragAndDrop } from '../../../app/dashboard/hooks/useDragAndDrop';
import { useFileUpload } from '../../../app/dashboard/hooks/useFileUpload';
import * as localStorageUtils from '../../../app/utils/localStorage.utils';
import {
  FILE_NAME_EMPTY_JSON,
  FILE_NAME_INVALID_JSON,
  FILE_NAME_SECOND_JSON,
  FILE_NAME_SPECIAL_FILENAME,
  FILE_NAME_TEST1_JSON,
  FILE_NAME_TEST_JSON,
  FILE_NAME_TEXT_FILE,
  JSON_CONTENT_EMPTY_OBJECT,
  JSON_CONTENT_INVALID,
  JSON_CONTENT_SECOND_FILE,
  JSON_CONTENT_SPECIAL_CHARS,
  JSON_CONTENT_TEST1_DATA,
  JSON_CONTENT_TEST2_DATA,
  JSON_CONTENT_VALID,
  MIME_TYPE_TEXT_PLAIN,
  TEXT_FUNCTION,
  TEXT_INVALID_JSON_FORMAT,
  TEXT_PLAIN_TEXT,
} from '../constants/test.constants';
import {
  createLargeFile,
  createMockDragEvent,
  createMockFileList,
  createTestFile,
} from '../utils/test.utils';

const MAX_FILE_SIZE = MAX_FILE_SIZE_BYTES;

describe('useFileUpload', () => {
  // Mock localStorage utilities
  const saveUploadedJsonToStorageSpy = vi
    .spyOn(localStorageUtils, 'saveUploadedJsonToStorage')
    .mockImplementation(() => {});
  const clearUploadedJsonFromStorageSpy = vi
    .spyOn(localStorageUtils, 'clearUploadedJsonFromStorage')
    .mockImplementation(() => {});

  beforeEach(() => {
    vi.clearAllMocks();
  });
  describe('Sanity Tests', () => {
    it('should initialize with correct default state and handle valid upload', async () => {
      const { result } = renderHook(() => useFileUpload());

      // Initial state
      expect(result.current.file).toBeNull();
      expect(result.current.isUploading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(typeof result.current.uploadFile).toBe(TEXT_FUNCTION);
      expect(typeof result.current.clearFile).toBe(TEXT_FUNCTION);
      expect(typeof result.current.clearError).toBe(TEXT_FUNCTION);

      // Upload valid file
      const validFile = createTestFile(JSON_CONTENT_VALID, FILE_NAME_TEST_JSON);
      act(() => {
        result.current.uploadFile(validFile);
      });

      expect(result.current.isUploading).toBe(true);

      await waitFor(() => {
        expect(result.current.isUploading).toBe(false);
        expect(result.current.file).not.toBeNull();
        expect(result.current.error).toBeNull();
      });

      expect(result.current.file?.name).toBe(FILE_NAME_TEST_JSON);
      expect(result.current.file?.content).toBe(JSON_CONTENT_VALID);
    });

    it('should save uploaded file to local storage on successful upload', async () => {
      const { result } = renderHook(() => useFileUpload());
      const validFile = createTestFile(JSON_CONTENT_VALID, FILE_NAME_TEST_JSON);

      await act(async () => {
        await result.current.uploadFile(validFile);
      });

      await waitFor(() => {
        expect(result.current.file).not.toBeNull();
        expect(saveUploadedJsonToStorageSpy).toHaveBeenCalledWith(
          expect.objectContaining({
            name: FILE_NAME_TEST_JSON,
            content: JSON_CONTENT_VALID,
          })
        );
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle various error scenarios', async () => {
      const errorCases = [
        { file: createLargeFile(MAX_FILE_SIZE), expectedError: FILE_TOO_LARGE_MESSAGE },
        {
          file: createTestFile(JSON_CONTENT_INVALID, FILE_NAME_INVALID_JSON),
          expectedError: TEXT_INVALID_JSON_FORMAT,
        },
        {
          file: createTestFile(TEXT_PLAIN_TEXT, FILE_NAME_TEXT_FILE, MIME_TYPE_TEXT_PLAIN),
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
          if (expectedError === TEXT_INVALID_JSON_FORMAT) {
            expect(result.current.error).toContain(TEXT_INVALID_JSON_FORMAT);
          } else {
            expect(result.current.error).toBe(expectedError);
          }
        });
      }
    });

    it('should not save to local storage on upload errors', async () => {
      const { result } = renderHook(() => useFileUpload());
      const invalidFile = createTestFile(JSON_CONTENT_INVALID, FILE_NAME_INVALID_JSON);

      await act(async () => {
        await result.current.uploadFile(invalidFile);
      });

      await waitFor(() => {
        expect(result.current.error).not.toBeNull();
        expect(saveUploadedJsonToStorageSpy).not.toHaveBeenCalled();
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle state management and special files', async () => {
      const { result } = renderHook(() => useFileUpload());

      // Test clearing file
      const validFile = createTestFile(JSON_CONTENT_VALID, FILE_NAME_TEST_JSON);
      await act(async () => {
        await result.current.uploadFile(validFile);
      });
      await waitFor(() => expect(result.current.file).not.toBeNull());

      act(() => result.current.clearFile());
      expect(result.current.file).toBeNull();
      expect(result.current.isUploading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(clearUploadedJsonFromStorageSpy).toHaveBeenCalled();

      // Test special characters and multiple uploads
      const specialFiles = [
        createTestFile(JSON_CONTENT_EMPTY_OBJECT, FILE_NAME_EMPTY_JSON),
        createTestFile(JSON_CONTENT_SPECIAL_CHARS, FILE_NAME_SPECIAL_FILENAME),
        createTestFile(JSON_CONTENT_SECOND_FILE, FILE_NAME_SECOND_JSON),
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
      const invalidFile = createTestFile(JSON_CONTENT_INVALID, FILE_NAME_INVALID_JSON);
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
      const testFile = createTestFile(JSON_CONTENT_VALID, FILE_NAME_TEST_JSON);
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
        createTestFile(JSON_CONTENT_TEST1_DATA, FILE_NAME_TEST1_JSON),
        createTestFile(JSON_CONTENT_TEST2_DATA, FILE_NAME_SECOND_JSON),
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
