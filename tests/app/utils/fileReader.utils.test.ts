/**
 * Tests for generic file reader utility
 * Tests the reusable file reading functionality
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  readFileAsArrayBuffer,
  readFileAsDataURL,
  readFileAsText,
} from '../../../app/utils/fileReader.utils';

// Test constants
const TEST_FILE_CONTENT = 'test file content';
const TEST_FILE_NAME = 'test.txt';
const TEST_MIME_TYPE = 'text/plain';
const TEST_TIMEOUT_MS = 1000;
const TIMEOUT_ERROR_MESSAGE = `File reading timed out after ${TEST_TIMEOUT_MS}ms`;
const FAILED_TO_READ_ERROR = 'Failed to read file';
const ABORT_ERROR_MESSAGE = 'File reading was aborted';

// Mock FileReader
const mockFileReader = {
  readAsText: vi.fn(),
  readAsDataURL: vi.fn(),
  readAsArrayBuffer: vi.fn(),
  abort: vi.fn(),
  onload: null as any,
  onerror: null as any,
  onabort: null as any,
  result: null as any,
};

// Helper function to create test files
const createTestFile = (
  content: string,
  name: string = TEST_FILE_NAME,
  type: string = TEST_MIME_TYPE
): File => {
  return new File([content], name, { type });
};

describe('File Reader Utils', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock the global FileReader constructor
    global.FileReader = vi.fn(() => mockFileReader) as any;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('readFileAsText', () => {
    describe('Sanity Tests', () => {
      it('should successfully read file content as text', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        // Setup mock to simulate successful reading
        mockFileReader.readAsText.mockImplementation(() => {
          mockFileReader.result = TEST_FILE_CONTENT;
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: TEST_FILE_CONTENT } });
          }
        });

        const result = await readFileAsText(testFile);

        expect(result.success).toBe(true);
        expect(result.content).toBe(TEST_FILE_CONTENT);
        expect(result.error).toBeUndefined();
        expect(mockFileReader.readAsText).toHaveBeenCalledWith(testFile);
      });

      it('should handle different file types', async () => {
        const jsonContent = '{"test": "data"}';
        const jsonFile = createTestFile(jsonContent, 'test.json', 'application/json');

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: jsonContent } });
          }
        });

        const result = await readFileAsText(jsonFile);

        expect(result.success).toBe(true);
        expect(result.content).toBe(jsonContent);
      });
    });

    describe('Error Handling', () => {
      it('should handle FileReader errors', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onerror) {
            mockFileReader.onerror();
          }
        });

        const result = await readFileAsText(testFile);

        expect(result.success).toBe(false);
        expect(result.content).toBeUndefined();
        expect(result.error).toBe(FAILED_TO_READ_ERROR);
      });

      it('should handle file reading timeout', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        // Mock readAsText to do nothing (simulate hanging)
        mockFileReader.readAsText.mockImplementation(() => {
          // Do nothing - this simulates a hanging file reader
        });

        // Use a very short timeout for testing
        const shortTimeout = 10;
        const result = await readFileAsText(testFile, { timeout: shortTimeout });

        expect(result.success).toBe(false);
        expect(result.error).toBe(`File reading timed out after ${shortTimeout}ms`);
      });

      it('should handle file reading abort', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onabort) {
            mockFileReader.onabort();
          }
        });

        const result = await readFileAsText(testFile);

        expect(result.success).toBe(false);
        expect(result.error).toBe(ABORT_ERROR_MESSAGE);
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty file content', async () => {
        const emptyFile = createTestFile('');

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: '' } });
          }
        });

        const result = await readFileAsText(emptyFile);

        expect(result.success).toBe(true);
        expect(result.content).toBe('');
      });

      it('should handle custom timeout options', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);
        const customTimeout = 5000;

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: TEST_FILE_CONTENT } });
          }
        });

        const result = await readFileAsText(testFile, { timeout: customTimeout });

        expect(result.success).toBe(true);
        expect(result.content).toBe(TEST_FILE_CONTENT);
      });

      it('should handle zero timeout (no timeout)', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        mockFileReader.readAsText.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: TEST_FILE_CONTENT } });
          }
        });

        const result = await readFileAsText(testFile, { timeout: 0 });

        expect(result.success).toBe(true);
        expect(result.content).toBe(TEST_FILE_CONTENT);
      });
    });
  });

  describe('readFileAsDataURL', () => {
    describe('Sanity Tests', () => {
      it('should successfully read file as data URL', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);
        const dataURL = 'data:text/plain;base64,dGVzdCBmaWxlIGNvbnRlbnQ=';

        mockFileReader.readAsDataURL.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: dataURL } });
          }
        });

        const result = await readFileAsDataURL(testFile);

        expect(result.success).toBe(true);
        expect(result.content).toBe(dataURL);
        expect(mockFileReader.readAsDataURL).toHaveBeenCalledWith(testFile);
      });
    });

    describe('Error Handling', () => {
      it('should handle data URL reading errors', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        mockFileReader.readAsDataURL.mockImplementation(() => {
          if (mockFileReader.onerror) {
            mockFileReader.onerror();
          }
        });

        const result = await readFileAsDataURL(testFile);

        expect(result.success).toBe(false);
        expect(result.error).toBe(FAILED_TO_READ_ERROR);
      });
    });
  });

  describe('readFileAsArrayBuffer', () => {
    describe('Sanity Tests', () => {
      it('should successfully read file as array buffer', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);
        const arrayBuffer = new ArrayBuffer(8);

        mockFileReader.readAsArrayBuffer.mockImplementation(() => {
          if (mockFileReader.onload) {
            mockFileReader.onload({ target: { result: arrayBuffer } });
          }
        });

        const result = await readFileAsArrayBuffer(testFile);

        expect(result.success).toBe(true);
        expect(result.content).toBe(arrayBuffer);
        expect(mockFileReader.readAsArrayBuffer).toHaveBeenCalledWith(testFile);
      });
    });

    describe('Error Handling', () => {
      it('should handle array buffer reading errors', async () => {
        const testFile = createTestFile(TEST_FILE_CONTENT);

        mockFileReader.readAsArrayBuffer.mockImplementation(() => {
          if (mockFileReader.onerror) {
            mockFileReader.onerror();
          }
        });

        const result = await readFileAsArrayBuffer(testFile);

        expect(result.success).toBe(false);
        expect(result.error).toBe(FAILED_TO_READ_ERROR);
      });
    });
  });
});
