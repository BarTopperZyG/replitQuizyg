/**
 * Tests for editor hooks
 * Tests the custom React hooks
 */

import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useEditorState } from '../../../app/editor-template/hooks/useEditorState';
import { QuizContainerType } from '../../../app/editor-template/types/editor.types';
import type { ContainerTemplate } from '../../../app/utils/templateStorage.utils';
import {
  BOOLEAN_FALSE_VALUE,
  FUNCTION_TYPE_STRING,
  INITIAL_ARRAY_LENGTH,
  TEST_CONTAINER_ID_1,
  TEST_POSITION_X_100,
  TEST_POSITION_Y_200,
  TEST_SIZE_HEIGHT_150,
  TEST_SIZE_WIDTH_300,
  TEST_TEMPLATE_ID_EMPTY,
  TEST_TEMPLATE_ID_TEST,
  TEST_TEMPLATE_NAME_EMPTY,
  TEST_TEMPLATE_NAME_TEST,
  TEST_UNIT_PX,
  TEST_Z_INDEX_1,
} from '../constants/test.constants';

// Mock the dependencies
vi.mock('../../../app/dashboard/constants/dashboard.constants', () => ({
  ENABLE_AUTO_LOAD_TEMPLATES: true,
  AUTO_LOAD_NOTIFICATION_MESSAGE: 'Template loaded automatically from local storage',
  MINIMUM_CONTAINERS_FOR_AUTO_LOAD: 0,
}));

vi.mock('../../../app/utils/notification.utils', () => ({
  showInfo: vi.fn(),
}));

vi.mock('../../../app/utils/templateStorage.utils', () => ({
  getMostRecentContainerTemplate: vi.fn(),
}));

import { showInfo } from '../../../app/utils/notification.utils';
import { getMostRecentContainerTemplate } from '../../../app/utils/templateStorage.utils';

describe('Editor Hooks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('useEditorState', () => {
    describe('Sanity Tests', () => {
      it('should return initial state when no template is available', () => {
        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(null);

        const { result } = renderHook(() => useEditorState());

        expect(result.current.state).toEqual({
          containers: [],
          selectedContainerId: null,
          isDragging: BOOLEAN_FALSE_VALUE,
          currentTemplateId: null,
        });
      });

      it('should return setState function', () => {
        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(null);

        const { result } = renderHook(() => useEditorState());

        expect(typeof result.current.setState).toBe(FUNCTION_TYPE_STRING);
      });

      it('should have correct initial state structure', () => {
        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(null);

        const { result } = renderHook(() => useEditorState());
        const { state } = result.current;

        expect(state).toHaveProperty('containers');
        expect(state).toHaveProperty('selectedContainerId');
        expect(state).toHaveProperty('isDragging');
        expect(Array.isArray(state.containers)).toBe(true);
        expect(state.containers).toHaveLength(INITIAL_ARRAY_LENGTH);
        expect(state.selectedContainerId).toBeNull();
        expect(state.isDragging).toBe(BOOLEAN_FALSE_VALUE);
      });
    });

    describe('Auto-loading Tests', () => {
      it('should auto-load the most recent template when available', async () => {
        const mockTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_TEST,
          name: TEST_TEMPLATE_NAME_TEST,
          containers: [
            {
              id: TEST_CONTAINER_ID_1,
              type: QuizContainerType.QUESTION,
              position: { x: TEST_POSITION_X_100, y: TEST_POSITION_Y_200, zIndex: TEST_Z_INDEX_1 },
              size: {
                width: TEST_SIZE_WIDTH_300,
                height: TEST_SIZE_HEIGHT_150,
                widthUnit: TEST_UNIT_PX,
                heightUnit: TEST_UNIT_PX,
              },
              properties: {},
            },
          ],
          createdAt: Date.now(),
        };

        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(mockTemplate);

        const { result } = renderHook(() => useEditorState());

        await waitFor(() => {
          expect(result.current.state.containers).toEqual(mockTemplate.containers);
        });

        expect(showInfo).toHaveBeenCalledWith(
          'Template loaded automatically from local storage',
          TEST_TEMPLATE_NAME_TEST
        );
      });

      it('should not auto-load when template has no containers', async () => {
        const mockTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_EMPTY,
          name: TEST_TEMPLATE_NAME_EMPTY,
          containers: [],
          createdAt: Date.now(),
        };

        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(mockTemplate);

        const { result } = renderHook(() => useEditorState());

        await waitFor(() => {
          expect(result.current.state.containers).toEqual([]);
        });

        expect(showInfo).not.toHaveBeenCalled();
      });

      it('should not auto-load when no template exists', async () => {
        vi.mocked(getMostRecentContainerTemplate).mockReturnValue(null);

        const { result } = renderHook(() => useEditorState());

        await waitFor(() => {
          expect(result.current.state.containers).toEqual([]);
        });

        expect(showInfo).not.toHaveBeenCalled();
      });
    });
  });
});
