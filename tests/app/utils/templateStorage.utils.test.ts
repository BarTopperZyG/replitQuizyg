/**
 * Tests for templateStorage utility functions
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { QuizContainer } from '../../../app/editor-template/types/editor.types';
import { QuizContainerType } from '../../../app/editor-template/types/editor.types';
import type { ContainerTemplate } from '../../../app/utils/templateStorage.utils';
import {
  batchSaveTemplates,
  clearAllContainerTemplates,
  createTemplateFromContainers,
  deleteContainerTemplate,
  exportTemplatesAsJson,
  getContainerTemplateById,
  getContainerTemplates,
  getMostRecentContainerTemplate,
  importTemplatesFromJson,
  isValidContainerTemplate,
  saveContainerTemplate,
} from '../../../app/utils/templateStorage.utils';
import {
  TEST_TEMPLATE_ID_1,
  TEST_TEMPLATE_ID_2,
  TEST_TEMPLATE_ID_FUTURE,
  TEST_TEMPLATE_ID_MIDDLE,
  TEST_TEMPLATE_ID_OLD,
  TEST_TEMPLATE_ID_PAST,
  TEST_TEMPLATE_ID_RECENT,
  TEST_TEMPLATE_ID_SINGLE,
  TEST_TEMPLATE_NAME_1,
  TEST_TEMPLATE_NAME_2,
  TEST_TEMPLATE_NAME_FUTURE,
  TEST_TEMPLATE_NAME_MIDDLE,
  TEST_TEMPLATE_NAME_OLD,
  TEST_TEMPLATE_NAME_PAST,
  TEST_TEMPLATE_NAME_RECENT,
  TEST_TEMPLATE_NAME_SINGLE,
  TEST_TIME_OFFSET_10_SECONDS,
  TEST_TIME_OFFSET_5_SECONDS,
} from '../../editor/constants/test.constants';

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

// Set up localStorage mock for both window and global contexts
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
    writable: true,
  });
}

// Also set it globally for Node.js environment
Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

// Test data
const mockContainer: QuizContainer = {
  id: 'container-1',
  type: QuizContainerType.QUESTION,
  position: { x: 100, y: 200, zIndex: 1 },
  size: { width: 300, height: 150, widthUnit: 'px', heightUnit: 'px' },
  properties: {},
};

const mockTemplate: ContainerTemplate = {
  id: 'template-1',
  name: 'Test Template',
  containers: [mockContainer],
  createdAt: Date.now(),
  description: 'A test template',
};

describe('templateStorage.utils', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('createTemplateFromContainers', () => {
    describe('Sanity Tests', () => {
      it('should create a template from containers with required fields', () => {
        const containers = [mockContainer];
        const template = createTemplateFromContainers(
          containers,
          'My Template',
          'A test description'
        );

        expect(template.id).toBeDefined();
        expect(template.name).toBe('My Template');
        expect(template.description).toBe('A test description');
        expect(template.containers).toEqual(containers);
        expect(template.createdAt).toBeDefined();
        expect(typeof template.createdAt).toBe('number');
      });

      it('should create a template without description', () => {
        const containers = [mockContainer];
        const template = createTemplateFromContainers(containers, 'My Template');

        expect(template.name).toBe('My Template');
        expect(template.description).toBeUndefined();
        expect(template.containers).toEqual(containers);
      });
    });

    describe('Edge Cases', () => {
      it('should handle empty containers array', () => {
        const template = createTemplateFromContainers([], 'Empty Template');

        expect(template.containers).toEqual([]);
        expect(template.name).toBe('Empty Template');
      });

      it('should deep copy containers to prevent mutation', () => {
        const containers = [mockContainer];
        const template = createTemplateFromContainers(containers, 'Test');

        // Modify original container
        containers[0].position.x = 999;

        // Template should not be affected
        expect(template.containers[0].position.x).toBe(100);
      });
    });
  });

  describe('saveContainerTemplate', () => {
    describe('Sanity Tests', () => {
      it('should save template to localStorage', () => {
        saveContainerTemplate(mockTemplate);

        const stored = localStorage.getItem('quizyg_container_templates');
        expect(stored).not.toBeNull();

        const parsed = JSON.parse(stored!);
        expect(parsed).toHaveLength(1);
        expect(parsed[0].id).toBe(mockTemplate.id);
      });

      it('should update existing template with same ID', () => {
        // Save initial template
        saveContainerTemplate(mockTemplate);

        // Update template
        const updatedTemplate = { ...mockTemplate, name: 'Updated Name' };
        saveContainerTemplate(updatedTemplate);

        const templates = getContainerTemplates();
        expect(templates).toHaveLength(1);
        expect(templates[0].name).toBe('Updated Name');
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalSetItem = localStorage.setItem;

        localStorage.setItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        expect(() => saveContainerTemplate(mockTemplate)).not.toThrow();
        expect(showStorageError).toHaveBeenCalledWith('save container template', expect.any(Error));

        localStorage.setItem = originalSetItem;
      });
    });

    describe('Edge Cases', () => {
      it('should maintain template history limit', () => {
        // Save 21 templates (exceeding limit of 20)
        for (let i = 0; i < 21; i++) {
          const template = { ...mockTemplate, id: `template-${i}` };
          saveContainerTemplate(template);
        }

        const templates = getContainerTemplates();
        expect(templates).toHaveLength(20); // Should be limited to 20
      });
    });
  });

  describe('getContainerTemplates', () => {
    describe('Sanity Tests', () => {
      it('should retrieve all templates from localStorage', () => {
        const templates = [mockTemplate];
        localStorage.setItem('quizyg_container_templates', JSON.stringify(templates));

        const result = getContainerTemplates();
        expect(result).toEqual(templates);
      });

      it('should return empty array when no templates exist', () => {
        const result = getContainerTemplates();
        expect(result).toEqual([]);
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalGetItem = localStorage.getItem;

        localStorage.getItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        const result = getContainerTemplates();
        expect(result).toEqual([]);
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve container templates',
          expect.any(Error)
        );

        localStorage.getItem = originalGetItem;
      });

      it('should handle invalid JSON gracefully', () => {
        localStorage.setItem('quizyg_container_templates', 'invalid json');

        const result = getContainerTemplates();
        expect(result).toEqual([]);
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve container templates',
          expect.any(Error)
        );
      });
    });
  });

  describe('getContainerTemplateById', () => {
    describe('Sanity Tests', () => {
      it('should retrieve template by ID', () => {
        saveContainerTemplate(mockTemplate);

        const result = getContainerTemplateById(mockTemplate.id);
        expect(result).toEqual(mockTemplate);
      });

      it('should return null for non-existent template', () => {
        const result = getContainerTemplateById('non-existent');
        expect(result).toBeNull();
      });
    });

    describe('Error Handling', () => {
      it('should handle errors gracefully', () => {
        const originalGetItem = localStorage.getItem;

        localStorage.getItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        const result = getContainerTemplateById('test-id');
        expect(result).toBeNull();
        expect(showStorageError).toHaveBeenCalledWith(
          'retrieve container template by ID',
          expect.any(Error)
        );

        localStorage.getItem = originalGetItem;
      });
    });
  });

  describe('deleteContainerTemplate', () => {
    describe('Sanity Tests', () => {
      it('should delete template by ID', () => {
        saveContainerTemplate(mockTemplate);
        expect(getContainerTemplates()).toHaveLength(1);

        const result = deleteContainerTemplate(mockTemplate.id);
        expect(result).toBe(true);
        expect(getContainerTemplates()).toHaveLength(0);
      });

      it('should return false for non-existent template', () => {
        const result = deleteContainerTemplate('non-existent');
        expect(result).toBe(false);
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalGetItem = localStorage.getItem;

        localStorage.getItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        const result = deleteContainerTemplate('test-id');
        expect(result).toBe(false);
        expect(showStorageError).toHaveBeenCalledWith(
          'delete container template',
          expect.any(Error)
        );

        localStorage.getItem = originalGetItem;
      });
    });
  });

  describe('clearAllContainerTemplates', () => {
    describe('Sanity Tests', () => {
      it('should clear all templates', () => {
        // Manually add template to localStorage to ensure it exists
        const templates = [mockTemplate];
        localStorage.setItem('quizyg_container_templates', JSON.stringify(templates));

        clearAllContainerTemplates();

        const result = getContainerTemplates();
        expect(result).toEqual([]);
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalRemoveItem = localStorage.removeItem;

        localStorage.removeItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        expect(() => clearAllContainerTemplates()).not.toThrow();
        expect(showStorageError).toHaveBeenCalledWith(
          'clear all container templates',
          expect.any(Error)
        );

        localStorage.removeItem = originalRemoveItem;
      });
    });
  });

  describe('isValidContainerTemplate', () => {
    describe('Sanity Tests', () => {
      it('should validate correct template structure', () => {
        expect(isValidContainerTemplate(mockTemplate)).toBe(true);
      });

      it('should reject invalid template structures', () => {
        const invalidCases = [
          null,
          undefined,
          {},
          { id: 'test' }, // missing required fields
          { id: 'test', name: 'test' }, // missing containers
          { id: 'test', name: 'test', containers: [] }, // missing createdAt
          { id: 123, name: 'test', containers: [], createdAt: Date.now() }, // wrong types
          { id: 'test', name: 123, containers: [], createdAt: Date.now() }, // wrong types
          { id: 'test', name: 'test', containers: 'not-array', createdAt: Date.now() }, // wrong type
          { id: 'test', name: 'test', containers: [], createdAt: 'not-number' }, // wrong type
        ];

        invalidCases.forEach(testCase => {
          expect(isValidContainerTemplate(testCase)).toBe(false);
        });
      });
    });
  });

  describe('exportTemplatesAsJson', () => {
    describe('Sanity Tests', () => {
      it('should export templates as JSON string', () => {
        // Manually add template to localStorage to ensure it exists
        const templates = [mockTemplate];
        localStorage.setItem('quizyg_container_templates', JSON.stringify(templates));

        const jsonString = exportTemplatesAsJson();
        const parsed = JSON.parse(jsonString);

        expect(Array.isArray(parsed)).toBe(true);
        expect(parsed).toHaveLength(1);
        expect(parsed[0]).toEqual(mockTemplate);
      });

      it('should export empty array when no templates exist', () => {
        const jsonString = exportTemplatesAsJson();
        const parsed = JSON.parse(jsonString);

        expect(parsed).toEqual([]);
      });
    });
  });

  describe('importTemplatesFromJson', () => {
    describe('Sanity Tests', () => {
      it('should import templates from JSON string', () => {
        const templates = [mockTemplate];
        const jsonString = JSON.stringify(templates);

        const count = importTemplatesFromJson(jsonString);

        expect(count).toBe(1);
        expect(getContainerTemplates()).toEqual(templates);
      });

      it('should merge with existing templates by default', () => {
        // Manually set existing template in localStorage
        const existingTemplate = { ...mockTemplate, id: 'existing-1' };
        localStorage.setItem('quizyg_container_templates', JSON.stringify([existingTemplate]));

        const newTemplate = { ...mockTemplate, id: 'new-1' };
        const jsonString = JSON.stringify([newTemplate]);

        const count = importTemplatesFromJson(jsonString);

        expect(count).toBe(1);
        const allTemplates = getContainerTemplates();
        expect(allTemplates).toHaveLength(2);
        expect(allTemplates.find((t: ContainerTemplate) => t.id === 'new-1')).toBeDefined();
        expect(allTemplates.find((t: ContainerTemplate) => t.id === 'existing-1')).toBeDefined();
      });

      it('should replace existing templates when specified', () => {
        // Manually set existing template in localStorage
        const existingTemplate = { ...mockTemplate, id: 'existing-1' };
        localStorage.setItem('quizyg_container_templates', JSON.stringify([existingTemplate]));

        const newTemplate = { ...mockTemplate, id: 'new-1' };
        const jsonString = JSON.stringify([newTemplate]);

        const count = importTemplatesFromJson(jsonString, true);

        expect(count).toBe(1);
        const allTemplates = getContainerTemplates();
        expect(allTemplates).toHaveLength(1);
        expect(allTemplates[0].id).toBe('new-1');
      });
    });

    describe('Error Handling', () => {
      it('should handle invalid JSON gracefully', () => {
        const count = importTemplatesFromJson('invalid json');

        expect(count).toBe(0);
        expect(showStorageError).toHaveBeenCalledWith(
          'import templates from JSON',
          expect.any(Error)
        );
      });

      it('should handle non-array JSON', () => {
        const count = importTemplatesFromJson('{"not": "array"}');

        expect(count).toBe(0);
        expect(showStorageError).toHaveBeenCalledWith(
          'import templates from JSON',
          expect.any(Error)
        );
      });

      it('should filter out invalid templates', () => {
        const validTemplate = mockTemplate;
        const invalidTemplate = { id: 'invalid' }; // missing required fields

        const templates = [validTemplate, invalidTemplate];
        const jsonString = JSON.stringify(templates);

        const count = importTemplatesFromJson(jsonString);

        expect(count).toBe(1); // Only valid template imported
        expect(getContainerTemplates()).toHaveLength(1);
        expect(getContainerTemplates()[0]).toEqual(validTemplate);
      });
    });

    describe('Edge Cases', () => {
      it('should return 0 for empty array', () => {
        const count = importTemplatesFromJson('[]');
        expect(count).toBe(0);
      });

      it('should handle duplicate IDs correctly', () => {
        const template1 = { ...mockTemplate, name: 'First' };
        const template2 = { ...mockTemplate, name: 'Second' }; // Same ID

        const templates = [template1, template2];
        const jsonString = JSON.stringify(templates);

        const count = importTemplatesFromJson(jsonString);

        expect(count).toBe(2);

        const storedTemplates = getContainerTemplates();
        expect(storedTemplates).toHaveLength(1); // Duplicates removed
        expect(storedTemplates[0].name).toBe('First'); // First occurrence kept
      });
    });
  });

  describe('batchSaveTemplates', () => {
    describe('Sanity Tests', () => {
      it('should save multiple templates efficiently', () => {
        const template1 = { ...mockTemplate, id: 'template-1', name: 'Template 1' };
        const template2 = { ...mockTemplate, id: 'template-2', name: 'Template 2' };
        const templates = [template1, template2];

        const count = batchSaveTemplates(templates);

        expect(count).toBe(2);
        const storedTemplates = getContainerTemplates();
        expect(storedTemplates).toHaveLength(2);
        expect(storedTemplates.find((t: ContainerTemplate) => t.id === 'template-1')).toBeDefined();
        expect(storedTemplates.find((t: ContainerTemplate) => t.id === 'template-2')).toBeDefined();
      });

      it('should replace existing templates when specified', () => {
        // Save initial template
        saveContainerTemplate(mockTemplate);
        expect(getContainerTemplates()).toHaveLength(1);

        const newTemplates = [
          { ...mockTemplate, id: 'new-1', name: 'New Template 1' },
          { ...mockTemplate, id: 'new-2', name: 'New Template 2' },
        ];

        const count = batchSaveTemplates(newTemplates, true);

        expect(count).toBe(2);
        const storedTemplates = getContainerTemplates();
        expect(storedTemplates).toHaveLength(2);
        expect(
          storedTemplates.find((t: ContainerTemplate) => t.id === mockTemplate.id)
        ).toBeUndefined();
      });

      it('should merge with existing templates by default', () => {
        // Save initial template
        saveContainerTemplate(mockTemplate);

        const newTemplates = [{ ...mockTemplate, id: 'new-1', name: 'New Template' }];

        const count = batchSaveTemplates(newTemplates);

        expect(count).toBe(1);
        const storedTemplates = getContainerTemplates();
        expect(storedTemplates).toHaveLength(2);
        expect(
          storedTemplates.find((t: ContainerTemplate) => t.id === mockTemplate.id)
        ).toBeDefined();
        expect(storedTemplates.find((t: ContainerTemplate) => t.id === 'new-1')).toBeDefined();
      });
    });

    describe('Error Handling', () => {
      it('should handle localStorage errors gracefully', () => {
        const originalSetItem = localStorage.setItem;

        localStorage.setItem = vi.fn(() => {
          throw new Error('Storage error');
        });

        const templates = [mockTemplate];
        const count = batchSaveTemplates(templates);

        expect(count).toBe(0);
        expect(showStorageError).toHaveBeenCalledWith('batch save templates', expect.any(Error));

        localStorage.setItem = originalSetItem;
      });
    });

    describe('Edge Cases', () => {
      it('should return 0 for empty array', () => {
        const count = batchSaveTemplates([]);
        expect(count).toBe(0);
      });

      it('should handle duplicate IDs correctly', () => {
        const template1 = { ...mockTemplate, name: 'First' };
        const template2 = { ...mockTemplate, name: 'Second' }; // Same ID

        const count = batchSaveTemplates([template1, template2]);

        expect(count).toBe(2);
        const storedTemplates = getContainerTemplates();
        expect(storedTemplates).toHaveLength(1); // Duplicates removed
        expect(storedTemplates[0].name).toBe('First'); // First occurrence kept
      });
    });
  });

  describe('getContainerTemplates with skipValidation', () => {
    describe('Sanity Tests', () => {
      it('should skip validation when skipValidation is true', () => {
        const templates = [mockTemplate];
        localStorage.setItem('quizyg_container_templates', JSON.stringify(templates));

        const result = getContainerTemplates(true);
        expect(result).toEqual(templates);
      });

      it('should apply validation by default', () => {
        const templates = [mockTemplate];
        localStorage.setItem('quizyg_container_templates', JSON.stringify(templates));

        const result = getContainerTemplates();
        expect(result).toEqual(templates);
      });

      it('should handle non-array data when skipValidation is true', () => {
        localStorage.setItem('quizyg_container_templates', '{"not": "array"}');

        const result = getContainerTemplates(true);
        expect(result).toEqual([]);
      });
    });
  });

  describe('getMostRecentContainerTemplate', () => {
    describe('Sanity Tests', () => {
      it('should return the most recent template when templates exist', () => {
        const oldTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_OLD,
          name: TEST_TEMPLATE_NAME_OLD,
          containers: [mockContainer],
          createdAt: Date.now() - TEST_TIME_OFFSET_10_SECONDS,
        };

        const recentTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_RECENT,
          name: TEST_TEMPLATE_NAME_RECENT,
          containers: [mockContainer],
          createdAt: Date.now(),
        };

        const middleTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_MIDDLE,
          name: TEST_TEMPLATE_NAME_MIDDLE,
          containers: [mockContainer],
          createdAt: Date.now() - TEST_TIME_OFFSET_5_SECONDS,
        };

        // Save templates in non-chronological order
        saveContainerTemplate(oldTemplate);
        saveContainerTemplate(recentTemplate);
        saveContainerTemplate(middleTemplate);

        const result = getMostRecentContainerTemplate();

        expect(result).toEqual(recentTemplate);
        expect(result?.name).toBe(TEST_TEMPLATE_NAME_RECENT);
      });

      it('should return null when no templates exist', () => {
        const result = getMostRecentContainerTemplate();

        expect(result).toBeNull();
      });

      it('should return the only template when only one exists', () => {
        const singleTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_SINGLE,
          name: TEST_TEMPLATE_NAME_SINGLE,
          containers: [mockContainer],
          createdAt: Date.now(),
        };

        saveContainerTemplate(singleTemplate);

        const result = getMostRecentContainerTemplate();

        expect(result).toEqual(singleTemplate);
      });
    });

    describe('Error Handling', () => {
      it('should handle invalid JSON data', () => {
        localStorage.setItem('quizyg_container_templates', 'invalid json');

        const result = getMostRecentContainerTemplate();

        expect(result).toBeNull();
        expect(showStorageError).toHaveBeenCalled();
      });
    });

    describe('Edge Cases', () => {
      it('should handle templates with the same createdAt timestamp', () => {
        const timestamp = Date.now();
        const template1: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_1,
          name: TEST_TEMPLATE_NAME_1,
          containers: [mockContainer],
          createdAt: timestamp,
        };

        const template2: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_2,
          name: TEST_TEMPLATE_NAME_2,
          containers: [mockContainer],
          createdAt: timestamp,
        };

        saveContainerTemplate(template1);
        saveContainerTemplate(template2);

        const result = getMostRecentContainerTemplate();

        expect(result).toBeDefined();
        expect([template1.id, template2.id]).toContain(result?.id);
      });

      it('should handle templates with future timestamps', () => {
        const futureTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_FUTURE,
          name: TEST_TEMPLATE_NAME_FUTURE,
          containers: [mockContainer],
          createdAt: Date.now() + TEST_TIME_OFFSET_10_SECONDS,
        };

        const pastTemplate: ContainerTemplate = {
          id: TEST_TEMPLATE_ID_PAST,
          name: TEST_TEMPLATE_NAME_PAST,
          containers: [mockContainer],
          createdAt: Date.now() - TEST_TIME_OFFSET_10_SECONDS,
        };

        saveContainerTemplate(pastTemplate);
        saveContainerTemplate(futureTemplate);

        const result = getMostRecentContainerTemplate();

        expect(result).toEqual(futureTemplate);
      });
    });
  });
});
