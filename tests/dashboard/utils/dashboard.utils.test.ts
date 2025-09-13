/**
 * Tests for dashboard utility functions
 * Follows BDD structure: Sanity Tests, Error Handling, Edge Cases
 */

import { describe, expect, it } from 'vitest';
import {
  FILE_TOO_LARGE_MESSAGE,
  INVALID_JSON_MESSAGE,
  MAX_FILE_SIZE_BYTES,
  NO_FILE_SELECTED_MESSAGE,
  UPLOAD_ERROR_MESSAGE,
} from '../../../app/dashboard/constants/dashboard.constants';
import { FileUploadError } from '../../../app/dashboard/types/dashboard.types';
import {
  combineClassNames,
  createUploadedFile,
  formatFileSize,
  getErrorMessage,
  parseJsonContent,
  processFile,
  readFileContent,
  validateJsonFile,
} from '../../../app/dashboard/utils/dashboard.utils';
import { TEST_CONSTANTS } from '../constants/test.constants';
import { createLargeFile, createTestFile } from './test.utils';

const MAX_FILE_SIZE = MAX_FILE_SIZE_BYTES;

describe('validateJsonFile', () => {
  describe('Sanity Tests', () => {
    it('should handle various file validation scenarios', () => {
      const validCases = [
        createTestFile(TEST_CONSTANTS.JSON_CONTENT.VALID, TEST_CONSTANTS.FILE_NAMES.TEST_JSON),
        createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.VALID,
          TEST_CONSTANTS.FILE_NAMES.TEST_JSON,
          TEST_CONSTANTS.MIME_TYPES.TEXT_PLAIN
        ),
        createTestFile(TEST_CONSTANTS.JSON_CONTENT.VALID, TEST_CONSTANTS.FILE_NAMES.MIXED_CASE),
        createTestFile('', TEST_CONSTANTS.FILE_NAMES.EMPTY_JSON),
        createTestFile(
          new Array(MAX_FILE_SIZE).fill(TEST_CONSTANTS.TEST_DATA_GENERATION.FILL_CHAR).join(''),
          TEST_CONSTANTS.FILE_NAMES.EXACT_JSON
        ),
      ];

      validCases.forEach(file => {
        const result = validateJsonFile(file);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });

      const invalidCases = [
        { file: createLargeFile(MAX_FILE_SIZE), expected: FileUploadError.FILE_TOO_LARGE },
        {
          file: createTestFile(
            TEST_CONSTANTS.TEXT_CONTENT.TEST_CONTENT,
            TEST_CONSTANTS.FILE_NAMES.TEXT_FILE,
            TEST_CONSTANTS.MIME_TYPES.TEXT_PLAIN
          ),
          expected: FileUploadError.INVALID_JSON,
        },
      ];

      invalidCases.forEach(({ file, expected }) => {
        const result = validateJsonFile(file);
        expect(result.isValid).toBe(false);
        expect(result.error).toBe(expected);
      });
    });
  });
});

describe('readFileContent', () => {
  describe('Sanity Tests', () => {
    it('should read various file contents successfully', async () => {
      const testCases = [
        { content: TEST_CONSTANTS.JSON_CONTENT.VALID, name: TEST_CONSTANTS.FILE_NAMES.TEST_JSON },
        {
          content: TEST_CONSTANTS.ADDITIONAL_STRINGS.EMPTY_STRING,
          name: TEST_CONSTANTS.FILE_NAMES.EMPTY_JSON,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.SPECIAL_CHARS,
          name: TEST_CONSTANTS.FILE_NAMES.SPECIAL_JSON,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.LARGE_DATA,
          name: TEST_CONSTANTS.FILE_NAMES.LARGE_JSON,
        },
      ];

      for (const { content, name } of testCases) {
        const file = createTestFile(content, name);
        const result = await readFileContent(file);
        expect(result).toBe(content);
      }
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

      const testFile = createTestFile(
        TEST_CONSTANTS.JSON_CONTENT.VALID,
        TEST_CONSTANTS.FILE_NAMES.TEST_JSON
      );
      await expect(readFileContent(testFile)).rejects.toThrow(
        TEST_CONSTANTS.TEXT_CONTENT.FAILED_TO_READ_FILE
      );
      global.FileReader = originalFileReader;
    });
  });
});

describe('Utility Functions', () => {
  describe('parseJsonContent', () => {
    it('should handle various JSON parsing scenarios', () => {
      const validCases = [
        { input: TEST_CONSTANTS.JSON_CONTENT.COMPLEX, expected: { name: 'test', value: 123 } },
        { input: TEST_CONSTANTS.JSON_CONTENT.ARRAY, expected: [1, 2, 3, 'test'] },
        { input: TEST_CONSTANTS.JSON_CONTENT.SIMPLE_STRING, expected: 'simple string' },
        {
          input: TEST_CONSTANTS.JSON_CONTENT.NESTED,
          expected: { user: { settings: { theme: 'dark' } } },
        },
        {
          input: TEST_CONSTANTS.JSON_CONTENT.SPECIAL_CHARS,
          expected: { emoji: '🎉', unicode: 'café' },
        },
        {
          input: TEST_CONSTANTS.JSON_CONTENT.WITH_NULLS,
          expected: { null: null, true: true, false: false },
        },
      ];

      validCases.forEach(({ input, expected }) => {
        const result = parseJsonContent(input);
        expect(result.isValid).toBe(true);
        expect(result.data).toEqual(expected);
        expect(result.error).toBeUndefined();
      });

      const invalidCases = [
        TEST_CONSTANTS.JSON_CONTENT.INVALID,
        TEST_CONSTANTS.ADDITIONAL_STRINGS.EMPTY_STRING,
        TEST_CONSTANTS.ADDITIONAL_STRINGS.INVALID_JSON_OBJECT,
      ];
      invalidCases.forEach(input => {
        const result = parseJsonContent(input);
        expect(result.isValid).toBe(false);
        expect(result.data).toBeUndefined();
        expect(result.error).toBeDefined();
      });
    });
  });

  describe('createUploadedFile', () => {
    it('should create UploadedFile objects with various properties', () => {
      const testCases = [
        { content: TEST_CONSTANTS.JSON_CONTENT.VALID, name: TEST_CONSTANTS.FILE_NAMES.TEST_JSON },
        {
          content: TEST_CONSTANTS.ADDITIONAL_STRINGS.EMPTY_STRING,
          name: TEST_CONSTANTS.FILE_NAMES.EMPTY_JSON,
        },
        {
          content: JSON.stringify({
            data: TEST_CONSTANTS.TEST_DATA_GENERATION.REPEAT_CHAR.repeat(
              TEST_CONSTANTS.TEST_DATA_GENERATION.REPEAT_COUNT_SMALL
            ),
          }),
          name: TEST_CONSTANTS.FILE_NAMES.LARGE_JSON,
        },
        {
          content: TEST_CONSTANTS.JSON_CONTENT.VALID,
          name: TEST_CONSTANTS.FILE_NAMES.SPECIAL_FILENAME,
        },
      ];

      testCases.forEach(({ content, name }) => {
        const file = createTestFile(content, name);
        const uploadedFile = createUploadedFile(file, content);

        expect(uploadedFile.name).toBe(name);
        expect(uploadedFile.content).toBe(content);
        expect(uploadedFile.type).toBe(TEST_CONSTANTS.MIME_TYPES.JSON);
        expect(uploadedFile.size).toBe(file.size);
        expect(uploadedFile.lastModified).toBe(file.lastModified);
      });
    });
  });

  describe('formatFileSize', () => {
    it('should format various file sizes correctly', () => {
      const testCases = [
        { size: 0, expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.ZERO_B },
        {
          size: TEST_CONSTANTS.FILE_SIZES.SMALL,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.SMALL_B,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZE_BYTES.BYTES_1023,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.MEDIUM_B,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZES.MEDIUM,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.ONE_KB,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZES.LARGE,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.MEDIUM_KB,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZE_BYTES.BYTES_1048576,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.ONE_MB,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZE_BYTES.BYTES_1572864,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.MEDIUM_MB,
        },
        {
          size: TEST_CONSTANTS.FILE_SIZE_BYTES.BYTES_1073741824,
          expected: TEST_CONSTANTS.FILE_SIZE_DISPLAY.LARGE_MB,
        },
      ];

      testCases.forEach(({ size, expected }) => {
        expect(formatFileSize(size)).toBe(expected);
      });
    });
  });

  describe('getErrorMessage', () => {
    it('should return correct messages for all error types', () => {
      const errorMappings: Record<FileUploadError, string> = {
        [FileUploadError.FILE_TOO_LARGE]: FILE_TOO_LARGE_MESSAGE,
        [FileUploadError.INVALID_JSON]: INVALID_JSON_MESSAGE,
        [FileUploadError.UPLOAD_FAILED]: UPLOAD_ERROR_MESSAGE,
        [FileUploadError.NO_FILE_SELECTED]: NO_FILE_SELECTED_MESSAGE,
      };

      Object.entries(errorMappings).forEach(([errorType, expectedMessage]) => {
        const message = getErrorMessage(errorType as FileUploadError);
        expect(message).toBe(expectedMessage);
        expect(typeof message).toBe(TEST_CONSTANTS.TEXT_CONTENT.STRING);
        expect(message.length).toBeGreaterThan(0);
      });
    });
  });

  describe('processFile', () => {
    describe('Sanity Tests', () => {
      it('should process valid JSON file successfully', async () => {
        const testFile = createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.VALID,
          TEST_CONSTANTS.FILE_NAMES.TEST_JSON
        );

        const result = await processFile(testFile);

        expect(result.success).toBe(true);
        expect(result.uploadedFile).toBeDefined();
        expect(result.uploadedFile?.name).toBe(TEST_CONSTANTS.FILE_NAMES.TEST_JSON);
        expect(result.uploadedFile?.content).toBe(TEST_CONSTANTS.JSON_CONTENT.VALID);
        expect(result.error).toBeUndefined();
      });
    });

    describe('Error Handling', () => {
      it('should handle invalid JSON files', async () => {
        const testFile = createTestFile(
          TEST_CONSTANTS.JSON_CONTENT.INVALID,
          TEST_CONSTANTS.FILE_NAMES.INVALID_JSON
        );

        const result = await processFile(testFile);

        expect(result.success).toBe(false);
        expect(result.uploadedFile).toBeUndefined();
        expect(result.error).toBeDefined();
      });

      it('should handle oversized files', async () => {
        const largeFile = createLargeFile(MAX_FILE_SIZE);

        const result = await processFile(largeFile);

        expect(result.success).toBe(false);
        expect(result.uploadedFile).toBeUndefined();
        expect(result.error).toBe(FILE_TOO_LARGE_MESSAGE);
      });
    });
  });

  describe('combineClassNames', () => {
    describe('Sanity Tests', () => {
      it('should combine valid class names', () => {
        const result = combineClassNames('class1', 'class2', 'class3');
        expect(result).toBe('class1 class2 class3');
      });

      it('should filter out falsy values', () => {
        const result = combineClassNames('class1', false, 'class2', null, undefined, '', 'class3');
        expect(result).toBe('class1 class2 class3');
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty input', () => {
        const result = combineClassNames();
        expect(result).toBe('');
      });

      it('should handle all falsy values', () => {
        const result = combineClassNames(false, null, undefined, '');
        expect(result).toBe('');
      });
    });
  });
});
