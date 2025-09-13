/**
 * Tests for EditorLayout component
 * Tests the layout wrapper component with style mode functionality
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { EditorLayout } from '../../../app/editor-template/components/core/EditorLayout';
import { CANVAS_TEST_ID } from '../../../app/editor-template/constants/canvas.constants';
import { SIDEBAR_TEST_ID } from '../../../app/editor-template/constants/editor.constants';
import {
  EDITOR_CONTAINER_TEST_ID,
  QUIZ_EDITOR_PAGE_TITLE,
  STYLE_MODE_TOGGLE_EMOJI,
  STYLE_MODE_TOGGLE_ENTER_TITLE,
  STYLE_MODE_TOGGLE_EXIT_TITLE,
  STYLE_SIDEBAR_TEST_ID,
} from '../../../app/editor-template/constants/layout.constants';
import {
  TEST_ROLES,
  TEST_LABELS,
  CSS_CLASSES,
  MOCK_VALUES,
} from '../../constants/testSetup.constants';

// Mock the hooks and context providers
vi.mock('../../../app/editor-template/hooks/useEditorState', () => ({
  useEditorState: vi.fn(() => ({
    state: {
      containers: MOCK_VALUES.EMPTY_ARRAY,
      selectedContainerId: MOCK_VALUES.NULL,
    },
    setState: vi.fn(),
  })),
}));

vi.mock('../../../app/editor-template/contexts/FieldAssignmentContext', () => ({
  FieldAssignmentProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('../../../app/editor-template/components/Canvas', () => ({
  Canvas: () => <div data-testid={CANVAS_TEST_ID}>{TEST_LABELS.MOCK_CANVAS_TEXT}</div>,
}));

vi.mock('../../../app/editor-template/components/Sidebar', () => ({
  Sidebar: () => <div data-testid={SIDEBAR_TEST_ID}>{TEST_LABELS.MOCK_SIDEBAR_TEXT}</div>,
}));

vi.mock('../../../app/editor-template/components/StyleSidebar', () => ({
  StyleSidebar: () => (
    <div data-testid={STYLE_SIDEBAR_TEST_ID}>{TEST_LABELS.MOCK_STYLE_SIDEBAR_TEXT}</div>
  ),
}));

describe('EditorLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<EditorLayout />);

    expect(screen.getByTestId(EDITOR_CONTAINER_TEST_ID)).toBeInTheDocument();
    expect(screen.getByTestId(CANVAS_TEST_ID)).toBeInTheDocument();
    expect(screen.getByTestId(SIDEBAR_TEST_ID)).toBeInTheDocument();
  });

  it('renders with correct page title', () => {
    render(<EditorLayout />);

    expect(screen.getByText(QUIZ_EDITOR_PAGE_TITLE)).toBeInTheDocument();
  });

  it('renders style mode toggle button with correct emoji', () => {
    render(<EditorLayout />);

    const toggleButton = screen.getByRole(TEST_ROLES.BUTTON);
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton).toHaveTextContent(STYLE_MODE_TOGGLE_EMOJI);
  });

  it('does not render StyleSidebar initially', () => {
    render(<EditorLayout />);

    expect(screen.queryByTestId(STYLE_SIDEBAR_TEST_ID)).not.toBeInTheDocument();
  });

  it('toggles style mode when button is clicked', () => {
    render(<EditorLayout />);

    const toggleButton = screen.getByRole(TEST_ROLES.BUTTON);

    // Initially should show "enter style mode" title
    expect(toggleButton).toHaveAccessibleName(STYLE_MODE_TOGGLE_ENTER_TITLE);
    expect(screen.queryByTestId(STYLE_SIDEBAR_TEST_ID)).not.toBeInTheDocument();

    // Click to enter style mode
    fireEvent.click(toggleButton);

    // Now should show StyleSidebar and "exit style mode" title
    expect(screen.getByTestId(STYLE_SIDEBAR_TEST_ID)).toBeInTheDocument();
    expect(toggleButton).toHaveAccessibleName(STYLE_MODE_TOGGLE_EXIT_TITLE);

    // Click again to exit style mode
    fireEvent.click(toggleButton);

    // Should hide StyleSidebar and show "enter style mode" title
    expect(screen.queryByTestId(STYLE_SIDEBAR_TEST_ID)).not.toBeInTheDocument();
    expect(toggleButton).toHaveAccessibleName(STYLE_MODE_TOGGLE_ENTER_TITLE);
  });

  it('applies withStyleSidebar class when style mode is active', () => {
    render(<EditorLayout />);

    const toggleButton = screen.getByRole(TEST_ROLES.BUTTON);
    const container = screen.getByTestId(EDITOR_CONTAINER_TEST_ID);

    // Initially should not have the class
    expect(container.className).not.toContain(CSS_CLASSES.WITH_STYLE_SIDEBAR);

    // Click to enter style mode
    fireEvent.click(toggleButton);

    // Verify the style mode is applied and CSS class is added
    expect(container.className).toContain(CSS_CLASSES.WITH_STYLE_SIDEBAR);
  });

  it('handles multiple rapid toggle clicks', () => {
    render(<EditorLayout />);

    const toggleButton = screen.getByRole(TEST_ROLES.BUTTON);
    const container = screen.getByTestId(EDITOR_CONTAINER_TEST_ID);

    // Click multiple times rapidly
    fireEvent.click(toggleButton);
    fireEvent.click(toggleButton);
    fireEvent.click(toggleButton);

    // Should be in style mode (odd number of clicks)
    expect(screen.getByTestId(STYLE_SIDEBAR_TEST_ID)).toBeInTheDocument();
    expect(container.className).toContain(CSS_CLASSES.WITH_STYLE_SIDEBAR);
    expect(toggleButton).toHaveAccessibleName(STYLE_MODE_TOGGLE_EXIT_TITLE);
  });
});
