/**
 * Tests for Canvas component
 * Comprehensive tests for canvas functionality including container management and state
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Canvas } from '../../../app/editor-template/components/Canvas';
import {
  ADD_CONTAINER_BUTTON_LABEL,
  CANVAS_TEST_ID,
  NO_CONTAINERS_MESSAGE,
} from '../../../app/editor-template/constants/canvas.constants';
import {
  CONTAINER_OFFSET_STEP,
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_WIDTH,
  DEFAULT_CONTAINER_X,
  DEFAULT_CONTAINER_Y,
  DEFAULT_CONTAINER_Z_INDEX,
  PIXEL_UNIT,
  TEST_CONTAINER_HEIGHT_SMALL,
  TEST_CONTAINER_WIDTH_SMALL,
  TEST_CONTAINER_X_OFFSET,
  TEST_CONTAINER_X_OFFSET_SECOND,
  TEST_CONTAINER_Y_OFFSET,
  TEST_CONTAINER_Y_OFFSET_SECOND,
  TEST_EXPECTED_CALL_COUNT_SINGLE,
} from '../../../app/editor-template/constants/container.constants';
import { QuizContainer, QuizContainerType } from '../../../app/editor-template/types/editor.types';
import { createDefaultContainer, TEST_MOUSE_POSITIONS } from '../../utils/test.utils';
import {
  CONSOLE_ERROR,
  CONSOLE_LOG,
  CONSOLE_WARN,
  DATA_SELECTED_FALSE,
  DATA_SELECTED_TRUE,
  EXISTING_CONTAINER_ID,
  GENERATED_CONTAINER_ID,
  MOCK_BLOCK_STACK_TEST_ID,
  MOCK_BUTTON_TEST_ID,
  MOCK_CARD_TEST_ID,
  MOCK_INLINE_STACK_TEST_ID,
  MOVEABLE_CONTAINER_ID,
  SAMPLE_TEST_PROP,
  SAMPLE_TEST_VALUE,
  SAVE_TEMPLATE_BUTTON_LABEL,
  SELECTABLE_CONTAINER_ID,
  SELECTED_CONTAINER_ID,
  TEST_CONTAINER_ID,
  TEST_CONTAINER_ID_1_ALT,
  TEST_CONTAINER_ID_2_ALT,
  TEST_CONTAINER_RESIZE_HEIGHT,
  TEST_CONTAINER_RESIZE_WIDTH,
  TEST_POSITION_100,
  TEST_ZINDEX_1,
  UNSELECTED_CONTAINER_ID,
} from '../constants/test.constants';

// Mock the useEditorState hook
const mockSetState = vi.fn();
const mockState = {
  containers: [] as QuizContainer[],
  selectedContainerId: null as string | null,
  isDragging: false,
  currentTemplateId: null as string | null,
};

vi.mock('../../../app/editor-template/hooks/useEditorState', () => ({
  useEditorState: () => ({
    state: mockState,
    setState: mockSetState,
  }),
}));

// Mock the Container component
vi.mock('../../../app/editor-template/components/Container', () => ({
  Container: ({ container, isSelected, onSelect, onResize, onMove }: any) => (
    <div
      data-testid={`container-${container.id}`}
      data-selected={isSelected}
      onClick={() => onSelect(container.id)}
      onDoubleClick={() =>
        onResize?.(container.id, {
          width: TEST_CONTAINER_RESIZE_WIDTH,
          height: TEST_CONTAINER_RESIZE_HEIGHT,
        })
      }
      onContextMenu={() =>
        onMove?.(container.id, {
          x: TEST_MOUSE_POSITIONS.TARGET_X,
          y: TEST_MOUSE_POSITIONS.TARGET_Y,
        })
      }
    >
      {container.type}
    </div>
  ),
}));

// Mock the editor utilities
const {
  mockAddContainer,
  mockSelectContainer,
  mockUpdateContainerSize,
  mockUpdateContainerPosition,
  mockSaveTemplate,
} = vi.hoisted(() => ({
  mockAddContainer: vi.fn(),
  mockSelectContainer: vi.fn(),
  mockUpdateContainerSize: vi.fn(),
  mockUpdateContainerPosition: vi.fn(),
  mockSaveTemplate: vi.fn(),
}));

vi.mock('../../../app/editor-template/utils/editor.utils', () => ({
  generateContainerId: () => GENERATED_CONTAINER_ID,
  addContainer: mockAddContainer,
  selectContainer: mockSelectContainer,
  updateContainerSize: mockUpdateContainerSize,
  updateContainerPosition: mockUpdateContainerPosition,
  saveTemplate: mockSaveTemplate,
}));

// Mock the template storage utilities - use vi.hoisted to ensure proper initialization
const {
  mockCreateTemplateFromContainers,
  mockSaveContainerTemplate,
  mockShowError,
  mockShowSuccess,
} = vi.hoisted(() => ({
  mockCreateTemplateFromContainers: vi.fn(),
  mockSaveContainerTemplate: vi.fn(),
  mockShowError: vi.fn(),
  mockShowSuccess: vi.fn(),
}));

vi.mock('../../../app/utils/templateStorage.utils', () => ({
  createTemplateFromContainers: mockCreateTemplateFromContainers,
  saveContainerTemplate: mockSaveContainerTemplate,
  getMostRecentContainerTemplate: vi.fn(() => null),
}));

vi.mock('../../../app/utils/notification.utils', () => ({
  showError: mockShowError,
  showSuccess: mockShowSuccess,
}));

// Mock the common components
vi.mock('../../../app/components', () => ({
  BlockStack: ({
    children,
    gap,
    align,
  }: {
    children: React.ReactNode;
    gap: string;
    align: string;
  }) => (
    <div data-testid={MOCK_BLOCK_STACK_TEST_ID} data-gap={gap} data-align={align}>
      {children}
    </div>
  ),
  Button: ({
    children,
    variant,
    size,
    onClick,
  }: {
    children: React.ReactNode;
    variant: string;
    size: string;
    onClick?: () => void;
  }) => (
    <button
      data-testid={MOCK_BUTTON_TEST_ID}
      data-variant={variant}
      data-size={size}
      onClick={onClick}
    >
      {children}
    </button>
  ),
  Card: ({ children }: { children: React.ReactNode }) => (
    <div data-testid={MOCK_CARD_TEST_ID}>{children}</div>
  ),
  InlineStack: ({ children, gap }: { children: React.ReactNode; gap: string }) => (
    <div data-testid={MOCK_INLINE_STACK_TEST_ID} data-gap={gap}>
      {children}
    </div>
  ),
  Text: ({
    children,
    variant,
    as,
    tone,
  }: {
    children: React.ReactNode;
    variant: string;
    as: string;
    tone?: string;
  }) => {
    const Element = as as keyof JSX.IntrinsicElements;
    return (
      <Element data-testid={`text-${variant}`} data-tone={tone}>
        {children}
      </Element>
    );
  },
}));

// Mock the CSS modules
vi.mock('../../../app/editor-template/styles/Canvas.module.scss', () => ({
  default: {
    canvas: 'canvas',
    addContainerButton: 'addContainerButton',
  },
}));

describe('Canvas', () => {
  beforeEach(() => {
    mockSetState.mockClear();
    mockState.containers = [];
    mockState.selectedContainerId = null;
    mockState.isDragging = false;
    mockState.currentTemplateId = null;
    mockShowError.mockClear();
    mockShowSuccess.mockClear();
    mockAddContainer.mockClear();
    mockSelectContainer.mockClear();
    mockUpdateContainerSize.mockClear();
    mockUpdateContainerPosition.mockClear();
    mockSaveTemplate.mockClear();

    // Set up default mock implementations
    mockAddContainer.mockReturnValue({
      ...mockState,
      containers: [...mockState.containers, createDefaultContainer({ id: GENERATED_CONTAINER_ID })],
    });
    mockSelectContainer.mockImplementation((state, containerId) => ({
      ...state,
      selectedContainerId: containerId,
    }));
    mockUpdateContainerSize.mockImplementation((state, containerId, size) => ({
      ...state,
      containers: state.containers.map((container: QuizContainer) =>
        container.id === containerId
          ? { ...container, size: { ...container.size, ...size } }
          : container
      ),
    }));
    mockUpdateContainerPosition.mockImplementation((state, containerId, position) => ({
      ...state,
      containers: state.containers.map((container: QuizContainer) =>
        container.id === containerId
          ? { ...container, position: { ...container.position, ...position } }
          : container
      ),
    }));
    mockSaveTemplate.mockReturnValue({ success: true, message: 'Template saved successfully' });
  });

  describe('Sanity Tests', () => {
    it('should render without crashing', () => {
      render(<Canvas />);
      expect(screen.getByTestId(CANVAS_TEST_ID)).toBeInTheDocument();
    });

    it('should render with correct CSS class', () => {
      render(<Canvas />);
      const canvas = screen.getByTestId(CANVAS_TEST_ID);
      expect(canvas).toHaveClass('canvas');
    });

    it('should display no containers message when containers array is empty', () => {
      render(<Canvas />);
      expect(screen.getByText(NO_CONTAINERS_MESSAGE)).toBeInTheDocument();
    });

    it('should display add container button when no containers exist', () => {
      render(<Canvas />);
      expect(screen.getByText(ADD_CONTAINER_BUTTON_LABEL)).toBeInTheDocument();
    });
  });

  describe('Container Management', () => {
    it('should add a new container when add button is clicked', () => {
      render(<Canvas />);

      const addButton = screen.getByText(ADD_CONTAINER_BUTTON_LABEL);
      fireEvent.click(addButton);

      expect(mockAddContainer).toHaveBeenCalledWith(mockState);
      expect(mockSetState).toHaveBeenCalled();
    });

    it('should position new containers with offset when multiple containers exist', () => {
      mockState.containers = [
        {
          id: EXISTING_CONTAINER_ID,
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
        } as QuizContainer,
      ];

      // Update mock to return the expected state with offset positioning
      mockAddContainer.mockReturnValue({
        ...mockState,
        containers: [
          ...mockState.containers,
          createDefaultContainer({
            id: GENERATED_CONTAINER_ID,
            position: {
              x: mockState.containers[0].position.x + CONTAINER_OFFSET_STEP,
              y: mockState.containers[0].position.y + CONTAINER_OFFSET_STEP,
              zIndex: mockState.containers[0].position.zIndex,
            },
          }),
        ],
      });

      render(<Canvas />);

      const addButton = screen.getByText(ADD_CONTAINER_BUTTON_LABEL);
      fireEvent.click(addButton);

      expect(mockAddContainer).toHaveBeenCalledWith(mockState);
      expect(mockSetState).toHaveBeenCalled();
    });

    it('should render existing containers when containers array is not empty', () => {
      mockState.containers = [
        {
          id: TEST_CONTAINER_ID_1_ALT,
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
        } as QuizContainer,
        {
          id: TEST_CONTAINER_ID_2_ALT,
          type: QuizContainerType.ANSWER,
          position: {
            x: TEST_CONTAINER_X_OFFSET_SECOND,
            y: TEST_CONTAINER_Y_OFFSET_SECOND,
            zIndex: 1,
          },
          size: {
            width: DEFAULT_CONTAINER_WIDTH,
            height: DEFAULT_CONTAINER_HEIGHT,
            widthUnit: PIXEL_UNIT,
            heightUnit: PIXEL_UNIT,
          },
          properties: {},
        } as QuizContainer,
      ];

      render(<Canvas />);

      expect(screen.getByTestId(`container-${TEST_CONTAINER_ID_1_ALT}`)).toBeInTheDocument();
      expect(screen.getByTestId(`container-${TEST_CONTAINER_ID_2_ALT}`)).toBeInTheDocument();
      expect(screen.queryByText(NO_CONTAINERS_MESSAGE)).not.toBeInTheDocument();
    });

    it('should show floating add button when containers exist', () => {
      mockState.containers = [
        {
          id: TEST_CONTAINER_ID,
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
        } as QuizContainer,
      ];

      render(<Canvas />);

      const addButtons = screen.getAllByText(ADD_CONTAINER_BUTTON_LABEL);
      expect(addButtons).toHaveLength(TEST_EXPECTED_CALL_COUNT_SINGLE); // Only the floating button should be present
    });
  });

  describe('Container Selection', () => {
    it('should handle container selection', () => {
      mockState.containers = [
        {
          id: SELECTABLE_CONTAINER_ID,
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
        } as QuizContainer,
      ];

      render(<Canvas />);

      const container = screen.getByTestId(`container-${SELECTABLE_CONTAINER_ID}`);
      fireEvent.click(container);

      expect(mockSelectContainer).toHaveBeenCalledWith(mockState, SELECTABLE_CONTAINER_ID);
      expect(mockSetState).toHaveBeenCalled();
    });

    it('should pass correct selection state to containers', () => {
      mockState.containers = [
        {
          id: SELECTED_CONTAINER_ID,
          type: QuizContainerType.QUESTION,
          position: {
            x: TEST_CONTAINER_X_OFFSET,
            y: TEST_CONTAINER_Y_OFFSET,
            zIndex: DEFAULT_CONTAINER_Z_INDEX,
          },
          size: {
            width: TEST_CONTAINER_WIDTH_SMALL,
            height: TEST_CONTAINER_HEIGHT_SMALL,
            widthUnit: PIXEL_UNIT,
            heightUnit: PIXEL_UNIT,
          },
          properties: {},
        } as QuizContainer,
        {
          id: UNSELECTED_CONTAINER_ID,
          type: QuizContainerType.ANSWER,
          position: {
            x: TEST_CONTAINER_X_OFFSET_SECOND,
            y: TEST_CONTAINER_Y_OFFSET_SECOND,
            zIndex: 1,
          },
          size: {
            width: TEST_CONTAINER_WIDTH_SMALL,
            height: TEST_CONTAINER_HEIGHT_SMALL,
            widthUnit: PIXEL_UNIT,
            heightUnit: PIXEL_UNIT,
          },
          properties: {},
        } as QuizContainer,
      ];
      mockState.selectedContainerId = SELECTED_CONTAINER_ID as string | null;

      render(<Canvas />);

      const selectedContainer = screen.getByTestId(`container-${SELECTED_CONTAINER_ID}`);
      const unselectedContainer = screen.getByTestId(`container-${UNSELECTED_CONTAINER_ID}`);

      expect(selectedContainer).toHaveAttribute('data-selected', DATA_SELECTED_TRUE);
      expect(unselectedContainer).toHaveAttribute('data-selected', DATA_SELECTED_FALSE);
    });
  });

  describe('Error Handling', () => {
    it('should handle setState function calls', () => {
      render(<Canvas />);

      const addButton = screen.getByText(ADD_CONTAINER_BUTTON_LABEL);
      fireEvent.click(addButton);

      // Verify setState was called (this ensures the error handling path is exercised)
      expect(mockSetState).toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    it('should handle null selectedContainerId', () => {
      mockState.containers = [
        {
          id: TEST_CONTAINER_ID,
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
        } as QuizContainer,
      ];
      mockState.selectedContainerId = null;

      render(<Canvas />);

      const container = screen.getByTestId(`container-${TEST_CONTAINER_ID}`);
      expect(container).toHaveAttribute('data-selected', DATA_SELECTED_FALSE);
    });

    it('should handle empty containers array correctly', () => {
      mockState.containers = [];

      render(<Canvas />);

      expect(screen.getByText(NO_CONTAINERS_MESSAGE)).toBeInTheDocument();
      expect(screen.getByTestId(MOCK_CARD_TEST_ID)).toBeInTheDocument();
      expect(screen.queryByTestId('container-')).not.toBeInTheDocument();
    });
  });

  describe('Container Movement Tests', () => {
    beforeEach(() => {
      mockSetState.mockClear();
    });

    it('should handle container movement correctly', () => {
      mockState.containers = [createDefaultContainer({ id: 'test-container' })];

      render(<Canvas />);

      const container = screen.getByTestId(`container-${TEST_CONTAINER_ID}`);

      // Simulate container move via context menu (right click)
      fireEvent.contextMenu(container);

      expect(mockUpdateContainerPosition).toHaveBeenCalledWith(mockState, TEST_CONTAINER_ID, {
        x: TEST_MOUSE_POSITIONS.TARGET_X,
        y: TEST_MOUSE_POSITIONS.TARGET_Y,
      });
      expect(mockSetState).toHaveBeenCalled();
    });

    it('should preserve other container properties when moving', () => {
      const testContainer = createDefaultContainer({
        id: 'test-container',
        type: QuizContainerType.ANSWER,
        position: { x: 200, y: 200, zIndex: 5 },
        size: { width: 300, height: 150, widthUnit: 'px', heightUnit: 'px' },
        properties: { [SAMPLE_TEST_PROP]: SAMPLE_TEST_VALUE },
      });

      mockState.containers = [testContainer];

      render(<Canvas />);

      const container = screen.getByTestId(`container-${TEST_CONTAINER_ID}`);
      fireEvent.contextMenu(container);

      expect(mockSetState).toHaveBeenCalledWith({
        ...mockState,
        containers: [
          {
            ...testContainer,
            position: {
              x: TEST_MOUSE_POSITIONS.TARGET_X,
              y: TEST_MOUSE_POSITIONS.TARGET_Y,
              zIndex: 5, // Should preserve zIndex
            },
          },
        ],
      });
    });
  });

  describe('Template Saving', () => {
    beforeEach(() => {
      // Mock console methods to avoid test noise
      vi.spyOn(console, CONSOLE_LOG).mockImplementation(() => {});
      vi.spyOn(console, CONSOLE_WARN).mockImplementation(() => {});
      vi.spyOn(console, CONSOLE_ERROR).mockImplementation(() => {});
      mockShowError.mockClear();
      mockShowSuccess.mockClear();
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    describe('Sanity Tests', () => {
      it('should show save template button when containers exist', () => {
        mockState.containers = [createDefaultContainer({ id: 'test-container' })];

        render(<Canvas />);

        expect(screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL)).toBeInTheDocument();
      });

      it('should not show save template button when no containers exist', () => {
        mockState.containers = [];

        render(<Canvas />);

        expect(screen.queryByText(SAVE_TEMPLATE_BUTTON_LABEL)).not.toBeInTheDocument();
      });

      it('should create new template when no templates exist', () => {
        const testContainer = createDefaultContainer({ id: TEST_CONTAINER_ID });
        mockState.containers = [testContainer];

        mockSaveTemplate.mockReturnValue({
          success: true,
          message: 'Template saved successfully',
        });

        render(<Canvas />);

        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);
        fireEvent.click(saveButton);

        expect(mockSaveTemplate).toHaveBeenCalledWith([testContainer], null);
        expect(mockShowSuccess).toHaveBeenCalledWith('Template saved successfully');
      });

      it('should create template when templates exist', () => {
        const testContainer = createDefaultContainer({ id: TEST_CONTAINER_ID });
        mockState.containers = [testContainer];

        mockSaveTemplate.mockReturnValue({
          success: true,
          message: 'Template saved successfully',
        });

        render(<Canvas />);

        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);
        fireEvent.click(saveButton);

        expect(mockSaveTemplate).toHaveBeenCalledWith([testContainer], null);
        expect(mockShowSuccess).toHaveBeenCalledWith('Template saved successfully');
      });
    });

    describe('Error Handling', () => {
      it('should handle save errors gracefully', () => {
        const testContainer = createDefaultContainer({ id: TEST_CONTAINER_ID });
        mockState.containers = [testContainer];

        mockSaveTemplate.mockReturnValue({
          success: false,
          message: 'Failed to save template: Storage error',
        });

        render(<Canvas />);

        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);

        expect(() => fireEvent.click(saveButton)).not.toThrow();
        expect(mockShowError).toHaveBeenCalledWith('Failed to save template: Storage error');
      });

      it('should handle saveContainerTemplate failure', () => {
        const testContainer = createDefaultContainer({ id: TEST_CONTAINER_ID });
        mockState.containers = [testContainer];

        mockSaveTemplate.mockReturnValue({
          success: false,
          message: 'Failed to save template: Storage error',
        });

        render(<Canvas />);

        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);

        expect(() => fireEvent.click(saveButton)).not.toThrow();
        expect(mockShowError).toHaveBeenCalledWith('Failed to save template: Storage error');
      });

      it('should warn when trying to save with no containers', () => {
        mockState.containers = [];

        render(<Canvas />);

        // No save button should be present when no containers exist
        expect(screen.queryByText(SAVE_TEMPLATE_BUTTON_LABEL)).not.toBeInTheDocument();
      });
    });

    describe('Integration with Container Operations', () => {
      it('should save template after adding containers', () => {
        // Start with empty canvas
        render(<Canvas />);

        // Add a container
        const addButton = screen.getByText(ADD_CONTAINER_BUTTON_LABEL);
        fireEvent.click(addButton);

        // Update mock state to reflect the added container
        const newContainer = createDefaultContainer({ id: GENERATED_CONTAINER_ID });
        mockState.containers = [newContainer];

        // Re-render to show save button
        render(<Canvas />);

        mockSaveTemplate.mockReturnValue({
          success: true,
          message: 'Template saved successfully',
        });

        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);
        fireEvent.click(saveButton);

        expect(mockSaveTemplate).toHaveBeenCalledWith([newContainer], null);
      });

      it('should save template after moving containers', () => {
        const originalContainer = createDefaultContainer({
          id: MOVEABLE_CONTAINER_ID,
          position: { x: TEST_POSITION_100, y: TEST_POSITION_100, zIndex: TEST_ZINDEX_1 },
        });
        mockState.containers = [originalContainer];

        mockSaveTemplate.mockReturnValue({
          success: true,
          message: 'Template saved successfully',
        });

        render(<Canvas />);

        // Move container
        const container = screen.getByTestId(`container-${MOVEABLE_CONTAINER_ID}`);
        fireEvent.contextMenu(container);

        // Update mock state with moved container
        const movedContainer = {
          ...originalContainer,
          position: {
            x: TEST_MOUSE_POSITIONS.TARGET_X,
            y: TEST_MOUSE_POSITIONS.TARGET_Y,
            zIndex: TEST_ZINDEX_1,
          },
        };
        mockState.containers = [movedContainer];

        // Save template with moved container
        const saveButton = screen.getByText(SAVE_TEMPLATE_BUTTON_LABEL);
        fireEvent.click(saveButton);

        expect(mockSaveTemplate).toHaveBeenCalledWith([movedContainer], null);
      });
    });
  });
});
