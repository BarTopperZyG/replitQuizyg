/**
 * Tests for localStorage utility functions
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  LOCAL_STORAGE_UPLOAD_HISTORY_KEY,
  LOCAL_STORAGE_UPLOADED_JSON_KEY,
} from '../../../app/dashboard/constants/dashboard.constants';
import type { UploadedFile } from '../../../app/dashboard/types/dashboard.types';
import {
  clearUploadedJsonFromStorage,
  clearUploadHistory,
  getUploadedJsonFromStorage,
  getUploadHistory,
  saveUploadedJsonToStorage,
} from '../../../app/utils/localStorage.utils';

// Mock the notification system
vi.mock('../../../app/utils/notification.utils', () => ({
  showStorageError: vi.fn(),
}));

import { showStorageError } from '../../../app/utils/notification.utils';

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
});

// Test data
const mockUploadedFile: UploadedFile = {
  name: 'test.json',
  size: 1024,
  type: 'application/json',
  content: '{"test": "data"}',
  lastModified: 1640995200000,
};

describe('localStorage.utils', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('saveUploadedJsonToStorage', () => {
    describe('Sanity Tests', () => {
      it('should save uploaded file to localStorage', () => {
        saveUploadedJsonToStorage(mockUploadedFile);

        const storedData = localStorage.getItem(LOCAL_STORAGE_UPLOADED_JSON_KEY);
        expect(storedData).not.toBeNull();
        expect(JSON.parse(storedData!)).toEqual(mockUploadedFile);
      });

      it('should save file to upload history with timestamp', () => {
        const beforeTime = Date.now();
        saveUploadedJsonToStorage(mockUploadedFile);
        const afterTime = Date.now();

        const history = getUploadHistory();
        expect(history).toHaveLength(1);
        expect(history[0]).toMatchObject(mockUploadedFile);
        expect(history[0].uploadedAt).toBeGreaterThanOrEqual(beforeTime);
        expect(history[0].uploadedAt).toBeLessThanOrEqual(afterTime);
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalSetItem = localStorage.setItem;
        localStorage.setItem = vi.fn(() => {
          throw new Error('localStorage error');
        });

        expect(() => saveUploadedJsonToStorage(mockUploadedFile)).not.toThrow();
        expect(showStorageError).toHaveBeenCalledWith(
          'save uploaded JSON to local storage',
          expect.any(Error)
        );

        localStorage.setItem = originalSetItem;
      });
    });

    describe('Edge Cases', () => {
      it('should maintain upload history limit', () => {
        for (let i = 0; i < 11; i++) {
          const file = { ...mockUploadedFile, name: `test${i}.json` };
          saveUploadedJsonToStorage(file);
        }

        const history = getUploadHistory();
        expect(history).toHaveLength(10);
        expect(history[0].name).toBe('test10.json');
        expect(history[9].name).toBe('test1.json');
      });
    });
  });

  describe('getUploadedJsonFromStorage', () => {
    describe('Sanity Tests', () => {
      it('should retrieve uploaded file from localStorage', () => {
        localStorage.setItem(LOCAL_STORAGE_UPLOADED_JSON_KEY, JSON.stringify(mockUploadedFile));

        const result = getUploadedJsonFromStorage();
        expect(result).toEqual(mockUploadedFile);
      });

      it('should return null when no file is stored', () => {
        const result = getUploadedJsonFromStorage();
        expect(result).toBeNull();
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalGetItem = localStorage.getItem;
        localStorage.getItem = vi.fn(() => {
          throw new Error('localStorage error');
        });

        const result = getUploadedJsonFromStorage();
        expect(result).toBeNull();
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve uploaded JSON from local storage',
          expect.any(Error)
        );

        localStorage.getItem = originalGetItem;
      });

      it('should handle invalid JSON gracefully', () => {
        localStorage.setItem(LOCAL_STORAGE_UPLOADED_JSON_KEY, 'invalid json');

        const result = getUploadedJsonFromStorage();
        expect(result).toBeNull();
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve uploaded JSON from local storage',
          expect.any(Error)
        );
      });
    });
  });

  describe('getUploadHistory', () => {
    describe('Sanity Tests', () => {
      it('should retrieve upload history from localStorage', () => {
        const history = [{ ...mockUploadedFile, uploadedAt: Date.now() }];
        localStorage.setItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY, JSON.stringify(history));

        const result = getUploadHistory();
        expect(result).toEqual(history);
      });

      it('should return empty array when no history is stored', () => {
        const result = getUploadHistory();
        expect(result).toEqual([]);
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalGetItem = localStorage.getItem;
        localStorage.getItem = vi.fn(() => {
          throw new Error('localStorage error');
        });

        const result = getUploadHistory();
        expect(result).toEqual([]);
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve upload history from local storage',
          expect.any(Error)
        );

        localStorage.getItem = originalGetItem;
      });
    });
  });

  describe('clearUploadedJsonFromStorage', () => {
    describe('Sanity Tests', () => {
      it('should clear uploaded file from localStorage', () => {
        localStorage.setItem(LOCAL_STORAGE_UPLOADED_JSON_KEY, JSON.stringify(mockUploadedFile));

        clearUploadedJsonFromStorage();

        const result = localStorage.getItem(LOCAL_STORAGE_UPLOADED_JSON_KEY);
        expect(result).toBeNull();
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalRemoveItem = localStorage.removeItem;
        localStorage.removeItem = vi.fn(() => {
          throw new Error('localStorage error');
        });

        expect(() => clearUploadedJsonFromStorage()).not.toThrow();
        expect(showStorageError).toHaveBeenCalledWith(
          'clear uploaded JSON from local storage',
          expect.any(Error)
        );

        localStorage.removeItem = originalRemoveItem;
      });
    });
  });

  describe('clearUploadHistory', () => {
    describe('Sanity Tests', () => {
      it('should clear upload history from localStorage', () => {
        const history = [{ ...mockUploadedFile, uploadedAt: Date.now() }];
        localStorage.setItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY, JSON.stringify(history));

        clearUploadHistory();

        const result = localStorage.getItem(LOCAL_STORAGE_UPLOAD_HISTORY_KEY);
        expect(result).toBeNull();
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalRemoveItem = localStorage.removeItem;
        localStorage.removeItem = vi.fn(() => {
          throw new Error('localStorage error');
        });

        expect(() => clearUploadHistory()).not.toThrow();
        expect(showStorageError).toHaveBeenCalledWith(
          'clear upload history from local storage',
          expect.any(Error)
        );

        localStorage.removeItem = originalRemoveItem;
      });
    });
  });
});
