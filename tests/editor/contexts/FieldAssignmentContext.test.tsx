/**
 * Tests for FieldAssignmentContext
 * Tests the field assignment context functionality
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  FieldAssignmentProvider,
  useFieldAssignment,
} from '../../../app/editor-template/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../app/editor-template/types/editor.types';
import {
  MOCK_USER_EMAIL_FIELD_PATH,
  MOCK_USER_EMAIL_VALUE,
  MOCK_USER_NAME_FIELD_PATH,
  MOCK_USER_NAME_VALUE,
  SAMPLE_CONTAINER_ID_1,
  SAMPLE_CONTAINER_ID_2,
} from '../constants/test.constants';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

// Field assignment storage is now handled within the Quiz system

const mockField1: JsonField = {
  path: MOCK_USER_NAME_FIELD_PATH,
  value: MOCK_USER_NAME_VALUE,
  displayName: MOCK_USER_NAME_FIELD_PATH,
};

const mockField2: JsonField = {
  path: MOCK_USER_EMAIL_FIELD_PATH,
  value: MOCK_USER_EMAIL_VALUE,
  displayName: MOCK_USER_EMAIL_FIELD_PATH,
};

// Test component that uses the context
function TestComponent() {
  const {
    assignments,
    assignFieldToContainer,
    removeFieldFromContainer,
    getAssignedFields,
    getAssignedField,
    isFieldAssigned,
    getFieldAssignment,
  } = useFieldAssignment();

  return (
    <div>
      <div data-testid='assignments-count'>{assignments.length}</div>

      <button
        onClick={() => assignFieldToContainer(SAMPLE_CONTAINER_ID_1, mockField1)}
        data-testid='assign-field-1'
      >
        Assign Field 1
      </button>

      <button
        onClick={() => assignFieldToContainer(SAMPLE_CONTAINER_ID_2, mockField2)}
        data-testid='assign-field-2'
      >
        Assign Field 2
      </button>

      <button
        onClick={() => assignFieldToContainer(SAMPLE_CONTAINER_ID_1, mockField2)}
        data-testid='reassign-field-2'
      >
        Reassign Field 2 to Container 1
      </button>

      <button
        onClick={() => removeFieldFromContainer(SAMPLE_CONTAINER_ID_1, mockField1.path)}
        data-testid='remove-field-1'
      >
        Remove Field 1
      </button>

      <div data-testid={`${SAMPLE_CONTAINER_ID_1}-fields`}>
        {getAssignedFields(SAMPLE_CONTAINER_ID_1).map(field => (
          <div key={field.path}>{field.displayName}</div>
        ))}
      </div>

      <div data-testid={`${SAMPLE_CONTAINER_ID_2}-fields`}>
        {getAssignedFields(SAMPLE_CONTAINER_ID_2).map(field => (
          <div key={field.path}>{field.displayName}</div>
        ))}
      </div>

      <div data-testid='field-1-assigned'>{isFieldAssigned(mockField1.path).toString()}</div>
      <div data-testid='field-2-assigned'>{isFieldAssigned(mockField2.path).toString()}</div>

      <div data-testid='field-1-assignment'>
        {getFieldAssignment(mockField1.path)?.containerId || 'none'}
      </div>
      <div data-testid='field-2-assignment'>
        {getFieldAssignment(mockField2.path)?.containerId || 'none'}
      </div>
    </div>
  );
}

describe('FieldAssignmentContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });
  it('provides initial empty state', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    expect(screen.getByTestId('assignments-count')).toHaveTextContent('0');
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('false');
    expect(screen.getByTestId('field-2-assigned')).toHaveTextContent('false');
    expect(screen.getByTestId('field-1-assignment')).toHaveTextContent('none');
    expect(screen.getByTestId('field-2-assignment')).toHaveTextContent('none');
  });

  it('assigns fields to containers', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    fireEvent.click(screen.getByTestId('assign-field-1'));

    expect(screen.getByTestId('assignments-count')).toHaveTextContent('1');
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('true');
    expect(screen.getByTestId('field-1-assignment')).toHaveTextContent(SAMPLE_CONTAINER_ID_1);
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_NAME_FIELD_PATH
    );
  });

  it('assigns multiple fields to different containers', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    fireEvent.click(screen.getByTestId('assign-field-1'));
    fireEvent.click(screen.getByTestId('assign-field-2'));

    expect(screen.getByTestId('assignments-count')).toHaveTextContent('2');
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('true');
    expect(screen.getByTestId('field-2-assigned')).toHaveTextContent('true');
    expect(screen.getByTestId('field-1-assignment')).toHaveTextContent(SAMPLE_CONTAINER_ID_1);
    expect(screen.getByTestId('field-2-assignment')).toHaveTextContent(SAMPLE_CONTAINER_ID_2);
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_NAME_FIELD_PATH
    );
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_2}-fields`)).toHaveTextContent(
      MOCK_USER_EMAIL_FIELD_PATH
    );
  });

  it('reassigns fields to different containers', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    // First assign field 2 to container 2
    fireEvent.click(screen.getByTestId('assign-field-2'));
    expect(screen.getByTestId('field-2-assignment')).toHaveTextContent(SAMPLE_CONTAINER_ID_2);
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_2}-fields`)).toHaveTextContent(
      MOCK_USER_EMAIL_FIELD_PATH
    );

    // Then reassign field 2 to container 1
    fireEvent.click(screen.getByTestId('reassign-field-2'));
    expect(screen.getByTestId('field-2-assignment')).toHaveTextContent(SAMPLE_CONTAINER_ID_1);
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_EMAIL_FIELD_PATH
    );
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_2}-fields`)).toHaveTextContent('');

    // Should still have only 1 assignment (the reassignment replaced the old one)
    expect(screen.getByTestId('assignments-count')).toHaveTextContent('1');
  });

  it('removes field assignments', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    // First assign a field
    fireEvent.click(screen.getByTestId('assign-field-1'));
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('true');
    expect(screen.getByTestId('assignments-count')).toHaveTextContent('1');

    // Then remove it
    fireEvent.click(screen.getByTestId('remove-field-1'));
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('false');
    expect(screen.getByTestId('field-1-assignment')).toHaveTextContent('none');
    expect(screen.getByTestId('assignments-count')).toHaveTextContent('0');
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent('');
  });

  it('gets assigned fields for specific containers', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    fireEvent.click(screen.getByTestId('assign-field-1'));
    fireEvent.click(screen.getByTestId('assign-field-2'));

    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_NAME_FIELD_PATH
    );
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_2}-fields`)).toHaveTextContent(
      MOCK_USER_EMAIL_FIELD_PATH
    );
  });

  it('replaces existing field when assigning to same container (one field per container)', () => {
    render(
      <FieldAssignmentProvider>
        <TestComponent />
      </FieldAssignmentProvider>
    );

    // First assign field 1 to container 1
    fireEvent.click(screen.getByTestId('assign-field-1'));
    expect(screen.getByTestId('assignments-count')).toHaveTextContent('1');
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_NAME_FIELD_PATH
    );

    // Then assign field 2 to container 1 - should replace field 1
    fireEvent.click(screen.getByTestId('reassign-field-2'));
    expect(screen.getByTestId('assignments-count')).toHaveTextContent('1');
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).toHaveTextContent(
      MOCK_USER_EMAIL_FIELD_PATH
    );
    expect(screen.getByTestId(`${SAMPLE_CONTAINER_ID_1}-fields`)).not.toHaveTextContent(
      MOCK_USER_NAME_FIELD_PATH
    );

    // Field 1 should no longer be assigned
    expect(screen.getByTestId('field-1-assigned')).toHaveTextContent('false');
    expect(screen.getByTestId('field-2-assigned')).toHaveTextContent('true');
  });

  it('throws error when used outside provider', () => {
    // Mock console.error to avoid test output noise
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useFieldAssignment must be used within a FieldAssignmentProvider');

    consoleSpy.mockRestore();
  });
});
