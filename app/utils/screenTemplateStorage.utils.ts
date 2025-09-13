import { QuizContainer } from '~/editor-template/core/types/core-editor.types';
import {
  MAX_TEMPLATE_HISTORY_SIZE,
  TEMPLATE_ID_PREFIX,
  TEMPLATE_ID_SEPARATOR,
} from '../dashboard/constants/dashboard.constants';
import type {
  GlobalComponent,
  MultiScreenTemplate,
  ScreenTemplate,
  ScreenTemplateSaveOptions,
  ScreenTemplateValidationResult,
} from '../editor-template/core/types/screen-template.types';
import { generateUniqueId } from '../editor-template/core/utils/editor.utils';
import { showStorageError } from './notification.utils';
import { sanitizeContainerForJson } from './templateStorage.utils';

/**
 * Storage key for multi-screen templates
 */
const MULTI_SCREEN_TEMPLATES_KEY = 'quizyg_multi_screen_templates';

/**
 * Storage key for global components (reserved for future use)
 */
// const GLOBAL_COMPONENTS_KEY = 'quizyg_global_components';

/**
 * Saves a multi-screen template to browser local storage
 *
 * @param template - The multi-screen template to save
 * @param options - Save options for the template
 */
export const saveMultiScreenTemplate = (
  template: MultiScreenTemplate,
  options: ScreenTemplateSaveOptions = {}
): void => {
  try {
    const templates = getMultiScreenTemplates();

    const existingIndex = templates.findIndex(t => t.id === template.id);

    let updatedTemplates: MultiScreenTemplate[];
    if (existingIndex >= 0 && options.updateExisting !== false) {
      // Update existing template
      updatedTemplates = [...templates];
      updatedTemplates[existingIndex] = {
        ...template,
        updatedAt: Date.now(),
      };
    } else {
      // Add new template
      const newTemplate = {
        ...template,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      updatedTemplates = [newTemplate, ...templates.slice(0, MAX_TEMPLATE_HISTORY_SIZE - 1)];
    }

    localStorage.setItem(MULTI_SCREEN_TEMPLATES_KEY, JSON.stringify(updatedTemplates));
  } catch (error) {
    showStorageError('save multi-screen template', error);
  }
};

/**
 * Saves a single screen template
 *
 * @param templateId - The multi-screen template ID
 * @param screenTemplate - The screen template to save
 * @param options - Save options
 */
export const saveScreenTemplate = (
  templateId: string,
  screenTemplate: ScreenTemplate,
  options: ScreenTemplateSaveOptions = {}
): void => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    if (!template) {
      throw new Error(`Template with ID ${templateId} not found`);
    }

    const updatedTemplate = {
      ...template,
      screens: template.screens.map(screen =>
        screen.screenIndex === screenTemplate.screenIndex ? screenTemplate : screen
      ),
      updatedAt: Date.now(),
    };

    // If screen doesn't exist, add it
    if (!template.screens.some(screen => screen.screenIndex === screenTemplate.screenIndex)) {
      updatedTemplate.screens.push(screenTemplate);
      updatedTemplate.screens.sort((a, b) => a.screenIndex - b.screenIndex);
    }

    saveMultiScreenTemplate(updatedTemplate, options);
  } catch (error) {
    showStorageError('save screen template', error);
  }
};

/**
 * Retrieves all multi-screen templates from storage
 *
 * @returns Array of multi-screen templates
 */
export const getMultiScreenTemplates = (): MultiScreenTemplate[] => {
  try {
    const storedTemplates = localStorage.getItem(MULTI_SCREEN_TEMPLATES_KEY);
    if (!storedTemplates) {
      return [];
    }

    const templates: MultiScreenTemplate[] = JSON.parse(storedTemplates);
    return templates.sort((a, b) => b.updatedAt - a.updatedAt); // Newest first
  } catch (error) {
    showStorageError('retrieve multi-screen templates', error);
    return [];
  }
};

/**
 * Retrieves a specific multi-screen template by ID
 *
 * @param templateId - The template ID to retrieve
 * @returns The template or null if not found
 */
export const getMultiScreenTemplateById = (templateId: string): MultiScreenTemplate | null => {
  try {
    const templates = getMultiScreenTemplates();
    return templates.find(template => template.id === templateId) || null;
  } catch (error) {
    showStorageError('retrieve multi-screen template by ID', error);
    return null;
  }
};

/**
 * Retrieves a specific screen template
 *
 * @param templateId - The multi-screen template ID
 * @param screenIndex - The screen index to retrieve
 * @returns The screen template or null if not found
 */
export const getScreenTemplate = (
  templateId: string,
  screenIndex: number
): ScreenTemplate | null => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    if (!template) {
      return null;
    }

    return template.screens.find(screen => screen.screenIndex === screenIndex) || null;
  } catch (error) {
    showStorageError('retrieve screen template', error);
    return null;
  }
};

/**
 * Creates a new multi-screen template
 *
 * @param title - Template title
 * @param brand - Template brand
 * @param description - Optional description
 * @returns The created template
 */
export const createMultiScreenTemplate = (
  title: string,
  brand: string = 'Custom',
  description?: string
): MultiScreenTemplate => {
  const template: MultiScreenTemplate = {
    id: generateUniqueId(TEMPLATE_ID_PREFIX, TEMPLATE_ID_SEPARATOR),
    title,
    brand,
    description,
    screens: [],
    globalComponents: [],
    globalStyles: {
      colors: {
        primary: '#007bff',
        secondary: '#6c757d',
        accent: '#28a745',
        background: '#ffffff',
        text: '#212529',
      },
      typography: {
        fontFamily: 'Arial, sans-serif',
        baseFontSize: 16,
        headingFontFamily: 'Arial, sans-serif',
      },
      spacing: {
        unit: 8,
        scale: 1.5,
      },
    },
    totalScreens: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  return template;
};

/**
 * Creates a new screen template
 *
 * @param screenIndex - The screen index
 * @param name - Screen name
 * @returns The created screen template
 */
export const createScreenTemplate = (
  screenIndex: number,
  name: string = `Screen ${screenIndex + 1}`,
  containers: QuizContainer[] = [],
  styles: { backgroundColor: string } = { backgroundColor: '#ffffff' }
): ScreenTemplate => {
  return {
    screenIndex,
    name,
    containers: containers.map(sanitizeContainerForJson),
    styles,
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isCustomLayout: true,
    questionDataPath: `questions[${screenIndex}]`,
  };
};

/**
 * Adds a screen to a multi-screen template
 *
 * @param templateId - The template ID
 * @param screenTemplate - The screen template to add
 * @param options - Save options
 */
export const addScreenToTemplate = (
  templateId: string,
  screenTemplate: ScreenTemplate,
  options: ScreenTemplateSaveOptions = {}
): void => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    if (!template) {
      throw new Error(`Template with ID ${templateId} not found`);
    }

    const updatedTemplate = {
      ...template,
      screens: [...template.screens, screenTemplate].sort((a, b) => a.screenIndex - b.screenIndex),
      totalScreens: Math.max(template.totalScreens, screenTemplate.screenIndex + 1),
      updatedAt: Date.now(),
    };

    saveMultiScreenTemplate(updatedTemplate, options);
  } catch (error) {
    showStorageError('add screen to template', error);
  }
};

/**
 * Removes a screen from a multi-screen template
 *
 * @param templateId - The template ID
 * @param screenIndex - The screen index to remove
 * @param options - Save options
 */
export const removeScreenFromTemplate = (
  templateId: string,
  screenIndex: number,
  options: ScreenTemplateSaveOptions = {}
): void => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    if (!template) {
      throw new Error(`Template with ID ${templateId} not found`);
    }

    const updatedTemplate = {
      ...template,
      screens: template.screens.filter(screen => screen.screenIndex !== screenIndex),
      totalScreens: Math.max(0, template.totalScreens - 1),
      updatedAt: Date.now(),
    };

    saveMultiScreenTemplate(updatedTemplate, options);
  } catch (error) {
    showStorageError('remove screen from template', error);
  }
};

/**
 * Saves global components that appear on all screens
 *
 * @param templateId - The template ID
 * @param globalComponents - Array of global components
 * @param options - Save options
 */
export const saveGlobalComponents = (
  templateId: string,
  globalComponents: GlobalComponent[],
  options: ScreenTemplateSaveOptions = {}
): void => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    if (!template) {
      throw new Error(`Template with ID ${templateId} not found`);
    }

    const updatedTemplate = {
      ...template,
      globalComponents,
      updatedAt: Date.now(),
    };

    saveMultiScreenTemplate(updatedTemplate, options);
  } catch (error) {
    showStorageError('save global components', error);
  }
};

/**
 * Retrieves global components for a template
 *
 * @param templateId - The template ID
 * @returns Array of global components
 */
export const getGlobalComponents = (templateId: string): GlobalComponent[] => {
  try {
    const template = getMultiScreenTemplateById(templateId);
    return template?.globalComponents || [];
  } catch (error) {
    showStorageError('retrieve global components', error);
    return [];
  }
};

/**
 * Validates a multi-screen template
 *
 * @param template - The template to validate
 * @returns Validation result
 */
export const validateMultiScreenTemplate = (
  template: MultiScreenTemplate
): ScreenTemplateValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Required fields validation
  if (!template.id) {
    errors.push('Template ID is required');
  }

  if (!template.title) {
    errors.push('Template title is required');
  }

  if (!template.brand) {
    errors.push('Template brand is required');
  }

  if (!Array.isArray(template.screens)) {
    errors.push('Template screens must be an array');
  }

  if (!Array.isArray(template.globalComponents)) {
    errors.push('Template global components must be an array');
  }

  // Screen validation
  if (template.screens) {
    template.screens.forEach((screen, index) => {
      if (screen.screenIndex !== index) {
        warnings.push(`Screen ${index} has incorrect screenIndex: ${screen.screenIndex}`);
      }

      if (!screen.name) {
        warnings.push(`Screen ${index} has no name`);
      }

      if (!Array.isArray(screen.containers)) {
        errors.push(`Screen ${index} containers must be an array`);
      }

      if (!Array.isArray(screen.containers)) {
        errors.push(`Screen ${index} field assignments must be an array`);
      }
    });
  }

  // Global components validation
  if (template.globalComponents) {
    template.globalComponents.forEach((component, index) => {
      if (!component.id) {
        errors.push(`Global component ${index} has no ID`);
      }

      if (!component.type) {
        errors.push(`Global component ${index} has no type`);
      }

      if (!component.container) {
        errors.push(`Global component ${index} has no container`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
};

/**
 * Deletes a multi-screen template
 *
 * @param templateId - The template ID to delete
 * @returns True if deleted, false if not found
 */
export const deleteMultiScreenTemplate = (templateId: string): boolean => {
  try {
    const templates = getMultiScreenTemplates();
    const filteredTemplates = templates.filter(template => template.id !== templateId);

    if (filteredTemplates.length === templates.length) {
      return false;
    }

    localStorage.setItem(MULTI_SCREEN_TEMPLATES_KEY, JSON.stringify(filteredTemplates));
    return true;
  } catch (error) {
    showStorageError('delete multi-screen template', error);
    return false;
  }
};

/**
 * Clears all multi-screen templates
 */
export const clearAllMultiScreenTemplates = (): void => {
  try {
    localStorage.removeItem(MULTI_SCREEN_TEMPLATES_KEY);
  } catch (error) {
    showStorageError('clear all multi-screen templates', error);
  }
};

/**
 * Exports multi-screen templates as JSON
 *
 * @param templateIds - Optional array of template IDs to export (exports all if not provided)
 * @returns JSON string of templates
 */
export const exportMultiScreenTemplates = (templateIds?: string[]): string => {
  try {
    const templates = getMultiScreenTemplates();
    const templatesToExport = templateIds
      ? templates.filter(template => templateIds.includes(template.id))
      : templates;

    return JSON.stringify(templatesToExport, null, 2);
  } catch (error) {
    showStorageError('export multi-screen templates', error);
    return '[]';
  }
};

/**
 * Imports multi-screen templates from JSON
 *
 * @param jsonString - JSON string containing templates
 * @param options - Import options
 * @returns Number of templates imported
 */
export const importMultiScreenTemplates = (
  jsonString: string,
  options: { validate?: boolean; merge?: boolean } = {}
): number => {
  try {
    const importedTemplates: MultiScreenTemplate[] = JSON.parse(jsonString);

    if (!Array.isArray(importedTemplates)) {
      throw new Error('Invalid template format');
    }

    let importedCount = 0;
    const existingTemplates = options.merge ? getMultiScreenTemplates() : [];

    importedTemplates.forEach(template => {
      if (options.validate) {
        const validation = validateMultiScreenTemplate(template);
        if (!validation.valid) {
          console.warn('Skipping invalid template:', template.id, validation.errors);
          return;
        }
      }

      if (options.merge) {
        const existingIndex = existingTemplates.findIndex(t => t.id === template.id);
        if (existingIndex >= 0) {
          existingTemplates[existingIndex] = template;
        } else {
          existingTemplates.push(template);
        }
      } else {
        existingTemplates.push(template);
      }

      importedCount++;
    });

    localStorage.setItem(MULTI_SCREEN_TEMPLATES_KEY, JSON.stringify(existingTemplates));
    console.log('[Screen Template Storage] Imported', importedCount, 'templates');
    return importedCount;
  } catch (error) {
    showStorageError('import multi-screen templates', error);
    return 0;
  }
};
