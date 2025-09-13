/**
 * Tests for DroppableContainer component
 * Tests the droppable container component functionality
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DroppableContainer } from '../../../app/editor-template/components/DroppableContainer';
import { FieldAssignmentProvider } from '../../../app/editor-template/contexts/FieldAssignmentContext';
import type { JsonField, QuizContainer } from '../../../app/editor-template/types/editor.types';
import { QuizContainerType } from '../../../app/editor-template/types/editor.types';
import {
  MOCK_USER_NAME_FIELD_PATH,
  MOCK_USER_NAME_VALUE,
  SAMPLE_CONTAINER_ID_1,
  TEST_CONTENT_STRING,
  TEST_CONTENT_TEST_ID,
} from '../constants/test.constants';

// Mock the common components
vi.mock('../../../app/components', () => ({
  BlockStack: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Text: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const mockContainer: QuizContainer = {
  id: SAMPLE_CONTAINER_ID_1,
  type: QuizContainerType.QUESTION,
  position: { x: 100, y: 100 },
  size: { width: 200, height: 150 },
  properties: {},
  assignedFields: [],
};

const mockField: JsonField = {
  path: MOCK_USER_NAME_FIELD_PATH,
  value: MOCK_USER_NAME_VALUE,
  displayName: MOCK_USER_NAME_FIELD_PATH,
};

describe('DroppableContainer', () => {
  it('renders children correctly', () => {
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    expect(screen.getByText(TEST_CONTENT_STRING)).toBeInTheDocument();
  });

  it('shows assigned field when container has one', () => {
    const containerWithField: QuizContainer = {
      ...mockContainer,
      assignedFields: [mockField],
    };
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={containerWithField} onFieldDrop={onFieldDrop}>
          <div>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    // Should show the field in "fieldName : fieldValue" format
    expect(
      screen.getByText(new RegExp(`${MOCK_USER_NAME_FIELD_PATH} : ${MOCK_USER_NAME_VALUE}`))
    ).toBeInTheDocument();
  });

  it('handles drag over events', () => {
    const onFieldDrop = vi.fn();

    const { container: rootContainer } = render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div data-testid={TEST_CONTENT_TEST_ID}>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const testContent = screen.getByTestId(TEST_CONTENT_TEST_ID);

    // Mock DataTransfer with proper setter for dropEffect
    const mockDataTransfer = {
      dropEffect: '',
      setData: vi.fn(),
      getData: vi.fn(),
    };

    // Fire the dragOver event on the test content element (which should have the handlers attached)
    fireEvent.dragOver(testContent, {
      dataTransfer: mockDataTransfer,
    });

    // Should show drag over state (checking for CSS module class)
    expect(testContent.className).toContain('dragOver');
  });

  it('handles drop events and calls onFieldDrop', () => {
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div data-testid={TEST_CONTENT_TEST_ID}>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const testContent = screen.getByTestId(TEST_CONTENT_TEST_ID);

    // Mock DataTransfer with field data
    const mockDataTransfer = {
      getData: vi.fn().mockReturnValue(JSON.stringify(mockField)),
      setData: vi.fn(),
      dropEffect: 'copy',
    };

    // First trigger dragOver to set up the drop zone
    fireEvent.dragOver(testContent, {
      dataTransfer: mockDataTransfer,
    });

    // Then trigger the drop
    fireEvent.drop(testContent, {
      dataTransfer: mockDataTransfer,
      preventDefault: vi.fn(),
    });

    expect(mockDataTransfer.getData).toHaveBeenCalledWith('application/json');
    expect(onFieldDrop).toHaveBeenCalledWith(mockContainer.id, mockField);
  });

  it('handles drag leave events', () => {
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div data-testid={TEST_CONTENT_TEST_ID}>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const testContent = screen.getByTestId(TEST_CONTENT_TEST_ID);

    // Mock DataTransfer for drag over
    const mockDataTransfer = {
      dropEffect: '',
      setData: vi.fn(),
      getData: vi.fn(),
    };

    // First drag over to set drag state
    fireEvent.dragOver(testContent, {
      dataTransfer: mockDataTransfer,
    });
    expect(testContent.className).toContain('dragOver');

    // Then drag leave
    fireEvent.dragLeave(testContent, {
      relatedTarget: null, // Simulating leaving the container entirely
    });

    expect(testContent.className).not.toContain('dragOver');
  });

  it('shows drop zone indicator during drag over', () => {
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div data-testid={TEST_CONTENT_TEST_ID}>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const testContent = screen.getByTestId(TEST_CONTENT_TEST_ID);

    // Mock DataTransfer for drag over
    const mockDataTransfer = {
      getData: vi.fn(),
      setData: vi.fn(),
      dropEffect: 'copy',
    };

    fireEvent.dragOver(testContent, {
      dataTransfer: mockDataTransfer,
    });

    // Use a more flexible text matcher
    expect(screen.getByText(/Drop field here/)).toBeInTheDocument();
  });

  it('calls onFieldRemove when remove button is clicked', () => {
    const containerWithField: QuizContainer = {
      ...mockContainer,
      assignedFields: [mockField],
    };
    const onFieldDrop = vi.fn();
    const onFieldRemove = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer
          container={containerWithField}
          onFieldDrop={onFieldDrop}
          onFieldRemove={onFieldRemove}
        >
          <div>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const removeButton = screen.getByTitle(`Remove ${MOCK_USER_NAME_FIELD_PATH}`);
    fireEvent.click(removeButton);

    expect(onFieldRemove).toHaveBeenCalledWith(mockContainer.id, mockField.path);
  });

  it('handles invalid JSON data gracefully', () => {
    const onFieldDrop = vi.fn();

    render(
      <FieldAssignmentProvider>
        <DroppableContainer container={mockContainer} onFieldDrop={onFieldDrop}>
          <div data-testid={TEST_CONTENT_TEST_ID}>{TEST_CONTENT_STRING}</div>
        </DroppableContainer>
      </FieldAssignmentProvider>
    );

    const testContent = screen.getByTestId(TEST_CONTENT_TEST_ID);

    // Mock DataTransfer with invalid JSON
    const mockDataTransfer = {
      getData: vi.fn().mockReturnValue('invalid json'),
      setData: vi.fn(),
      dropEffect: 'copy',
    };

    // First trigger dragOver to set up the drop zone
    fireEvent.dragOver(testContent, {
      dataTransfer: mockDataTransfer,
    });

    // Then trigger the drop
    fireEvent.drop(testContent, {
      dataTransfer: mockDataTransfer,
      preventDefault: vi.fn(),
    });

    // Should not call onFieldDrop when JSON is invalid - error is handled silently
    expect(onFieldDrop).not.toHaveBeenCalled();
  });
});
