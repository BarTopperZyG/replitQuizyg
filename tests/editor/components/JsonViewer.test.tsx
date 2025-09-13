/**
 * Tests for JsonViewer component
 * Tests the JSON viewer component that displays localStorage data
 */

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { JsonViewer } from '../../../app/editor-template/components/JsonViewer';
import { UPLOADED_JSON_DATA_TITLE } from '../../../app/editor-template/constants/editor.constants';
import {
  MOCK_JSON_FILE_DATA,
  MOCK_TEMPLATE_DATA,
  TEST_EXPECTATIONS,
} from '../../constants/jsonViewer.constants';

// Mock the utility functions
vi.mock('../../../app/utils/localStorage.utils', () => ({
  getUploadedJsonFromStorage: vi.fn(() => ({
    name: MOCK_JSON_FILE_DATA.NAME,
    content: MOCK_JSON_FILE_DATA.CONTENT,
    size: MOCK_JSON_FILE_DATA.SIZE,
    type: MOCK_JSON_FILE_DATA.TYPE,
    lastModified: Date.now(),
  })),
}));

vi.mock('../../../app/utils/templateStorage.utils', () => ({
  getMostRecentContainerTemplate: vi.fn(() => ({
    id: MOCK_TEMPLATE_DATA.ID,
    name: MOCK_TEMPLATE_DATA.NAME,
    containers: MOCK_TEMPLATE_DATA.CONTAINERS,
    createdAt: Date.now(),
  })),
}));

// Mock the common components
vi.mock('../../../app/components', () => ({
  BlockStack: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Card: ({ children }: { children: React.ReactNode }) => <div data-testid='card'>{children}</div>,
  Text: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  JsonRenderer: ({
    title,
    onFieldRender,
  }: {
    title: string;
    onFieldRender?: (field: any) => React.ReactNode;
  }) => (
    <div data-testid='json-renderer'>
      <div data-testid='card'>
        <h4>{title}</h4>
        {onFieldRender && (
          <div data-testid='json-fields'>
            {onFieldRender({ path: 'test.field', value: 'test-value', displayName: 'Test Field' })}
          </div>
        )}
      </div>
    </div>
  ),
}));

// Mock the DraggableJsonField component
vi.mock('../../../app/editor-template/components/DraggableJsonField', () => ({
  DraggableJsonField: ({ field }: { field: { displayName: string } }) => (
    <div data-testid='draggable-field'>{field.displayName}</div>
  ),
}));

// Mock the FieldAssignmentContext
vi.mock('../../../app/editor-template/contexts/FieldAssignmentContext', () => ({
  useFieldAssignment: () => ({
    isFieldAssigned: () => false,
    getFieldAssignment: () => undefined,
  }),
}));

describe('JsonViewer', () => {
  it('renders without crashing', () => {
    render(<JsonViewer />);
    expect(screen.getAllByTestId('card')).toHaveLength(TEST_EXPECTATIONS.CARD_COUNT);
  });

  it('displays uploaded JSON data section', () => {
    render(<JsonViewer />);

    expect(screen.getByText(UPLOADED_JSON_DATA_TITLE)).toBeInTheDocument();
  });

  it('renders draggable fields for JSON data', () => {
    render(<JsonViewer />);

    // Should render draggable fields for the mocked JSON data
    const draggableFields = screen.getAllByTestId('draggable-field');
    expect(draggableFields.length).toBeGreaterThan(TEST_EXPECTATIONS.MIN_DRAGGABLE_FIELDS);
  });
});
