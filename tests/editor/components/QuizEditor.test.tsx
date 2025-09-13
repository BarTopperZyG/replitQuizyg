/**
 * Tests for QuizEditor component
 * Tests the main editor container component
 */

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { QuizEditor } from '../../../app/editor-template/components/QuizEditor';

import { EDITOR_LAYOUT_MOCK_TEXT, EDITOR_LAYOUT_TEST_ID } from '../constants/test.constants';

// Mock the EditorLayout component
vi.mock('../../../app/editor-template/components/EditorLayout', () => ({
  EditorLayout: () => <div data-testid={EDITOR_LAYOUT_TEST_ID}>{EDITOR_LAYOUT_MOCK_TEXT}</div>,
}));

describe('QuizEditor', () => {
  it('renders without crashing', () => {
    render(<QuizEditor />);
    expect(screen.getByTestId(EDITOR_LAYOUT_TEST_ID)).toBeInTheDocument();
  });

  it('renders the editor layout component', () => {
    render(<QuizEditor />);
    expect(screen.getByText(EDITOR_LAYOUT_MOCK_TEXT)).toBeInTheDocument();
  });
});
