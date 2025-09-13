/**
 * Tests for editor utilities
 * Tests the utility functions
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TEMPLATE_DESCRIPTION_SINGLE } from '../../../app/editor-template/constants/canvas.constants';
import {
  QUIZ_CONTAINER_ANSWER,
  QUIZ_CONTAINER_NAVIGATION,
  QUIZ_CONTAINER_QUESTION,
  QUIZ_CONTAINER_RESULT,
  QuizContainerType,
  type EditorState,
  type QuizContainer,
} from '../../../app/editor-template/types/editor.types';
import {
  addContainer,
  calculateDistance,
  calculateDragPosition,
  calculateResizeDimensions,
  createDebounce,
  createNewContainer,
  createThrottle,
  generateContainerId,
  generateUniqueId,
  isImageUrl,
  isMediaUrl,
  isValidContainerType,
  isVideoUrl,
  saveTemplate,
  selectContainer,
  updateContainerPosition,
  updateContainerSize,
} from '../../../app/editor-template/utils/editor.utils';

import {
  CONTAINER_ID_REGEX,
  EDGE_CASE_CONTAINER_TYPES,
  INVALID_CONTAINER_TYPES,
  TEST_LOOP_COUNT_10,
} from '../constants/test.constants';

// Mock the template storage utilities at the top level
const { mockCreateTemplateFromContainers, mockSaveContainerTemplate } = vi.hoisted(() => ({
  mockCreateTemplateFromContainers: vi.fn(),
  mockSaveContainerTemplate: vi.fn(),
}));

vi.mock('../../../app/utils/templateStorage.utils', () => ({
  createTemplateFromContainers: mockCreateTemplateFromContainers,
  saveContainerTemplate: mockSaveContainerTemplate,
}));

// Test constants
const CONTAINER_PREFIX = 'container_';

describe('Editor Utils', () => {
  describe('generateContainerId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateContainerId();
      const id2 = generateContainerId();

      expect(id1).not.toBe(id2);
      expect(typeof id1).toBe('string');
      expect(typeof id2).toBe('string');
    });

    it('should generate IDs with correct format', () => {
      const id = generateContainerId();

      expect(id).toMatch(CONTAINER_ID_REGEX);
      expect(id.startsWith(CONTAINER_PREFIX)).toBe(true);
    });

    it('should generate different IDs on subsequent calls', () => {
      const ids = new Set();

      for (let i = 0; i < TEST_LOOP_COUNT_10; i++) {
        ids.add(generateContainerId());
      }

      expect(ids.size).toBe(TEST_LOOP_COUNT_10);
    });
  });

  describe('isValidContainerType', () => {
    it('should return true for valid container types', () => {
      const validTypes = [
        QUIZ_CONTAINER_QUESTION,
        QUIZ_CONTAINER_ANSWER,
        QUIZ_CONTAINER_RESULT,
        QUIZ_CONTAINER_NAVIGATION,
      ];

      validTypes.forEach(type => {
        expect(isValidContainerType(type)).toBe(true);
      });
    });

    it('should return false for invalid container types', () => {
      INVALID_CONTAINER_TYPES.forEach(type => {
        expect(isValidContainerType(type)).toBe(false);
      });
    });

    it('should handle edge cases', () => {
      EDGE_CASE_CONTAINER_TYPES.forEach(type => {
        expect(isValidContainerType(type)).toBe(false);
      });
    });
  });

  describe('createNewContainer', () => {
    it('should create a new container with default properties', () => {
      const existingContainers: QuizContainer[] = [];
      const newContainer = createNewContainer(existingContainers);

      expect(newContainer).toMatchObject({
        type: QuizContainerType.QUESTION,
        position: {
          x: 100,
          y: 100,
          zIndex: 1,
        },
        size: {
          width: 200,
          height: 100,
          widthUnit: 'px',
          heightUnit: 'px',
        },
        properties: {},
      });
      expect(newContainer.id).toMatch(CONTAINER_ID_REGEX);
    });

    it('should position new containers with offset based on existing containers', () => {
      const existingContainers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
        {
          id: 'container-2',
          type: QuizContainerType.ANSWER,
          position: { x: 150, y: 150, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      const newContainer = createNewContainer(existingContainers);

      expect(newContainer.position).toEqual({
        x: 200, // 100 + (2 * 50)
        y: 200, // 100 + (2 * 50)
        zIndex: 1,
      });
    });
  });

  describe('addContainer', () => {
    it('should add a new container to the state', () => {
      const initialState: EditorState = {
        containers: [],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = addContainer(initialState);

      expect(newState.containers).toHaveLength(1);
      expect(newState.containers[0]).toMatchObject({
        type: QuizContainerType.QUESTION,
        position: { x: 100, y: 100, zIndex: 1 },
        size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
        properties: {},
      });
      expect(newState.selectedContainerId).toBe(null);
      expect(newState.isDragging).toBe(false);
    });

    it('should preserve existing state properties', () => {
      const initialState: EditorState = {
        containers: [
          {
            id: 'existing-container',
            type: QuizContainerType.ANSWER,
            position: { x: 50, y: 50, zIndex: 1 },
            size: { width: 150, height: 80, widthUnit: 'px', heightUnit: 'px' },
            properties: { customProp: 'value' },
          },
        ],
        selectedContainerId: 'existing-container',
        isDragging: true,
        currentTemplateId: null,
      };

      const newState = addContainer(initialState);

      expect(newState.containers).toHaveLength(2);
      expect(newState.containers[0]).toEqual(initialState.containers[0]);
      expect(newState.selectedContainerId).toBe('existing-container');
      expect(newState.isDragging).toBe(true);
    });
  });

  describe('selectContainer', () => {
    it('should set the selected container ID', () => {
      const initialState: EditorState = {
        containers: [
          {
            id: 'container-1',
            type: QuizContainerType.QUESTION,
            position: { x: 100, y: 100, zIndex: 1 },
            size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
            properties: {},
          },
        ],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = selectContainer(initialState, 'container-1');

      expect(newState.selectedContainerId).toBe('container-1');
      expect(newState.containers).toEqual(initialState.containers);
      expect(newState.isDragging).toBe(false);
    });

    it('should change selection from one container to another', () => {
      const initialState: EditorState = {
        containers: [
          {
            id: 'container-1',
            type: QuizContainerType.QUESTION,
            position: { x: 100, y: 100, zIndex: 1 },
            size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
            properties: {},
          },
          {
            id: 'container-2',
            type: QuizContainerType.ANSWER,
            position: { x: 150, y: 150, zIndex: 1 },
            size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
            properties: {},
          },
        ],
        selectedContainerId: 'container-1',
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = selectContainer(initialState, 'container-2');

      expect(newState.selectedContainerId).toBe('container-2');
    });
  });

  describe('updateContainerSize', () => {
    it('should update the size of the specified container', () => {
      const initialState: EditorState = {
        containers: [
          {
            id: 'container-1',
            type: QuizContainerType.QUESTION,
            position: { x: 100, y: 100, zIndex: 1 },
            size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
            properties: {},
          },
        ],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = updateContainerSize(initialState, 'container-1', {
        width: 300,
        height: 150,
      });

      expect(newState.containers[0].size).toEqual({
        width: 300,
        height: 150,
        widthUnit: 'px',
        heightUnit: 'px',
      });
      expect(newState.containers[0].position).toEqual(initialState.containers[0].position);
      expect(newState.containers[0].id).toBe('container-1');
    });

    it('should not affect other containers', () => {
      const container1 = {
        id: 'container-1',
        type: QuizContainerType.QUESTION,
        position: { x: 100, y: 100, zIndex: 1 },
        size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
        properties: {},
      };
      const container2 = {
        id: 'container-2',
        type: QuizContainerType.ANSWER,
        position: { x: 150, y: 150, zIndex: 1 },
        size: { width: 180, height: 90, widthUnit: 'px', heightUnit: 'px' },
        properties: {},
      };

      const initialState: EditorState = {
        containers: [container1, container2],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = updateContainerSize(initialState, 'container-1', {
        width: 300,
        height: 150,
      });

      expect(newState.containers[1]).toEqual(container2);
      expect(newState.containers[0].size.width).toBe(300);
      expect(newState.containers[0].size.height).toBe(150);
    });
  });

  describe('updateContainerPosition', () => {
    it('should update the position of the specified container', () => {
      const initialState: EditorState = {
        containers: [
          {
            id: 'container-1',
            type: QuizContainerType.QUESTION,
            position: { x: 100, y: 100, zIndex: 1 },
            size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
            properties: {},
          },
        ],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = updateContainerPosition(initialState, 'container-1', { x: 200, y: 150 });

      expect(newState.containers[0].position).toEqual({
        x: 200,
        y: 150,
        zIndex: 1,
      });
      expect(newState.containers[0].size).toEqual(initialState.containers[0].size);
      expect(newState.containers[0].id).toBe('container-1');
    });

    it('should not affect other containers', () => {
      const container1 = {
        id: 'container-1',
        type: QuizContainerType.QUESTION,
        position: { x: 100, y: 100, zIndex: 1 },
        size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
        properties: {},
      };
      const container2 = {
        id: 'container-2',
        type: QuizContainerType.ANSWER,
        position: { x: 150, y: 150, zIndex: 1 },
        size: { width: 180, height: 90, widthUnit: 'px', heightUnit: 'px' },
        properties: {},
      };

      const initialState: EditorState = {
        containers: [container1, container2],
        selectedContainerId: null,
        isDragging: false,
        currentTemplateId: null,
      };

      const newState = updateContainerPosition(initialState, 'container-1', { x: 200, y: 150 });

      expect(newState.containers[1]).toEqual(container2);
      expect(newState.containers[0].position.x).toBe(200);
      expect(newState.containers[0].position.y).toBe(150);
    });
  });

  describe('saveTemplate', () => {
    beforeEach(() => {
      mockCreateTemplateFromContainers.mockClear();
      mockSaveContainerTemplate.mockClear();
    });

    it('should return error when no containers are provided', () => {
      const result = saveTemplate([]);

      expect(result).toEqual({
        success: false,
        message: 'Cannot save template: No containers found',
      });
      expect(mockCreateTemplateFromContainers).not.toHaveBeenCalled();
      expect(mockSaveContainerTemplate).not.toHaveBeenCalled();
    });

    it('should save template successfully with single container', () => {
      const containers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      const mockTemplate = {
        id: 'template-1',
        name: 'Test Template',
        containers,
        createdAt: Date.now(),
        description: 'Template with 1 container',
      };

      mockCreateTemplateFromContainers.mockReturnValue(mockTemplate);

      const result = saveTemplate(containers);

      expect(result).toEqual({
        success: true,
        message: 'Template saved successfully',
      });
      expect(mockCreateTemplateFromContainers).toHaveBeenCalledWith(
        containers,
        expect.stringContaining('My Template'),
        TEMPLATE_DESCRIPTION_SINGLE
      );
      expect(mockSaveContainerTemplate).toHaveBeenCalledWith(mockTemplate);
    });

    it('should save template successfully with multiple containers', () => {
      const containers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
        {
          id: 'container-2',
          type: QuizContainerType.ANSWER,
          position: { x: 150, y: 150, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
        {
          id: 'container-3',
          type: QuizContainerType.RESULT,
          position: { x: 200, y: 200, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      const mockTemplate = {
        id: 'template-1',
        name: 'Test Template',
        containers,
        createdAt: Date.now(),
        description: 'Template with 3 containers',
      };

      mockCreateTemplateFromContainers.mockReturnValue(mockTemplate);

      const result = saveTemplate(containers);

      expect(result).toEqual({
        success: true,
        message: 'Template saved successfully',
      });
      expect(mockCreateTemplateFromContainers).toHaveBeenCalledWith(
        containers,
        expect.stringContaining('My Template'),
        'Template with 3 containers'
      );
      expect(mockSaveContainerTemplate).toHaveBeenCalledWith(mockTemplate);
    });

    it('should handle createTemplateFromContainers error', () => {
      const containers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      const error = new Error('Template creation failed');
      mockCreateTemplateFromContainers.mockImplementation(() => {
        throw error;
      });

      const result = saveTemplate(containers);

      expect(result).toEqual({
        success: false,
        message: 'Failed to save template: Template creation failed',
      });
      expect(mockSaveContainerTemplate).not.toHaveBeenCalled();
    });

    it('should handle saveContainerTemplate error', () => {
      const containers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      const mockTemplate = {
        id: 'template-1',
        name: 'Test Template',
        containers,
        createdAt: Date.now(),
        description: 'Template with 1 container',
      };

      mockCreateTemplateFromContainers.mockReturnValue(mockTemplate);
      const error = new Error('Storage failed');
      mockSaveContainerTemplate.mockImplementation(() => {
        throw error;
      });

      const result = saveTemplate(containers);

      expect(result).toEqual({
        success: false,
        message: 'Failed to save template: Storage failed',
      });
      expect(mockCreateTemplateFromContainers).toHaveBeenCalled();
    });

    it('should handle non-Error exceptions', () => {
      const containers: QuizContainer[] = [
        {
          id: 'container-1',
          type: QuizContainerType.QUESTION,
          position: { x: 100, y: 100, zIndex: 1 },
          size: { width: 200, height: 100, widthUnit: 'px', heightUnit: 'px' },
          properties: {},
        },
      ];

      mockCreateTemplateFromContainers.mockImplementation(() => {
        throw 'String error';
      });

      const result = saveTemplate(containers);

      expect(result).toEqual({
        success: false,
        message: 'Failed to save template: String error',
      });
    });
  });

  describe('generateUniqueId', () => {
    describe('Sanity Tests', () => {
      it('should generate unique IDs with UUID v4', () => {
        const id1 = generateUniqueId('test');
        const id2 = generateUniqueId('test');

        // UUID v4 pattern: 8-4-4-4-12 hex characters
        expect(id1).toMatch(
          /^test_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
        expect(id2).toMatch(
          /^test_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
        expect(id1).not.toBe(id2);
      });

      it('should generate unique IDs with custom separator', () => {
        const id = generateUniqueId('custom', '-');
        expect(id).toMatch(
          /^custom-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
      });
    });

    describe('Edge Cases', () => {
      it('should handle different separators', () => {
        const id = generateUniqueId('test', '|');
        expect(id).toMatch(
          /^test\|[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
        );
      });
    });
  });

  describe('calculateResizeDimensions', () => {
    describe('Sanity Tests', () => {
      it('should calculate southeast resize correctly', () => {
        const result = calculateResizeDimensions('se', 100, 80, 20, 15);
        expect(result).toEqual({ width: 120, height: 95 });
      });

      it('should calculate northwest resize correctly', () => {
        const result = calculateResizeDimensions('nw', 100, 80, 20, 15);
        expect(result).toEqual({ width: 80, height: 65 });
      });

      it('should calculate east resize correctly', () => {
        const result = calculateResizeDimensions('e', 100, 80, 20, 15);
        expect(result).toEqual({ width: 120, height: 80 });
      });

      it('should calculate south resize correctly', () => {
        const result = calculateResizeDimensions('s', 100, 80, 20, 15);
        expect(result).toEqual({ width: 100, height: 95 });
      });
    });

    describe('Edge Cases', () => {
      it('should enforce minimum width', () => {
        const result = calculateResizeDimensions('e', 100, 80, -80, 0);
        expect(result.width).toBe(50); // MIN_CONTAINER_WIDTH
      });

      it('should enforce minimum height', () => {
        const result = calculateResizeDimensions('s', 100, 80, 0, -80);
        expect(result.height).toBe(30); // MIN_CONTAINER_HEIGHT
      });
    });
  });

  describe('calculateDragPosition', () => {
    describe('Sanity Tests', () => {
      it('should calculate new position correctly', () => {
        const result = calculateDragPosition(100, 50, 20, -10);
        expect(result).toEqual({ x: 120, y: 40 });
      });
    });

    describe('Edge Cases', () => {
      it('should handle zero delta', () => {
        const result = calculateDragPosition(100, 50, 0, 0);
        expect(result).toEqual({ x: 100, y: 50 });
      });

      it('should handle negative positions', () => {
        const result = calculateDragPosition(10, 10, -20, -20);
        expect(result).toEqual({ x: -10, y: -10 });
      });
    });
  });

  describe('calculateDistance', () => {
    describe('Sanity Tests', () => {
      it('should calculate distance correctly', () => {
        const distance = calculateDistance(3, 4);
        expect(distance).toBe(5);
      });

      it('should calculate distance with zero delta', () => {
        const distance = calculateDistance(0, 0);
        expect(distance).toBe(0);
      });
    });

    describe('Edge Cases', () => {
      it('should handle negative deltas', () => {
        const distance = calculateDistance(-3, -4);
        expect(distance).toBe(5);
      });
    });
  });

  describe('createThrottle', () => {
    describe('Sanity Tests', () => {
      it('should throttle function calls', () => {
        vi.useFakeTimers();
        const mockFn = vi.fn();
        const throttledFn = createThrottle(mockFn, 100);

        throttledFn('arg1');
        throttledFn('arg2');
        throttledFn('arg3');

        expect(mockFn).toHaveBeenCalledTimes(1);
        expect(mockFn).toHaveBeenCalledWith('arg1');

        vi.advanceTimersByTime(100);
        expect(mockFn).toHaveBeenCalledTimes(2);
        expect(mockFn).toHaveBeenLastCalledWith('arg3');

        vi.useRealTimers();
      });
    });
  });

  describe('createDebounce', () => {
    describe('Sanity Tests', () => {
      it('should debounce function calls', () => {
        vi.useFakeTimers();
        const mockFn = vi.fn();
        const debouncedFn = createDebounce(mockFn, 100);

        debouncedFn('arg1');
        debouncedFn('arg2');
        debouncedFn('arg3');

        expect(mockFn).not.toHaveBeenCalled();

        vi.advanceTimersByTime(100);
        expect(mockFn).toHaveBeenCalledTimes(1);
        expect(mockFn).toHaveBeenCalledWith('arg3');

        vi.useRealTimers();
      });
    });
  });

  describe('isVideoUrl', () => {
    describe('Sanity Tests', () => {
      it('should detect video URLs correctly', () => {
        expect(isVideoUrl('video.mp4')).toBe(true);
        expect(isVideoUrl('movie.webm')).toBe(true);
        expect(isVideoUrl('clip.ogg')).toBe(true);
        expect(isVideoUrl('https://example.com/video.mov')).toBe(true);
      });

      it('should return false for non-video URLs', () => {
        expect(isVideoUrl('image.jpg')).toBe(false);
        expect(isVideoUrl('document.pdf')).toBe(false);
        expect(isVideoUrl('https://example.com')).toBe(false);
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty or null URLs', () => {
        expect(isVideoUrl('')).toBe(false);
        expect(isVideoUrl(null as any)).toBe(false);
      });
    });
  });

  describe('isImageUrl', () => {
    describe('Sanity Tests', () => {
      it('should detect image URLs correctly', () => {
        expect(isImageUrl('photo.jpg')).toBe(true);
        expect(isImageUrl('picture.png')).toBe(true);
        expect(isImageUrl('graphic.svg')).toBe(true);
        expect(isImageUrl('data:image/png;base64,abc')).toBe(true);
        expect(isImageUrl('https://example.com/image-gallery')).toBe(true);
      });

      it('should return false for non-image URLs', () => {
        expect(isImageUrl('video.mp4')).toBe(false);
        expect(isImageUrl('document.pdf')).toBe(false);
        expect(isImageUrl('https://example.com')).toBe(false);
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty or null URLs', () => {
        expect(isImageUrl('')).toBe(false);
        expect(isImageUrl(null as any)).toBe(false);
      });
    });
  });

  describe('isMediaUrl', () => {
    describe('Sanity Tests', () => {
      it('should detect media URLs correctly', () => {
        expect(isMediaUrl('video.mp4')).toBe(true);
        expect(isMediaUrl('photo.jpg')).toBe(true);
        expect(isMediaUrl('data:image/png;base64,abc')).toBe(true);
      });

      it('should return false for non-media URLs', () => {
        expect(isMediaUrl('document.pdf')).toBe(false);
        expect(isMediaUrl('https://example.com')).toBe(false);
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty or null URLs', () => {
        expect(isMediaUrl('')).toBe(false);
        expect(isMediaUrl(null as any)).toBe(false);
      });
    });
  });
});
