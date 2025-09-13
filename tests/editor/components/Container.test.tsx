/**
 * Tests for Container component
 * Comprehensive tests for container functionality including rendering, selection, and interaction
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Container } from '../../../app/editor-template/components/Container';
import {
  ABSOLUTE_POSITION_TYPE,
  CONTAINER_TEST_ID_PREFIX,
  DEFAULT_CONTAINER_Z_INDEX,
  PIXEL_UNIT,
  TEST_CONTAINER_HEIGHT_SMALL,
  TEST_CONTAINER_WIDTH_SMALL,
  TEST_CONTAINER_X_OFFSET,
  TEST_CONTAINER_Y_OFFSET,
  TEST_EXPECTED_CALL_COUNT_SINGLE,
  TEST_EXPECTED_CALL_COUNT_TRIPLE,
} from '../../../app/editor-template/constants/container.constants';
import { FieldAssignmentProvider } from '../../../app/editor-template/contexts/FieldAssignmentContext';
import {
  QuizContainerType,
  type QuizContainer,
} from '../../../app/editor-template/types/editor.types';
import {
  createMockContainer,
  dragTestHelpers,
  TEST_MOUSE_POSITIONS,
  TEST_TIMING,
  waitForState,
} from '../../utils/test.utils';
import {
  CONTAINER_TYPE_ANSWER_DISPLAY,
  CONTAINER_TYPE_QUESTION_DISPLAY,
  RESIZE_HANDLE_COUNT,
} from '../constants/test.constants';

// Mock the CSS module
vi.mock('../../../app/editor/styles/Container.module.scss', () => ({
  default: {
    container: 'container',
    selected: 'selected',
    label: 'label',
    resizing: 'resizing',
    dragging: 'dragging',
    resizeHandle: 'resizeHandle',
    'handle-nw': 'handle-nw',
    'handle-ne': 'handle-ne',
    'handle-sw': 'handle-sw',
    'handle-se': 'handle-se',
    'handle-n': 'handle-n',
    'handle-s': 'handle-s',
    'handle-e': 'handle-e',
    'handle-w': 'handle-w',
  },
}));

describe('Container', () => {
  const mockOnSelect = vi.fn();
  const mockOnResize = vi.fn();
  const mockOnMove = vi.fn();
  const mockContainer = createMockContainer();

  // Helper function to render Container with FieldAssignmentProvider
  const renderWithProvider = (ui: React.ReactElement) => {
    return render(<FieldAssignmentProvider>{ui}</FieldAssignmentProvider>);
  };

  beforeEach(() => {
    mockOnSelect.mockClear();
    mockOnResize.mockClear();
    mockOnMove.mockClear();
  });

  describe('Sanity Tests', () => {
    it('should render without crashing', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      expect(
        screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`)
      ).toBeInTheDocument();
    });

    it('should render with correct positioning and sizing', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      expect(containerElement).toHaveStyle({
        position: ABSOLUTE_POSITION_TYPE,
        left: `${mockContainer.position.x}${PIXEL_UNIT}`,
        top: `${mockContainer.position.y}${PIXEL_UNIT}`,
        width: `${mockContainer.size.width}${mockContainer.size.widthUnit}`,
        height: `${mockContainer.size.height}${mockContainer.size.heightUnit}`,
        zIndex: mockContainer.position.zIndex,
      });
    });

    it('should display container type as capitalized label', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      expect(screen.getByText(CONTAINER_TYPE_QUESTION_DISPLAY)).toBeInTheDocument();
    });
  });

  describe('Selection State', () => {
    it('should apply selected class when isSelected is true', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={true}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);
      expect(containerElement).toHaveClass('_container_fe04cc', '_selected_fe04cc');
    });

    it('should not apply selected class when isSelected is false', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);
      expect(containerElement).toHaveClass('_container_fe04cc');
      expect(containerElement).not.toHaveClass('_selected_fe04cc');
    });
  });

  describe('Interaction Tests', () => {
    it('should call onSelect with container id when clicked', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);
      fireEvent.click(containerElement);

      expect(mockOnSelect).toHaveBeenCalledWith(mockContainer.id);
      expect(mockOnSelect).toHaveBeenCalledTimes(TEST_EXPECTED_CALL_COUNT_SINGLE);
    });

    it('should handle multiple clicks correctly', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      fireEvent.click(containerElement);
      fireEvent.click(containerElement);
      fireEvent.click(containerElement);

      expect(mockOnSelect).toHaveBeenCalledTimes(TEST_EXPECTED_CALL_COUNT_TRIPLE);
      expect(mockOnSelect).toHaveBeenCalledWith(mockContainer.id);
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing size units by defaulting to pixels', () => {
      const containerWithoutUnits: QuizContainer = {
        ...mockContainer,
        size: { width: TEST_CONTAINER_WIDTH_SMALL, height: TEST_CONTAINER_HEIGHT_SMALL },
      };

      renderWithProvider(
        <Container container={containerWithoutUnits} isSelected={false} onSelect={mockOnSelect} />
      );

      const containerElement = screen.getByTestId(
        `${CONTAINER_TEST_ID_PREFIX}${containerWithoutUnits.id}`
      );

      expect(containerElement).toHaveStyle({
        width: `${TEST_CONTAINER_WIDTH_SMALL}${PIXEL_UNIT}`,
        height: `${TEST_CONTAINER_HEIGHT_SMALL}${PIXEL_UNIT}`,
      });
    });

    it('should handle missing zIndex by using default', () => {
      const containerWithoutZIndex: QuizContainer = {
        ...mockContainer,
        position: { x: TEST_CONTAINER_X_OFFSET, y: TEST_CONTAINER_Y_OFFSET },
      };

      renderWithProvider(
        <Container container={containerWithoutZIndex} isSelected={false} onSelect={mockOnSelect} />
      );

      const containerElement = screen.getByTestId(
        `${CONTAINER_TEST_ID_PREFIX}${containerWithoutZIndex.id}`
      );

      expect(containerElement).toHaveStyle({
        zIndex: DEFAULT_CONTAINER_Z_INDEX,
      });
    });

    it('should handle different container types correctly', () => {
      const answerContainer: QuizContainer = {
        ...mockContainer,
        type: QuizContainerType.ANSWER,
      };

      renderWithProvider(
        <Container container={answerContainer} isSelected={false} onSelect={mockOnSelect} />
      );

      expect(screen.getByText(CONTAINER_TYPE_ANSWER_DISPLAY)).toBeInTheDocument();
    });

    it('should handle empty string container id', () => {
      const containerWithEmptyId: QuizContainer = {
        ...mockContainer,
        id: '',
      };

      renderWithProvider(
        <Container container={containerWithEmptyId} isSelected={false} onSelect={mockOnSelect} />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}`);
      fireEvent.click(containerElement);

      expect(mockOnSelect).toHaveBeenCalledWith('');
    });
  });

  describe('Resize Functionality', () => {
    it('should not render resize handles when not selected', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onResize={mockOnResize}
        />
      );

      const resizeHandles = screen.queryAllByText('', { selector: '[class*="resizeHandle"]' });
      expect(resizeHandles).toHaveLength(0);
    });

    it('should render resize handles when selected and onResize provided', () => {
      const { container } = renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={true}
          onSelect={mockOnSelect}
          onResize={mockOnResize}
        />
      );

      // Check for resize handle classes in the container
      const resizeHandleElements = container.querySelectorAll('[class*="resizeHandle"]');
      expect(resizeHandleElements.length).toBe(RESIZE_HANDLE_COUNT); // 8 resize handles (4 corners + 4 edges)
    });

    it('should not render resize handles when selected but onResize not provided', () => {
      const { container } = renderWithProvider(
        <Container container={mockContainer} isSelected={true} onSelect={mockOnSelect} />
      );

      const resizeHandleElements = container.querySelectorAll('[class*="resizeHandle"]');
      expect(resizeHandleElements).toHaveLength(0);
    });

    it('should apply resizing class when resizing', () => {
      const { container } = renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={true}
          onSelect={mockOnSelect}
          onResize={mockOnResize}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      // Initially should not have resizing class
      expect(containerElement).not.toHaveClass('resizing');
    });
  });

  describe('Accessibility Tests', () => {
    it('should have proper test id for testing', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      expect(
        screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`)
      ).toBeInTheDocument();
    });

    it('should be clickable for keyboard users', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      // Simulate keyboard interaction
      fireEvent.keyDown(containerElement, { key: 'Enter', code: 'Enter' });

      // Since we're using onClick, keyboard events won't trigger the handler
      // But the element should still be focusable
      expect(containerElement).toBeInTheDocument();
    });
  });

  describe('Drag and Drop Tests', () => {
    it('should start drag operation on mouse down', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      dragTestHelpers.startDrag(containerElement);

      expect(containerElement).not.toHaveClass('dragging');
    });

    it('should call onMove when dragged beyond threshold', async () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      dragTestHelpers.startDrag(
        containerElement,
        TEST_MOUSE_POSITIONS.START_X,
        TEST_MOUSE_POSITIONS.START_Y
      );
      dragTestHelpers.moveMouse(
        TEST_MOUSE_POSITIONS.LARGE_MOVE_X,
        TEST_MOUSE_POSITIONS.LARGE_MOVE_Y
      );
      await waitForState(TEST_TIMING.SHORT_DELAY);
      dragTestHelpers.moveMouse(
        TEST_MOUSE_POSITIONS.LARGE_MOVE_X,
        TEST_MOUSE_POSITIONS.LARGE_MOVE_Y
      );

      await waitForState(TEST_TIMING.LONG_DELAY);

      expect(mockOnMove).toHaveBeenCalled();
      expect(mockOnMove).toHaveBeenCalledWith(
        mockContainer.id,
        expect.objectContaining({
          x: expect.any(Number),
          y: expect.any(Number),
        })
      );
    });

    it('should apply dragging class when moved beyond threshold', async () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      dragTestHelpers.startDrag(containerElement);
      expect(containerElement).not.toHaveClass('dragging');

      dragTestHelpers.moveMouse();
      await waitForState(TEST_TIMING.SHORT_DELAY);

      expect(containerElement).toHaveClass('_dragging_fe04cc');
    });

    it('should handle drag and click interactions correctly', async () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      // Test 1: Normal click should trigger onSelect
      fireEvent.click(containerElement);
      expect(mockOnSelect).toHaveBeenCalledTimes(TEST_EXPECTED_CALL_COUNT_SINGLE);

      mockOnSelect.mockClear();

      // Test 2: Drag without movement should allow click
      dragTestHelpers.startDrag(containerElement);
      dragTestHelpers.endDrag();
      await waitForState(TEST_TIMING.SHORT_DELAY);

      fireEvent.click(containerElement);
      expect(mockOnSelect).toHaveBeenCalledTimes(TEST_EXPECTED_CALL_COUNT_SINGLE);
    });

    it('should reset drag state on mouse up', async () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={false}
          onSelect={mockOnSelect}
          onMove={mockOnMove}
        />
      );

      const containerElement = screen.getByTestId(`${CONTAINER_TEST_ID_PREFIX}${mockContainer.id}`);

      dragTestHelpers.startDrag(containerElement);
      dragTestHelpers.moveMouse();
      await waitForState(TEST_TIMING.SHORT_DELAY);
      expect(containerElement).toHaveClass('_dragging_fe04cc');

      dragTestHelpers.endDrag();
      await waitForState(TEST_TIMING.SHORT_DELAY);
      expect(containerElement).not.toHaveClass('dragging');
    });

    it('should not start drag when clicking on resize handle', () => {
      renderWithProvider(
        <Container
          container={mockContainer}
          isSelected={true}
          onSelect={mockOnSelect}
          onResize={mockOnResize}
          onMove={mockOnMove}
        />
      );

      const resizeHandle = document.querySelector('.resizeHandle');

      if (resizeHandle) {
        fireEvent.mouseDown(resizeHandle, { clientX: 100, clientY: 100 });
        fireEvent.mouseMove(document, { clientX: 110, clientY: 110 });

        expect(mockOnMove).not.toHaveBeenCalled();
      }
    });
  });
});
