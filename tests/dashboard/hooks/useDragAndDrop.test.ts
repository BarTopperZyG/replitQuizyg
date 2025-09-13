/**
 * Tests for useDragAndDrop hook
 * Tests the drag and drop functionality following BDD structure
 */

import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useDragAndDrop } from '../../../app/dashboard/hooks/useDragAndDrop';
import {
  FILE_NAME_TEST1_JSON,
  FILE_NAME_TEST2_JSON,
  FILE_NAME_TEST_JSON,
  JSON_CONTENT_TEST1_DATA,
  JSON_CONTENT_TEST2_DATA,
  JSON_CONTENT_VALID,
} from '../constants/test.constants';
import { createMockDragEvent, createMockFileList, createTestFile } from '../utils/test.utils';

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
        createTestFile(JSON_CONTENT_TEST2_DATA, FILE_NAME_TEST2_JSON),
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
