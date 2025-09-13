/**
 * Tests for JsonPreview component
 * Tests rendering, formatting, and user interactions following BDD structure
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { JsonPreview } from '../../../app/dashboard/components/JsonPreview';
import {
  BUTTON_VARIANT_SECONDARY,
  CLEAR_BUTTON_ARIA_LABEL,
  CLEAR_BUTTON_TEXT,
  JSON_CONTENT_SECTION_TITLE,
  JSON_PREVIEW_ARIA_LABEL,
  JSON_PREVIEW_TITLE_PREFIX,
} from '../../../app/dashboard/constants/dashboard.constants';
import type { UploadedFile } from '../../../app/dashboard/types/dashboard.types';
import {
  ATTRIBUTE_ARIA_LABEL,
  ATTRIBUTE_DATA_VARIANT,
  CSS_CLASS_CUSTOM,
  CSS_CLASS_CUSTOM_CLASS,
  FILE_NAME_ARRAY_JSON,
  FILE_NAME_EMPTY_JSON,
  FILE_NAME_INVALID_JSON,
  FILE_NAME_SPECIAL_FILENAME,
  FILE_SIZE_DISPLAY_LARGE_KB,
  FILE_SIZE_DISPLAY_MEDIUM_KB,
  FILE_SIZE_DISPLAY_SMALL_B,
  HTML_ELEMENT_PRE,
  HTML_ELEMENT_SPAN,
  TEST_CONSTANTS,
  TEST_ID_BADGE,
  TEST_ID_BUTTON,
  TEST_ID_CARD,
  TEST_ID_JSON_PREVIEW_CONTAINER,
  TEST_ID_TEXT,
} from '../constants/test.constants';

const FIXED_TIMESTAMP = TEST_CONSTANTS.DATES.FIXED_TIMESTAMP;

// Mock the components from the common components library
vi.mock('../../components', () => ({
  Badge: ({ children, tone }: { children: React.ReactNode; tone: string }) => (
    <span data-testid={TEST_ID_BADGE} data-tone={tone}>
      {children}
    </span>
  ),
  Button: ({
    children,
    onClick,
    variant,
    'aria-label': ariaLabel,
  }: {
    children: React.ReactNode;
    onClick: () => void;
    variant: string;
    'aria-label'?: string;
  }) => (
    <button
      data-testid={TEST_ID_BUTTON}
      onClick={onClick}
      data-variant={variant}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  ),
  Card: ({ children }: { children: React.ReactNode }) => (
    <div data-testid={TEST_ID_CARD}>{children}</div>
  ),
  Text: ({
    children,
    variant,
    tone,
    as,
  }: {
    children: React.ReactNode;
    variant?: string;
    tone?: string;
    as?: string;
  }) => {
    const Tag = as || (HTML_ELEMENT_SPAN as unknown as React.ElementType);
    return (
      <Tag data-testid={TEST_ID_TEXT} data-variant={variant} data-tone={tone}>
        {children}
      </Tag>
    );
  },
}));

// Helper functions

const createUploadedFileWithTimestamp = (
  content: string,
  name: string,
  size = TEST_CONSTANTS.FILE_SIZES.MEDIUM
): UploadedFile => ({
  name,
  size,
  type: TEST_CONSTANTS.MIME_TYPES.JSON,
  content,
  lastModified: FIXED_TIMESTAMP,
});

const renderJsonPreview = (file: UploadedFile | null, onClear = vi.fn()) => {
  const result = render(<JsonPreview file={file} onClear={onClear} />);
  return { ...result, mockOnClear: onClear };
};

describe('JsonPreview', () => {
  describe('Sanity Tests', () => {
    it('should render complete file information and controls', () => {
      const validFile = createUploadedFileWithTimestamp(
        TEST_CONSTANTS.JSON_CONTENT.COMPLEX,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      const { mockOnClear } = renderJsonPreview(validFile);

      // File information
      expect(
        screen.getByText(`${JSON_PREVIEW_TITLE_PREFIX} ${TEST_CONSTANTS.FILE_NAMES.TEST_JSON}`)
      ).toBeInTheDocument();
      expect(screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.JSON)).toBeInTheDocument();
      expect(screen.getByText(TEST_CONSTANTS.FILE_SIZE_DISPLAYS.ONE_KB)).toBeInTheDocument();
      expect(
        screen.getByText(
          `${TEST_CONSTANTS.DATES.MODIFIED_PREFIX}${TEST_CONSTANTS.DATES.MODIFIED_DATE}`
        )
      ).toBeInTheDocument();

      // JSON content
      expect(screen.getByText(TEST_CONSTANTS.PATTERNS.NAME_TEST_REGEX)).toBeInTheDocument();
      expect(screen.getByRole('region', { name: JSON_PREVIEW_ARIA_LABEL })).toBeInTheDocument();

      // Clear button
      const clearButton = screen.getByTestId(TEST_ID_BUTTON);
      expect(clearButton).toHaveAttribute(ATTRIBUTE_DATA_VARIANT, BUTTON_VARIANT_SECONDARY);
      expect(clearButton).toHaveAttribute(ATTRIBUTE_ARIA_LABEL, CLEAR_BUTTON_ARIA_LABEL);
      expect(clearButton).toHaveTextContent(CLEAR_BUTTON_TEXT);

      // Button functionality
      fireEvent.click(clearButton);
      expect(mockOnClear).toHaveBeenCalledTimes(1);
    });

    it('should return null when no file is provided', () => {
      const { container } = renderJsonPreview(null);
      expect(container.firstChild).toBeNull();
    });
  });

  describe('Edge Cases', () => {
    it('should handle various JSON content types and invalid JSON', () => {
      const testCases = [
        {
          content: TEST_CONSTANTS.JSON_CONTENT.EMPTY_OBJECT,
          name: FILE_NAME_EMPTY_JSON,
          expectContent: TEST_CONSTANTS.JSON_CONTENT.EMPTY_OBJECT,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.ARRAY,
          name: FILE_NAME_ARRAY_JSON,
          expectContent: TEST_CONSTANTS.ADDITIONAL_STRINGS.QUOTED_TEST,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.SPECIAL_CHARS,
          name: FILE_NAME_SPECIAL_FILENAME,
          expectContent: TEST_CONSTANTS.PATTERNS.EMOJI_REGEX,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.INVALID,
          name: FILE_NAME_INVALID_JSON,
          expectContent: TEST_CONSTANTS.JSON_CONTENT.INVALID,
        },
      ];

      testCases.forEach(({ content, name, expectContent }) => {
        const file = createUploadedFileWithTimestamp(content, name);
        const { unmount } = renderJsonPreview(file);

        expect(screen.getByText(`${JSON_PREVIEW_TITLE_PREFIX} ${name}`)).toBeInTheDocument();

        // Look for content within the pre element
        const preElement = screen
          .getByRole('region', { name: JSON_PREVIEW_ARIA_LABEL })
          .querySelector('pre');
        if (expectContent instanceof RegExp) {
          expect(preElement?.textContent).toMatch(expectContent);
        } else {
          expect(preElement?.textContent).toContain(expectContent);
        }

        unmount();
      });
    });

    it('should handle different file sizes and custom styling', () => {
      const sizeCases = [
        {
          size: TEST_CONSTANTS.FILE_SIZES.SMALL,
          expected: FILE_SIZE_DISPLAY_SMALL_B,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZES.LARGE,
          expected: FILE_SIZE_DISPLAY_MEDIUM_KB,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZES.VERY_LARGE,
          expected: FILE_SIZE_DISPLAY_LARGE_KB,
        },
      ];

      sizeCases.forEach(({ size, expected }) => {
        const file = createUploadedFileWithTimestamp(
          TEST_CONSTANTS.JSON_CONTENT.VALID,
          TEST_CONSTANTS.FILE_NAMES.TEST_JSON,
          size as 1024
        );
        const { unmount } = render(
          <JsonPreview file={file} onClear={vi.fn()} className={CSS_CLASS_CUSTOM_CLASS} />
        );

        expect(screen.getByText(expected)).toBeInTheDocument();

        // Find the container with the custom class - it should be the div with class "json-preview"
        const container = screen.getByTestId(TEST_ID_JSON_PREVIEW_CONTAINER);
        expect(container).toHaveClass(CSS_CLASS_CUSTOM);

        unmount();
      });
    });

    it('should maintain proper accessibility and formatting', () => {
      const validFile = createUploadedFileWithTimestamp(
        TEST_CONSTANTS.JSON_CONTENT.COMPLEX,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      renderJsonPreview(validFile);

      // Accessibility
      expect(screen.getByRole('region', { name: JSON_PREVIEW_ARIA_LABEL })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: CLEAR_BUTTON_ARIA_LABEL })).toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent(
        `${JSON_PREVIEW_TITLE_PREFIX} ${TEST_CONSTANTS.FILE_NAMES.TEST_JSON}`
      );
      expect(screen.getByRole('heading', { level: 4 })).toHaveTextContent(
        JSON_CONTENT_SECTION_TITLE
      );

      // Formatting
      const preElement = screen
        .getByRole('region', { name: JSON_PREVIEW_ARIA_LABEL })
        .querySelector(HTML_ELEMENT_PRE);
      expect(preElement).toHaveClass(TEST_CONSTANTS.CSS_CLASSES.JSON_PREVIEW_CODE);
      expect(preElement?.textContent).toContain(TEST_CONSTANTS.PATTERNS.INDENTED_NAME);
    });
  });
});
