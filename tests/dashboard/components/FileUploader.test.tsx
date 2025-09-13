/**
 * Tests for FileUploader component
 * Tests file upload functionality, drag and drop, and user interactions
 */

import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FileUploader } from '../../../app/dashboard/components/FileUploader';
import {
  ACCEPTED_FILE_TYPES,
  BUTTON_VARIANT_PRIMARY,
  FILE_INPUT_ARIA_LABEL,
  FILE_INPUT_FIELD_ARIA_LABEL,
  MAX_FILE_SIZE_BYTES,
  MAX_FILE_SIZE_MB,
  NO_FILE_SELECTED_MESSAGE,
  UPLOAD_BUTTON_TEXT_IDLE,
  UPLOAD_BUTTON_TEXT_LOADING,
  UPLOAD_PROMPT_MESSAGE,
  UPLOAD_SECTION_TITLE,
} from '../../../app/dashboard/constants/dashboard.constants';
import {
  ATTRIBUTE_ACCEPT,
  ATTRIBUTE_DATA_LOADING,
  ATTRIBUTE_DATA_VARIANT,
  ATTRIBUTE_TYPE,
  CSS_CLASS_CUSTOM_UPLOADER_CLASS,
  CSS_CLASS_FILE_UPLOAD_AREA_DROP_ZONE_LOADING,
  EMPTY_STRING,
  HTML_ELEMENT_SPAN,
  TEST_CONSTANTS,
  TEST_ID_CARD,
  TEST_ID_TEXT,
  TEST_ID_UPLOAD_BUTTON,
  VALUE_FALSE,
  VALUE_FILE,
  VALUE_TRUE,
} from '../constants/test.constants';
import { createTestFile } from '../utils/test.utils';

const MAX_FILE_SIZE = MAX_FILE_SIZE_BYTES;
const VALID_JSON_CONTENT = TEST_CONSTANTS.JSON_CONTENT.VALID;
const INVALID_JSON_CONTENT = TEST_CONSTANTS.JSON_CONTENT.INVALID;

// Mock the components from the common components library
vi.mock('../../components', () => ({
  Button: ({
    children,
    onClick,
    variant,
    loading,
  }: {
    children: React.ReactNode;
    onClick: () => void;
    variant: string;
    loading?: boolean;
  }) => (
    <button
      data-testid={TEST_ID_UPLOAD_BUTTON}
      onClick={onClick}
      data-variant={variant}
      data-loading={loading}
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
      <Tag data-testid={TEST_ID_TEXT} data-variant={variant} data-tone={tone} as={as}>
        {children}
      </Tag>
    );
  },
}));

// Mock the useDragAndDrop hook
vi.mock('../../../app/dashboard/hooks/useDragAndDrop', () => ({
  useDragAndDrop: (onDrop: (files: FileList) => void) => ({
    isDragOver: false,
    dragHandlers: {
      onDragEnter: vi.fn(),
      onDragLeave: vi.fn(),
      onDragOver: vi.fn(),
      onDrop: vi.fn(e => {
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          onDrop(files);
        }
      }),
    },
  }),
}));

const renderFileUploader = (props: Partial<React.ComponentProps<typeof FileUploader>> = {}) => {
  const defaultProps = {
    onFileUpload: vi.fn(),
    onError: vi.fn(),
  };
  return {
    ...render(<FileUploader {...defaultProps} {...props} />),
    mocks: { ...defaultProps, ...props },
  };
};

const getFileInput = () => screen.getByLabelText(FILE_INPUT_FIELD_ARIA_LABEL);
const getUploadButton = () => screen.getByTestId(TEST_ID_UPLOAD_BUTTON);
const getDropZone = () => screen.getByRole('region', { name: FILE_INPUT_ARIA_LABEL });

const uploadFile = async (file: File, fileInput?: HTMLElement) => {
  const input = fileInput || getFileInput();
  await userEvent.setup().upload(input, file);
};

describe('FileUploader', () => {
  describe('Sanity Tests', () => {
    it('should render with correct structure and default state', () => {
      const { mocks } = renderFileUploader();

      // All required elements present
      expect(screen.getByText(UPLOAD_SECTION_TITLE)).toBeInTheDocument();
      expect(screen.getByText(UPLOAD_PROMPT_MESSAGE)).toBeInTheDocument();
      expect(screen.getByText(`Maximum file size: ${MAX_FILE_SIZE_MB}MB`)).toBeInTheDocument();

      // File input with correct attributes
      const fileInput = getFileInput();
      expect(fileInput).toHaveAttribute(ATTRIBUTE_TYPE, VALUE_FILE);
      expect(fileInput).toHaveAttribute(ATTRIBUTE_ACCEPT, ACCEPTED_FILE_TYPES);

      // Button with correct default state
      const button = getUploadButton();
      expect(button).toHaveTextContent(UPLOAD_BUTTON_TEXT_IDLE);
      expect(button).toHaveAttribute(ATTRIBUTE_DATA_VARIANT, BUTTON_VARIANT_PRIMARY);
      expect(button).toHaveAttribute(ATTRIBUTE_DATA_LOADING, VALUE_FALSE);

      // Proper ARIA attributes
      expect(getDropZone()).toBeInTheDocument();
    });

    it('should show loading state correctly', () => {
      renderFileUploader({ isLoading: true });

      const button = getUploadButton();
      expect(button).toHaveTextContent(UPLOAD_BUTTON_TEXT_LOADING);
      expect(button).toHaveAttribute(ATTRIBUTE_DATA_LOADING, VALUE_TRUE);
      expect(getDropZone()).toHaveClass(CSS_CLASS_FILE_UPLOAD_AREA_DROP_ZONE_LOADING);
    });

    it('should apply custom className', () => {
      const customClass = CSS_CLASS_CUSTOM_UPLOADER_CLASS;
      renderFileUploader({ className: customClass });

      expect(getDropZone()).toHaveClass(customClass);
    });
  });

  describe('File Upload Functionality', () => {
    it('should process valid JSON file successfully', async () => {
      const { mocks } = renderFileUploader();
      const validFile = createTestFile(VALID_JSON_CONTENT, TEST_CONSTANTS.FILE_NAMES.TEST_JSON);

      await uploadFile(validFile);

      await waitFor(() => {
        expect(mocks.onFileUpload).toHaveBeenCalledTimes(1);
      });

      const fileList: FileList = (mocks.onFileUpload as any).mock.calls[0][0];
      expect(fileList[0].name).toBe(TEST_CONSTANTS.FILE_NAMES.TEST_JSON);
      expect(fileList[0].type).toBe(TEST_CONSTANTS.MIME_TYPES.JSON);
      expect(mocks.onError).not.toHaveBeenCalled();
    });

    it('should handle file selection and pass FileList to callback', async () => {
      const { mocks } = renderFileUploader();
      const testFile = createTestFile(VALID_JSON_CONTENT, TEST_CONSTANTS.FILE_NAMES.TEST_JSON);

      await uploadFile(testFile);

      await waitFor(() => {
        expect(mocks.onFileUpload).toHaveBeenCalledTimes(1);
      });

      const fileList: FileList = (mocks.onFileUpload as any).mock.calls[0][0];
      expect(fileList[0]).toBe(testFile);
      expect(mocks.onError).not.toHaveBeenCalled();
    });

    it('should trigger file input click when button is clicked', async () => {
      renderFileUploader();
      const fileInput = getFileInput();
      const clickSpy = vi.spyOn(fileInput, 'click');

      await userEvent.setup().click(getUploadButton());

      expect(clickSpy).toHaveBeenCalled();
    });

    it('should reset file input value after selection', async () => {
      renderFileUploader();
      const fileInput = getFileInput() as HTMLInputElement;
      const validFile = createTestFile(VALID_JSON_CONTENT, TEST_CONSTANTS.FILE_NAMES.TEST_JSON);

      await uploadFile(validFile, fileInput);

      await waitFor(() => {
        expect(fileInput.value).toBe(EMPTY_STRING);
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle no file selected', async () => {
      const { mocks } = renderFileUploader();
      const fileInput = getFileInput();

      // Create an empty FileList
      const emptyFileList = {
        length: 0,
        item: () => null,
        [Symbol.iterator]: function* () {},
      } as FileList;

      // Simulate selecting no file (empty FileList)
      Object.defineProperty(fileInput, 'files', { value: emptyFileList, writable: false });
      fireEvent.change(fileInput);

      await waitFor(() => {
        expect(mocks.onError).toHaveBeenCalledWith(NO_FILE_SELECTED_MESSAGE);
      });
    });

    it('should handle FileReader errors', async () => {
      const originalFileReader = global.FileReader;
      global.FileReader = class MockFileReader extends EventTarget {
        result: string | ArrayBuffer | null = null;
        error: DOMException | null = null;
        readyState: 0 | 1 | 2 = 2;
        onabort: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        onerror: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        onload: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        onloadend: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        onloadstart: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        onprogress: ((this: FileReader, ev: ProgressEvent<FileReader>) => any) | null = null;
        readonly EMPTY = 0;
        readonly LOADING = 1;
        readonly DONE = 2;
        abort(): void {}
        readAsArrayBuffer(): void {}
        readAsBinaryString(): void {}
        readAsDataURL(): void {}
        readAsText() {
          setTimeout(() => {
            if (this.onerror) {
              this.onerror.call(this, {} as ProgressEvent<FileReader>);
            }
          }, 0);
        }
        static readonly EMPTY = 0;
        static readonly LOADING = 1;
        static readonly DONE = 2;
      } as any;

      const { mocks } = renderFileUploader();
      const testFile = createTestFile(VALID_JSON_CONTENT, TEST_CONSTANTS.FILE_NAMES.TEST_JSON);

      await uploadFile(testFile);

      await waitFor(() => {
        expect(mocks.onFileUpload).toHaveBeenCalledTimes(1);
      });

      global.FileReader = originalFileReader;
    });
  });

  describe('Edge Cases', () => {
    it('should handle various file types and contents', async () => {
      const testCases = [
        {
          content: TEST_CONSTANTS.JSON_CONTENT.EMPTY_OBJECT,
          name: TEST_CONSTANTS.FILE_NAMES.EMPTY_JSON,
          expectSuccess: true,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.SPECIAL_CHARS,
          name: TEST_CONSTANTS.FILE_NAMES.SPECIAL_JSON,
          expectSuccess: true,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.NESTED,
          name: TEST_CONSTANTS.FILE_NAMES.NESTED_JSON,
          expectSuccess: true,
        },
      ];

      for (const { content, name, expectSuccess } of testCases) {
        const { mocks, unmount } = renderFileUploader();
        const file = createTestFile(content, name);

        await uploadFile(file);

        if (expectSuccess) {
          await waitFor(() => expect(mocks.onFileUpload).toHaveBeenCalled());
          const fileList: FileList = (mocks.onFileUpload as any).mock.calls[0][0];
          expect(fileList[0].name).toBe(name);
        }

        unmount();
      }
    });

    it('should handle multiple file selections and special filenames', async () => {
      const { mocks } = renderFileUploader();
      const file1 = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.TEST1_DATA,
        TEST_CONSTANTS.FILE_NAMES.TEST1_JSON
      );
      const file2 = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.TEST2_DATA,
        TEST_CONSTANTS.FILE_NAMES.SPECIAL_FILENAME
      );

      await userEvent.setup().upload(getFileInput(), [file1, file2]);

      await waitFor(() => {
        expect(mocks.onFileUpload).toHaveBeenCalledTimes(1);
      });

      const fileList: FileList = (mocks.onFileUpload as any).mock.calls[0][0];
      expect(fileList[0].name).toBe(TEST_CONSTANTS.FILE_NAMES.TEST1_JSON);
    });

    it('should maintain consistent CSS classes', () => {
      const customClass = TEST_CONSTANTS.CSS_CLASSES.CUSTOM_CLASS;
      renderFileUploader({ className: customClass, isLoading: true });

      const dropZone = getDropZone();
      expect(dropZone).toHaveClass(TEST_CONSTANTS.CSS_CLASSES.FILE_UPLOAD_AREA_DROP_ZONE);
      expect(dropZone).toHaveClass(TEST_CONSTANTS.CSS_CLASSES.FILE_UPLOAD_AREA_DROP_ZONE_LOADING);
      expect(dropZone).toHaveClass(customClass);
    });
  });
});
