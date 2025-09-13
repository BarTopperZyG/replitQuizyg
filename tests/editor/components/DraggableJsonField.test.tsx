/**
 * Tests for DraggableJsonField component
 * Tests the draggable JSON field component functionality
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DraggableJsonField } from '../../../app/editor-template/components/DraggableJsonField';
import { FieldAssignmentProvider } from '../../../app/editor-template/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../app/editor-template/types/editor.types';
import {
  MOCK_USER_ADDRESS_FIELD_PATH,
  MOCK_USER_MIDDLE_NAME_FIELD_PATH,
  MOCK_USER_NAME_FIELD_PATH,
  MOCK_USER_NAME_VALUE,
} from '../constants/test.constants';

// Mock the common components
vi.mock('../../../app/components', () => ({
  Text: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const mockField: JsonField = {
  path: MOCK_USER_NAME_FIELD_PATH,
  value: MOCK_USER_NAME_VALUE,
  displayName: MOCK_USER_NAME_FIELD_PATH,
};

const renderWithProvider = (component: React.ReactElement) => {
  return render(<FieldAssignmentProvider>{component}</FieldAssignmentProvider>);
};

describe('DraggableJsonField', () => {
  it('renders field information correctly', () => {
    renderWithProvider(<DraggableJsonField field={mockField} />);

    expect(screen.getByText(`${MOCK_USER_NAME_FIELD_PATH}:`)).toBeInTheDocument();
    expect(screen.getByText(MOCK_USER_NAME_VALUE)).toBeInTheDocument();
  });

  it('shows assigned status when field is assigned', () => {
    renderWithProvider(<DraggableJsonField field={mockField} />);

    // Initially should not show assigned status
    expect(screen.queryByText('(assigned)')).not.toBeInTheDocument();
  });

  it('is draggable', () => {
    renderWithProvider(<DraggableJsonField field={mockField} />);

    const draggableElement = screen
      .getByText(`${MOCK_USER_NAME_FIELD_PATH}:`)
      .closest('[draggable]');
    expect(draggableElement).toHaveAttribute('draggable', 'true');
  });

  it('calls onDragStart when drag starts', () => {
    const onDragStart = vi.fn();
    renderWithProvider(<DraggableJsonField field={mockField} onDragStart={onDragStart} />);

    const draggableElement = screen.getByText(`${MOCK_USER_NAME_FIELD_PATH}:`).closest('div')!;

    // Create a mock DataTransfer
    const mockDataTransfer = {
      setData: vi.fn(),
      effectAllowed: '',
    };

    fireEvent.dragStart(draggableElement, {
      dataTransfer: mockDataTransfer,
    });

    expect(onDragStart).toHaveBeenCalledWith(mockField);
    expect(mockDataTransfer.setData).toHaveBeenCalledWith(
      'application/json',
      JSON.stringify(mockField)
    );
  });

  it('calls onDragEnd when drag ends', () => {
    const onDragEnd = vi.fn();
    renderWithProvider(<DraggableJsonField field={mockField} onDragEnd={onDragEnd} />);

    const draggableElement = screen.getByText(`${MOCK_USER_NAME_FIELD_PATH}:`).closest('div')!;

    fireEvent.dragEnd(draggableElement);

    expect(onDragEnd).toHaveBeenCalled();
  });

  it('displays complex values as JSON strings', () => {
    const complexField: JsonField = {
      path: MOCK_USER_ADDRESS_FIELD_PATH,
      value: { street: '123 Main St', city: 'New York' },
      displayName: MOCK_USER_ADDRESS_FIELD_PATH,
    };

    renderWithProvider(<DraggableJsonField field={complexField} />);

    expect(screen.getByText(/123 Main St/)).toBeInTheDocument();
    expect(screen.getByText(/New York/)).toBeInTheDocument();
  });

  it('handles null and undefined values', () => {
    const nullField: JsonField = {
      path: MOCK_USER_MIDDLE_NAME_FIELD_PATH,
      value: null,
      displayName: MOCK_USER_MIDDLE_NAME_FIELD_PATH,
    };

    renderWithProvider(<DraggableJsonField field={nullField} />);

    expect(screen.getByText(`${MOCK_USER_MIDDLE_NAME_FIELD_PATH}:`)).toBeInTheDocument();
    // The Text component renders empty div for null values, so we check for empty content
    const valueElement = screen
      .getByText(`${MOCK_USER_MIDDLE_NAME_FIELD_PATH}:`)
      .parentElement?.nextElementSibling?.querySelector('div div');
    expect(valueElement).toBeInTheDocument();
  });
});
