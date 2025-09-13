/**
 * Tests for SidebarToggle component
 * Tests the sidebar toggle button component
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SidebarToggle } from '../../../app/components/SidebarToggle';
import { MOCK_RETURN_VALUES, TEST_ROLES, TEST_LABELS } from '../../constants/testSetup.constants';

describe('SidebarToggle', () => {
  it('renders without crashing', () => {
    const mockOnToggle = vi.fn();
    render(<SidebarToggle isCollapsed={false} onToggle={mockOnToggle} />);

    const button = screen.getByRole(TEST_ROLES.BUTTON);
    expect(button).toBeInTheDocument();
  });

  it('shows collapse symbol when expanded', () => {
    const mockOnToggle = vi.fn();
    render(<SidebarToggle isCollapsed={false} onToggle={mockOnToggle} />);

    const button = screen.getByRole(TEST_ROLES.BUTTON);
    expect(button).toHaveTextContent(MOCK_RETURN_VALUES.COLLAPSE_SYMBOL);
    expect(button).toHaveAttribute('aria-label', MOCK_RETURN_VALUES.COLLAPSE_LABEL);
  });

  it('shows expand symbol when collapsed', () => {
    const mockOnToggle = vi.fn();
    render(<SidebarToggle isCollapsed={true} onToggle={mockOnToggle} />);

    const button = screen.getByRole(TEST_ROLES.BUTTON);
    expect(button).toHaveTextContent(MOCK_RETURN_VALUES.EXPAND_SYMBOL);
    expect(button).toHaveAttribute('aria-label', MOCK_RETURN_VALUES.EXPAND_LABEL);
  });

  it('uses custom accessibility label when provided', () => {
    const mockOnToggle = vi.fn();
    render(
      <SidebarToggle
        isCollapsed={false}
        onToggle={mockOnToggle}
        accessibilityLabel={TEST_LABELS.CUSTOM_ACCESSIBILITY_LABEL}
      />
    );

    const button = screen.getByRole(TEST_ROLES.BUTTON);
    expect(button).toHaveAttribute('aria-label', TEST_LABELS.CUSTOM_ACCESSIBILITY_LABEL);
  });

  it('calls onToggle when clicked', () => {
    const mockOnToggle = vi.fn();
    render(<SidebarToggle isCollapsed={false} onToggle={mockOnToggle} />);

    const button = screen.getByRole(TEST_ROLES.BUTTON);
    fireEvent.click(button);

    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });

  it('calls onToggle multiple times when clicked multiple times', () => {
    const mockOnToggle = vi.fn();
    render(<SidebarToggle isCollapsed={false} onToggle={mockOnToggle} />);

    const CLICK_COUNT = 3;
    const button = screen.getByRole(TEST_ROLES.BUTTON);
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockOnToggle).toHaveBeenCalledTimes(CLICK_COUNT);
  });

  it('renders consistently regardless of collapsed state', () => {
    const mockOnToggle = vi.fn();
    const { rerender } = render(<SidebarToggle isCollapsed={false} onToggle={mockOnToggle} />);

    expect(screen.getByRole(TEST_ROLES.BUTTON)).toBeInTheDocument();

    rerender(<SidebarToggle isCollapsed={true} onToggle={mockOnToggle} />);

    expect(screen.getByRole(TEST_ROLES.BUTTON)).toBeInTheDocument();
  });
});
