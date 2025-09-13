/**
 * Tests for Dashboard component
 * Tests the main dashboard orchestration, state management, and component integration
 */

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Dashboard } from '../../../app/dashboard/components/Dashboard';
import { UPLOAD_SUCCESS_MESSAGE } from '../../../app/dashboard/constants/dashboard.constants';
import type { UploadedFile } from '../../../app/dashboard/types/dashboard.types';
import {
  MOCK_CSS_CLASS_POLARIS_BANNER,
  MOCK_CSS_CLASS_POLARIS_LAYOUT,
  MOCK_CSS_CLASS_POLARIS_LAYOUT_SECTION,
  MOCK_CSS_CLASS_POLARIS_PAGE,
  MOCK_CSS_CLASS_POLARIS_PAGE_SUBTITLE,
  MOCK_CSS_CLASS_POLARIS_PAGE_TITLE,
  MOCK_TEXT_DISMISS,
  TEST_CONSTANTS,
  TEST_ID_BANNER,
  TEST_ID_BANNER_DISMISS,
  TEST_ID_FILE_UPLOADER,
  TEST_ID_JSON_PREVIEW,
  TEST_ID_LAYOUT,
  TEST_ID_LAYOUT_SECTION,
  TEST_ID_MOCK_CLEAR,
  TEST_ID_PAGE,
  TEST_ID_PREVIEW_FILENAME,
} from '../constants/test.constants';
import { createMockHookReturn } from '../utils/test.utils';

const MOCK_UPLOADED_FILE: UploadedFile = {
  name: TEST_CONSTANTS.FILE_NAMES.TEST_JSON,
  size: TEST_CONSTANTS.FILE_SIZES.MEDIUM,
  type: TEST_CONSTANTS.MIME_TYPES.JSON,
  content: TEST_CONSTANTS.JSON_CONTENT.VALID,
  lastModified: Date.now(),
};

// Mock states for different test scenarios - using utility function

// Mock the useFileUpload hook
const mockUseFileUpload = vi.fn();
vi.mock('../../../app/dashboard/hooks/useFileUpload', () => ({
  useFileUpload: () => mockUseFileUpload(),
}));

// Mock the common components library
vi.mock('../../components', () => ({
  Banner: ({
    children,
    tone,
    title,
    onDismiss,
  }: {
    children: React.ReactNode;
    tone: string;
    title: string;
    onDismiss?: () => void;
  }) => (
    <div data-testid={TEST_ID_BANNER} data-tone={tone} className={MOCK_CSS_CLASS_POLARIS_BANNER}>
      <h3>{title}</h3>
      {children}
      {onDismiss && (
        <button data-testid={TEST_ID_BANNER_DISMISS} onClick={onDismiss}>
          {MOCK_TEXT_DISMISS}
        </button>
      )}
    </div>
  ),
  Layout: Object.assign(
    ({ children }: { children: React.ReactNode }) => (
      <div data-testid={TEST_ID_LAYOUT} className={MOCK_CSS_CLASS_POLARIS_LAYOUT}>
        {children}
      </div>
    ),
    {
      Section: ({ children }: { children: React.ReactNode }) => (
        <div data-testid={TEST_ID_LAYOUT_SECTION} className={MOCK_CSS_CLASS_POLARIS_LAYOUT_SECTION}>
          {children}
        </div>
      ),
    }
  ),
  Page: ({
    children,
    title,
    subtitle,
  }: {
    children: React.ReactNode;
    title: string;
    subtitle: string;
  }) => (
    <div data-testid={TEST_ID_PAGE} className={MOCK_CSS_CLASS_POLARIS_PAGE}>
      <h1 className={MOCK_CSS_CLASS_POLARIS_PAGE_TITLE}>{title}</h1>
      <p className={MOCK_CSS_CLASS_POLARIS_PAGE_SUBTITLE}>{subtitle}</p>
      {children}
    </div>
  ),
}));

// Mock the dashboard child components
vi.mock('../../../app/dashboard/components/FileUploader', () => ({
  FileUploader: ({
    onFileUpload,
    onError,
    isLoading,
    className,
  }: {
    onFileUpload: (files: FileList) => void;
    onError: (error: string) => void;
    isLoading: boolean;
    className: string;
  }) => (
    <div data-testid={TEST_ID_FILE_UPLOADER} data-loading={isLoading} className={className}>
      <span>{TEST_CONSTANTS.TEXT_CONTENT.FILE_UPLOADER_COMPONENT}</span>
    </div>
  ),
}));

vi.mock('../../../app/dashboard/components/JsonPreview', () => ({
  JsonPreview: ({ file, onClear }: { file: UploadedFile | null; onClear: () => void }) => (
    <div data-testid={TEST_ID_JSON_PREVIEW}>
      {file && (
        <>
          <span data-testid={TEST_ID_PREVIEW_FILENAME}>{file.name}</span>
          <button data-testid={TEST_ID_MOCK_CLEAR} onClick={onClear}>
            {TEST_CONSTANTS.MOCK_CONSTANTS.TEXT.CLEAR_FILE}
          </button>
        </>
      )}
    </div>
  ),
}));

// Helper functions
const renderDashboard = (props: Partial<React.ComponentProps<typeof Dashboard>> = {}) => {
  return render(<Dashboard {...props} />);
};

const getBanner = () => screen.queryByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.BANNER);
const getFileUploader = () =>
  screen.queryByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.FILE_UPLOADER);
const getJsonPreview = () => screen.queryByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.JSON_PREVIEW);

describe('Dashboard', () => {
  describe('Sanity Tests', () => {
    it('should render with correct initial state and structure', () => {
      // Set up initial state (no file, no error, not uploading)
      mockUseFileUpload.mockReturnValue(createMockHookReturn());

      const customClass = TEST_CONSTANTS.CSS_CLASSES.CUSTOM_DASHBOARD_CLASS;
      renderDashboard({ className: customClass });

      // Page structure
      expect(screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.JSON_FILE_DASHBOARD)).toBeInTheDocument();
      expect(screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.UPLOAD_AND_PREVIEW)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.PAGE)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.LAYOUT)).toBeInTheDocument();
      expect(
        screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.LAYOUT_SECTION)
      ).toBeInTheDocument();

      // Initial state
      expect(getFileUploader()).toBeInTheDocument();
      expect(getJsonPreview()).not.toBeInTheDocument();
      expect(getBanner()).not.toBeInTheDocument();

      // Custom className applied
      expect(getFileUploader()).toHaveClass(customClass);
    });
  });

  describe('File Upload Success Flow', () => {
    it('should show success banner and preview when file is uploaded', () => {
      // Set up state with uploaded file
      mockUseFileUpload.mockReturnValue(
        createMockHookReturn({
          file: MOCK_UPLOADED_FILE,
        })
      );

      renderDashboard();

      const banner = getBanner()!;
      expect(banner).toBeInTheDocument();
      expect(banner).toHaveAttribute('data-tone', TEST_CONSTANTS.BANNER_TONES.SUCCESS);
      expect(
        screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.FILE_UPLOADED_SUCCESS)
      ).toBeInTheDocument();
      expect(screen.getByText(UPLOAD_SUCCESS_MESSAGE)).toBeInTheDocument();
      expect(getJsonPreview()).toBeInTheDocument();
      expect(
        screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.PREVIEW_FILENAME)
      ).toHaveTextContent(TEST_CONSTANTS.FILE_NAMES.TEST_JSON);
      expect(getFileUploader()).not.toBeInTheDocument();
    });

    it('should render clear button when file is uploaded', () => {
      // Set up state with uploaded file
      mockUseFileUpload.mockReturnValue(
        createMockHookReturn({
          file: MOCK_UPLOADED_FILE,
        })
      );

      renderDashboard();

      // Just verify the clear button is rendered and connected
      const clearButton = screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.MOCK_CLEAR);
      expect(clearButton).toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('should show error banner when there is an error', () => {
      // Set up state with error
      mockUseFileUpload.mockReturnValue(
        createMockHookReturn({
          error: TEST_CONSTANTS.TEXT_CONTENT.MOCK_UPLOAD_ERROR_MSG,
        })
      );

      renderDashboard();

      const banner = getBanner()!;
      expect(banner).toBeInTheDocument();
      expect(banner).toHaveAttribute('data-tone', TEST_CONSTANTS.BANNER_TONES.CRITICAL);
      expect(screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.UPLOAD_ERROR)).toBeInTheDocument();
      expect(
        screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.MOCK_UPLOAD_ERROR_MSG)
      ).toBeInTheDocument();
      expect(getFileUploader()).toBeInTheDocument();
      expect(getJsonPreview()).not.toBeInTheDocument();
    });

    it('should render dismiss button when there is an error', () => {
      // Set up state with error
      mockUseFileUpload.mockReturnValue(
        createMockHookReturn({
          error: TEST_CONSTANTS.TEXT_CONTENT.MOCK_UPLOAD_ERROR_MSG,
        })
      );

      renderDashboard();

      // Just verify the dismiss button is rendered
      const dismissButton = screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.BANNER_DISMISS);
      expect(dismissButton).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should show loading state correctly', () => {
      // Set up loading state
      mockUseFileUpload.mockReturnValue(
        createMockHookReturn({
          isUploading: true,
        })
      );

      renderDashboard();

      expect(getFileUploader()).toBeInTheDocument();
      expect(getFileUploader()).toHaveAttribute('data-loading', TEST_CONSTANTS.VALUES.TRUE);
      expect(getBanner()).not.toBeInTheDocument();
      expect(getJsonPreview()).not.toBeInTheDocument();
    });

    it('should maintain accessibility and layout structure', () => {
      // Set up initial state
      mockUseFileUpload.mockReturnValue(createMockHookReturn());

      renderDashboard();

      // Layout structure
      expect(screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.PAGE)).toBeInTheDocument();
      expect(screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.LAYOUT)).toBeInTheDocument();
      expect(
        screen.getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.LAYOUT_SECTION)
      ).toBeInTheDocument();
      const dashboardLayout = screen
        .getByTestId(TEST_CONSTANTS.UI_ELEMENTS.TEST_IDS.LAYOUT_SECTION)
        .querySelector(`.${TEST_CONSTANTS.CSS_CLASSES.DASHBOARD_LAYOUT}`);
      expect(dashboardLayout).toBeInTheDocument();

      // Heading hierarchy
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
        TEST_CONSTANTS.TEXT_CONTENT.JSON_FILE_DASHBOARD
      );
      // The subtitle is a paragraph, not a heading
      expect(screen.getByText(TEST_CONSTANTS.TEXT_CONTENT.UPLOAD_AND_PREVIEW)).toBeInTheDocument();
    });
  });
});
