/**
 * Tests for Sidebar component
 * Tests the left sidebar component
 */

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Sidebar } from '../../../app/editor-template/components/Sidebar';
import {
  BLOCK_STACK_TEST_ID,
  CARD_TEST_ID,
  CssUnit,
  DIVIDER_TEST_ID,
  GapSize,
  INLINE_STACK_TEST_ID,
  SELECT_TEST_ID,
  SIDEBAR_TEST_ID,
  TEXT_FIELD_TEST_ID,
  X_UNIT_PROPERTY,
  Y_UNIT_PROPERTY,
} from '../../../app/editor-template/constants/editor.constants';
import { FieldAssignmentProvider } from '../../../app/editor-template/contexts/FieldAssignmentContext';
import { QuizContainer, QuizContainerType } from '../../../app/editor-template/types/editor.types';
import {
  BUTTON_TEST_ID,
  GAP_DATA_ATTRIBUTE,
  RENDERS_BLOCK_STACK_WITH_CORRECT_GAP_TEST,
  RENDERS_CARD_COMPONENT_TEST,
  RENDERS_WITHOUT_CRASHING_TEST,
  RENDERS_WITH_CORRECT_TEST_ID_TEST,
  SAMPLE_CONTAINER_ID_1,
  SIDEBAR_COMPONENT_SUITE,
  TEST_POSITION_100,
  TEST_POSITION_200,
  TEST_SIZE_300,
  TEST_SIZE_400,
  TEST_ZINDEX_1,
  TEXT_VARIANT_TEST_ID_PREFIX,
} from '../constants/test.constants';

// Mock the common components
vi.mock('../../../app/components', () => ({
  BlockStack: ({ children, gap }: { children: React.ReactNode; gap: string }) => (
    <div data-testid={BLOCK_STACK_TEST_ID} data-gap={gap}>
      {children}
    </div>
  ),
  Card: ({ children }: { children: React.ReactNode }) => (
    <div data-testid={CARD_TEST_ID}>{children}</div>
  ),
  SidebarToggle: ({
    isCollapsed,
    onToggle,
    accessibilityLabel,
  }: {
    isCollapsed: boolean;
    onToggle: () => void;
    accessibilityLabel?: string;
  }) => {
    const symbol = isCollapsed ? '▶' : '◀';
    const defaultLabel = isCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
    return (
      <button
        className='polaris-button polaris-sidebar-toggle'
        onClick={onToggle}
        aria-label={accessibilityLabel || defaultLabel}
      >
        {symbol}
      </button>
    );
  },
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
      <Element data-testid={`${TEXT_VARIANT_TEST_ID_PREFIX}${variant}`} data-tone={tone}>
        {children}
      </Element>
    );
  },
  InlineStack: ({
    children,
    gap,
    align,
    wrap,
  }: {
    children: React.ReactNode;
    gap: string;
    align?: string;
    wrap?: boolean;
  }) => (
    <div data-testid={INLINE_STACK_TEST_ID} data-gap={gap} data-align={align} data-wrap={wrap}>
      {children}
    </div>
  ),
  Divider: () => <div data-testid={DIVIDER_TEST_ID} />,
  Button: ({
    children,
    variant,
    onClick,
    disabled,
  }: {
    children: React.ReactNode;
    variant?: string;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <button
      data-testid={BUTTON_TEST_ID}
      data-variant={variant}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  ),
  Select: ({
    label,
    options,
    value,
    onChange,
    disabled,
  }: {
    label: string;
    options: Array<{ label: string; value: string }>;
    value: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
  }) => (
    <select data-testid={SELECT_TEST_ID} aria-label={label} value={value} disabled={disabled}>
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
  TextField: ({
    label,
    type,
    value,
    autoComplete,
    onChange,
    disabled,
  }: {
    label: string;
    type?: string;
    value: string;
    autoComplete?: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
  }) => (
    <input
      data-testid={TEXT_FIELD_TEST_ID}
      type={type}
      value={value}
      aria-label={label}
      autoComplete={autoComplete}
      onChange={e => onChange?.(e.target.value)}
      disabled={disabled}
    />
  ),
}));

// Test data
const mockContainer: QuizContainer = {
  id: SAMPLE_CONTAINER_ID_1,
  type: QuizContainerType.QUESTION,
  position: { x: TEST_POSITION_100, y: TEST_POSITION_200, zIndex: TEST_ZINDEX_1 },
  size: {
    width: TEST_SIZE_300,
    height: TEST_SIZE_400,
    widthUnit: CssUnit.PIXEL,
    heightUnit: CssUnit.PIXEL,
  },
  properties: { [X_UNIT_PROPERTY]: CssUnit.PIXEL, [Y_UNIT_PROPERTY]: CssUnit.PIXEL },
};

const mockOnUpdateContainer = vi.fn();

describe(SIDEBAR_COMPONENT_SUITE, () => {
  it(RENDERS_WITHOUT_CRASHING_TEST, () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={null} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );
    expect(screen.getByTestId(SIDEBAR_TEST_ID)).toBeInTheDocument();
  });

  it(RENDERS_WITH_CORRECT_TEST_ID_TEST, () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={null} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );
    const sidebar = screen.getByTestId(SIDEBAR_TEST_ID);
    expect(sidebar).toBeInTheDocument();
  });

  it(RENDERS_CARD_COMPONENT_TEST, () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={null} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );
    expect(screen.getByTestId(CARD_TEST_ID)).toBeInTheDocument();
  });

  it(RENDERS_BLOCK_STACK_WITH_CORRECT_GAP_TEST, () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={null} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );
    const blockStacks = screen.getAllByTestId(BLOCK_STACK_TEST_ID);
    const mainBlockStack = blockStacks.find(
      element => element.getAttribute(GAP_DATA_ATTRIBUTE) === GapSize.EXTRA_LARGE
    );
    expect(mainBlockStack).toBeDefined();
    expect(mainBlockStack).toHaveAttribute(GAP_DATA_ATTRIBUTE, GapSize.EXTRA_LARGE);
  });

  it('renders with selected container values', () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={mockContainer} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );

    // Check that text fields show container values
    const textFields = screen.getAllByTestId('text-field');
    expect(textFields[0]).toHaveValue(TEST_POSITION_100);
    expect(textFields[1]).toHaveValue(TEST_POSITION_200);
    expect(textFields[2]).toHaveValue(TEST_ZINDEX_1);
    expect(textFields[3]).toHaveValue(TEST_SIZE_300);
    expect(textFields[4]).toHaveValue(TEST_SIZE_400);

    // Check that select fields show container units
    const selects = screen.getAllByTestId('select');
    expect(selects[0]).toHaveValue(CssUnit.PIXEL);
    expect(selects[1]).toHaveValue(CssUnit.PIXEL);
    expect(selects[2]).toHaveValue(CssUnit.PIXEL);
    expect(selects[3]).toHaveValue(CssUnit.PIXEL);
  });

  it('renders disabled fields when no container is selected', () => {
    render(
      <FieldAssignmentProvider>
        <Sidebar selectedContainer={null} onUpdateContainer={mockOnUpdateContainer} />
      </FieldAssignmentProvider>
    );

    // Check that all form fields are disabled
    const textFields = screen.getAllByTestId('text-field');
    const selects = screen.getAllByTestId('select');

    textFields.forEach(field => {
      expect(field).toBeDisabled();
    });

    selects.forEach(select => {
      expect(select).toBeDisabled();
    });
  });
});
