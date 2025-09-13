/**
 * Tests for StyleSidebar component
 * Tests the style editing sidebar component
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StyleSidebar } from '../../../app/editor-template/components/StyleSidebar';
import {
  STYLE_SIDEBAR_TEST_ID,
  STYLE_SIDEBAR_TITLE,
  STYLE_SIDEBAR_DESCRIPTION,
} from '../../../app/editor-template/constants/layout.constants';
import { GapSize } from '../../../app/editor-template/constants/editor.constants';
import {
  TEST_ATTRIBUTES,
  TEST_SELECTORS,
  MOCK_RETURN_VALUES,
  CSS_CLASSES,
} from '../../constants/testSetup.constants';

describe('StyleSidebar', () => {
  it('renders without crashing', () => {
    render(<StyleSidebar />);

    expect(screen.getByTestId(STYLE_SIDEBAR_TEST_ID)).toBeInTheDocument();
    // Check for actual rendered elements instead of test IDs that don't exist in mocks
    expect(screen.getByText(STYLE_SIDEBAR_TITLE)).toBeInTheDocument();
    expect(screen.getByText(STYLE_SIDEBAR_DESCRIPTION)).toBeInTheDocument();

    // Check that toggle button is present
    const toggleButton = document.querySelector(TEST_SELECTORS.POLARIS_SIDEBAR_TOGGLE);
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton).toHaveTextContent(MOCK_RETURN_VALUES.COLLAPSE_SYMBOL);
  });

  it('renders with correct CSS class', () => {
    render(<StyleSidebar />);

    const sidebar = screen.getByTestId(STYLE_SIDEBAR_TEST_ID);
    // CSS modules create hashed class names, so check that it contains the base class
    expect(sidebar.className).toContain(CSS_CLASSES.STYLE_SIDEBAR_BASE);
  });

  it('renders title and description text', () => {
    render(<StyleSidebar />);

    expect(screen.getByText(STYLE_SIDEBAR_TITLE)).toBeInTheDocument();
    expect(screen.getByText(STYLE_SIDEBAR_DESCRIPTION)).toBeInTheDocument();
  });

  it('renders with correct BlockStack gap size', () => {
    render(<StyleSidebar />);

    // Find BlockStack by class since test setup doesn't provide test IDs for mocked components
    const blockStack = document.querySelector(TEST_SELECTORS.POLARIS_BLOCK_STACK);
    expect(blockStack).toHaveAttribute(TEST_ATTRIBUTES.GAP, GapSize.LARGE);
  });

  it('maintains proper component hierarchy', () => {
    render(<StyleSidebar />);

    const sidebar = screen.getByTestId(STYLE_SIDEBAR_TEST_ID);
    // Find elements by class since mocked components don't have test IDs
    const card = document.querySelector(TEST_SELECTORS.POLARIS_CARD);
    const blockStack = document.querySelector(TEST_SELECTORS.POLARIS_BLOCK_STACK);
    const toggleButton = document.querySelector(TEST_SELECTORS.POLARIS_SIDEBAR_TOGGLE);

    // Verify component hierarchy
    expect(sidebar).toContainElement(card as HTMLElement);
    expect(card).toContainElement(blockStack as HTMLElement);
    expect(card).toContainElement(toggleButton as HTMLElement);
  });

  it('renders consistently on multiple renders', () => {
    const { rerender } = render(<StyleSidebar />);

    expect(screen.getByTestId(STYLE_SIDEBAR_TEST_ID)).toBeInTheDocument();
    expect(screen.getByText(STYLE_SIDEBAR_TITLE)).toBeInTheDocument();
    expect(document.querySelector(TEST_SELECTORS.POLARIS_SIDEBAR_TOGGLE)).toBeInTheDocument();

    rerender(<StyleSidebar />);

    expect(screen.getByTestId(STYLE_SIDEBAR_TEST_ID)).toBeInTheDocument();
    expect(screen.getByText(STYLE_SIDEBAR_TITLE)).toBeInTheDocument();
    expect(document.querySelector(TEST_SELECTORS.POLARIS_SIDEBAR_TOGGLE)).toBeInTheDocument();
  });

  it('toggles collapse state when toggle button is clicked', () => {
    render(<StyleSidebar />);

    const toggleButton = document.querySelector(
      TEST_SELECTORS.POLARIS_SIDEBAR_TOGGLE
    ) as HTMLElement;
    expect(toggleButton).toBeInTheDocument();

    // Initially expanded, should show collapse symbol
    expect(toggleButton).toHaveTextContent(MOCK_RETURN_VALUES.COLLAPSE_SYMBOL);
    expect(screen.getByText(STYLE_SIDEBAR_TITLE)).toBeInTheDocument();
    expect(screen.getByText(STYLE_SIDEBAR_DESCRIPTION)).toBeInTheDocument();

    // Click to collapse
    fireEvent.click(toggleButton);

    // Should now show expand symbol and hide content
    expect(toggleButton).toHaveTextContent(MOCK_RETURN_VALUES.EXPAND_SYMBOL);
    expect(screen.queryByText(STYLE_SIDEBAR_DESCRIPTION)).not.toBeInTheDocument();

    // Click to expand again
    fireEvent.click(toggleButton);

    // Should show collapse symbol and show content again
    expect(toggleButton).toHaveTextContent(MOCK_RETURN_VALUES.COLLAPSE_SYMBOL);
    expect(screen.getByText(STYLE_SIDEBAR_DESCRIPTION)).toBeInTheDocument();
  });
});
