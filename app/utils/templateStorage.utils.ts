/**
 * @deprecated This file is deprecated. Use localStorage.utils.ts instead.
 * This file is kept for backward compatibility but all new code should use
 * the consolidated localStorage utility functions.
 */

import {
  LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY,
  MAX_TEMPLATE_HISTORY_SIZE,
  TEMPLATE_ID_PREFIX,
  TEMPLATE_ID_SEPARATOR,
  TEMPLATE_OPERATION_RETRIEVE_MOST_RECENT,
  TEMPLATE_VALIDATION_NUMBER_TYPE,
  TEMPLATE_VALIDATION_OBJECT_TYPE,
  TEMPLATE_VALIDATION_STRING_TYPE,
  TemplateValidationError,
} from '../dashboard/constants/dashboard.constants';
import type { QuizContainer } from '../editor-template/core/types/core-editor.types';
import type {
  GlobalComponent,
  ScreenStyles,
  ScreenTemplate,
} from '../editor-template/core/types/screen-template.types';
import { generateUniqueId } from '../editor-template/core/utils/editor.utils';
import {
  DEFAULT_CONTAINER_UNIT,
  DEFAULT_CONTAINER_Z_INDEX,
  EMPTY_PROPERTIES_OBJECT,
} from '../editor-template/layout/constants/container.constants';
import { getQuizById, saveQuiz, type Quiz } from './localStorage.utils';
import { showStorageError } from './notification.utils';

// Quiz interface is now imported from localStorage.utils

/**
 * Unified template interface combining dashboard and editor functionality
 * @interface UnifiedTemplate
 * @deprecated Use Quiz interface for new implementations
 */
export interface UnifiedTemplate {
  /** Unique identifier for the template */
  id: string;
  /** User-friendly title for dashboard display */
  title: string;
  /** Brand name for dashboard categorization */
  brand: string;
  /** Array of quiz containers with embedded field assignments (empty for new templates) */
  containers: QuizContainer[];
  /** Timestamp when the template was created */
  createdAt: number;
  /** Optional description of what this template contains */
  description?: string;
}

/**
 * Legacy container template interface - use UnifiedTemplate instead
 * @deprecated Use UnifiedTemplate for new code
 */
export interface ContainerTemplate extends UnifiedTemplate {
  /** @deprecated Use title instead */
  name: string;
}

/**
 * Saves a container template to browser local storage with automatic deduplication
 *
 * Persists a container template to local storage, automatically handling updates
 * to existing templates (by ID) or adding new templates to the collection.
 * Maintains a history limit to prevent storage bloat and ensures templates
 * are stored in chronological order (newest first).
 *
 * @param {ContainerTemplate} template - The complete template object to save
 *
 * @example
 * ```tsx
 * const newTemplate = {
 *   id: 'template-123',
 *   name: 'Quiz Layout A',
 *   description: 'Standard quiz layout with header and questions',
 *   containers: [questionContainer, answerContainer],
 *   createdAt: Date.now()
 * };
 *
 * saveContainerTemplate(newTemplate);
 * console.log('Template saved successfully');
 * ```
 */
export const saveContainerTemplate = (template: ContainerTemplate): void => {
  try {
    const templates = getContainerTemplates();

    const existingIndex = templates.findIndex(t => t.id === template.id);

    let updatedTemplates: ContainerTemplate[];
    if (existingIndex >= 0) {
      updatedTemplates = [...templates];
      updatedTemplates[existingIndex] = template;
    } else {
      updatedTemplates = [template, ...templates.slice(0, MAX_TEMPLATE_HISTORY_SIZE - 1)];
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(updatedTemplates));
  } catch (error) {
    showStorageError('save container template', error);
  }
};

/**
 * Ensures template containers have proper JSON structure and type safety
 *
 * Validates and normalizes container data within a template to ensure
 * all numeric values are properly typed and all required properties
 * have appropriate defaults. This prevents runtime errors from malformed
 * or partially complete container data.
 *
 * @param {ContainerTemplate} template - Template to validate and normalize
 * @returns {ContainerTemplate} Template with properly structured containers
 *
 * @example
 * ```tsx
 * // Template with potentially malformed containers
 * const rawTemplate = {
 *   id: 'template-1',
 *   name: 'Test Template',
 *   containers: [{
 *     id: 'container-1',
 *     type: 'question',
 *     position: { x: "100", y: "200" }, // Strings instead of numbers
 *     size: { width: "300", height: "150" }
 *   }],
 *   createdAt: Date.now()
 * };
 *
 * const validTemplate = ensureTemplateJsonStructure(rawTemplate);
 * console.log(typeof validTemplate.containers[0].position.x); // "number"
 * ```
 */
const ensureTemplateJsonStructure = (template: ContainerTemplate): ContainerTemplate => {
  return {
    ...template,
    containers: template.containers.map(container => ({
      id: container.id,
      type: container.type,
      position: {
        x: Number(container.position.x),
        y: Number(container.position.y),
        zIndex: Number(container.position.zIndex || DEFAULT_CONTAINER_Z_INDEX),
      },
      size: {
        width: Number(container.size.width),
        height: Number(container.size.height),
        widthUnit: container.size.widthUnit || DEFAULT_CONTAINER_UNIT,
        heightUnit: container.size.heightUnit || DEFAULT_CONTAINER_UNIT,
      },
      properties: container.properties || EMPTY_PROPERTIES_OBJECT,
    })),
  };
};

/**
 * Retrieves all container templates from browser local storage with validation
 *
 * Loads all saved container templates from persistent storage, with optional
 * JSON structure validation to ensure data integrity. Returns an empty array
 * if no templates exist or if storage is corrupted. Templates are returned
 * in chronological order (newest first).
 *
 * @param {boolean} skipValidation - Skip JSON structure validation for performance (default: false)
 * @returns {ContainerTemplate[]} Array of saved templates with structured containers
 *
 * @example
 * ```tsx
 * // Get all templates with validation (recommended)
 * const templates = getContainerTemplates();
 * console.log(`Found ${templates.length} saved templates`);
 *
 * // Get templates without validation (faster, use when data is known clean)
 * const fastTemplates = getContainerTemplates(true);
 *
 * // Display templates in UI
 * templates.forEach(template => {
 *   console.log(`Template: ${template.name} (${template.containers.length} containers)`);
 * });
 * ```
 */
export const getContainerTemplates = (skipValidation = false): ContainerTemplate[] => {
  try {
    const storedTemplates = localStorage.getItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
    if (!storedTemplates) {
      return [];
    }

    const templates = JSON.parse(storedTemplates);
    if (!Array.isArray(templates)) {
      return [];
    }

    return skipValidation ? templates : templates.map(ensureTemplateJsonStructure);
  } catch (error) {
    showStorageError('retrieve container templates', error);
    return [];
  }
};

/**
 * Retrieves a specific container template by its unique identifier
 *
 * Searches for and returns a single template by ID from local storage.
 * Automatically applies JSON structure validation to ensure the returned
 * template has properly typed and structured container data. Returns null
 * if the template doesn't exist.
 *
 * @param {string} templateId - The unique ID of the template to retrieve
 * @returns {ContainerTemplate | null} The template with validated containers or null if not found
 *
 * @example
 * ```tsx
 * const templateId = 'template-quiz-basic';
 * const template = getContainerTemplateById(templateId);
 *
 * if (template) {
 *   console.log(`Found template: ${template.name}`);
 *   console.log(`Containers: ${template.containers.length}`);
 *   console.log(`Created: ${new Date(template.createdAt).toLocaleDateString()}`);
 *
 *   // Use the template containers
 *   template.containers.forEach(container => {
 *     console.log(`Container ${container.id}: ${container.type}`);
 *   });
 * } else {
 *   console.log('Template not found');
 * }
 * ```
 */
export const getContainerTemplateById = (templateId: string): ContainerTemplate | null => {
  try {
    const storedTemplates = localStorage.getItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
    if (!storedTemplates) {
      return null;
    }

    const templates = JSON.parse(storedTemplates);
    const template = templates.find((template: ContainerTemplate) => template.id === templateId);

    return template ? ensureTemplateJsonStructure(template) : null;
  } catch (error) {
    showStorageError('retrieve container template by ID', error);
    return null;
  }
};

/**
 * Removes a container template from browser local storage
 *
 * Deletes the specified template from persistent storage by filtering
 * it out of the templates array. Returns a boolean indicating whether
 * the deletion was successful (template existed and was removed).
 *
 * @param {string} templateId - The unique ID of the template to delete
 * @returns {boolean} True if template was found and deleted, false if not found
 *
 * @example
 * ```tsx
 * const templateId = 'template-old-layout';
 * const wasDeleted = deleteContainerTemplate(templateId);
 *
 * if (wasDeleted) {
 *   console.log('Template deleted successfully');
 *   // Refresh template list in UI
 *   refreshTemplateList();
 * } else {
 *   console.log('Template not found or already deleted');
 * }
 *
 * // Bulk delete operation
 * const templatesToDelete = ['template-1', 'template-2', 'template-3'];
 * const deleteResults = templatesToDelete.map(id => ({
 *   id,
 *   deleted: deleteContainerTemplate(id)
 * }));
 * console.log('Delete results:', deleteResults);
 * ```
 */
export const deleteContainerTemplate = (templateId: string): boolean => {
  try {
    const storedTemplates = localStorage.getItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
    if (!storedTemplates) {
      return false;
    }

    const templates = JSON.parse(storedTemplates);
    const filteredTemplates = templates.filter(
      (template: ContainerTemplate) => template.id !== templateId
    );

    if (filteredTemplates.length === templates.length) {
      return false;
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(filteredTemplates));
    return true;
  } catch (error) {
    showStorageError('delete container template', error);
    return false;
  }
};

/**
 * Sanitizes container data to ensure pure JSON serializability
 *
 * Performs a deep clean of container data by serializing and deserializing
 * it through JSON, which removes any non-serializable properties, functions,
 * or circular references. Also applies default values for missing properties
 * to ensure consistency across all containers.
 *
 * @param {QuizContainer} container - Container object to sanitize
 * @returns {QuizContainer} Clean, JSON-serializable container with defaults applied
 *
 * @example
 * ```tsx
 * // Container with potentially problematic data
 * const containerWithMethods = {
 *   id: 'container-1',
 *   type: 'question',
 *   position: { x: 100, y: 200 },
 *   size: { width: 300, height: 150 },
 *   properties: { text: 'Question 1' },
 *   // This method would be removed
 *   customMethod: () => console.log('This will be stripped')
 * };
 *
 * const cleanContainer = sanitizeContainerForJson(containerWithMethods);
 * console.log('customMethod' in cleanContainer); // false
 * console.log(cleanContainer.position.zIndex); // DEFAULT_CONTAINER_Z_INDEX
 * ```
 */
export const sanitizeContainerForJson = (container: QuizContainer): QuizContainer => {
  return JSON.parse(
    JSON.stringify({
      id: container.id,
      type: container.type,
      position: {
        x: container.position.x,
        y: container.position.y,
        zIndex: container.position.zIndex || DEFAULT_CONTAINER_Z_INDEX,
      },
      size: {
        width: container.size.width,
        height: container.size.height,
        widthUnit: container.size.widthUnit || DEFAULT_CONTAINER_UNIT,
        heightUnit: container.size.heightUnit || DEFAULT_CONTAINER_UNIT,
      },
      properties: container.properties || EMPTY_PROPERTIES_OBJECT,
      assignedFieldType: container.assignedFieldType,
      assignedField: container.assignedField,
    })
  );
};

/**
 * Creates a new container template from existing containers and field assignments
 *
 * Transforms an array of quiz containers and field assignments into a complete template object
 * with proper sanitization, metadata, and unique identification. Can either
 * create a new template or update an existing one by providing a template ID.
 * All containers are sanitized to ensure JSON compatibility, and field assignments
 * with their styling are preserved.
 *
 * @param {QuizContainer[]} containers - Array of containers to include in template
 * @param {string} name - Human-readable name for the template
 * @param {string} description - Optional description explaining the template's purpose
 * @param {string} templateId - Optional existing template ID to update (creates new if omitted)
 * @param {JsonFieldAssignment[]} fieldAssignments - Optional field assignments with styling
 * @returns {ContainerTemplate} Complete template object ready for saving
 *
 * @example
 * ```tsx
 * // Create new template from current quiz containers and field assignments
 * const currentContainers = [questionContainer, choiceContainer, submitContainer];
 * const currentFieldAssignments = [titleAssignment, buttonAssignment];
 * const newTemplate = createTemplateFromContainers(
 *   currentContainers,
 *   'Multiple Choice Quiz',
 *   'Standard layout for multiple choice questions with submit button',
 *   undefined,
 *   currentFieldAssignments
 * );
 *
 * console.log(`Created template: ${newTemplate.name}`);
 * console.log(`Template ID: ${newTemplate.id}`);
 * console.log(`Containers: ${newTemplate.containers.length}`);
 * console.log(`Field assignments: ${newTemplate.fieldAssignments?.length || 0}`);
 *
 * // Update existing template
 * const updatedTemplate = createTemplateFromContainers(
 *   modifiedContainers,
 *   'Multiple Choice Quiz v2',
 *   'Updated layout with improved styling',
 *   'existing-template-id',
 *   updatedFieldAssignments
 * );
 * ```
 */
export const createTemplateFromContainers = (
  containers: QuizContainer[],
  name: string,
  description?: string,
  templateId?: string
): ContainerTemplate => {
  const template: ContainerTemplate = {
    id: templateId || generateTemplateId(),
    name,
    title: name, // For backward compatibility
    brand: 'Legacy', // Default brand for legacy templates
    containers: containers.map(sanitizeContainerForJson),
    createdAt: Date.now(),
    description,
  };

  return template;
};

/**
 * Updates an existing container template with new container data
 *
 * Modifies an existing template by either merging new containers with existing
 * ones or completely replacing the container set. In merge mode, containers
 * with the same ID are updated while new containers are added. In replace mode,
 * all containers are replaced with the new set. Each container includes its
 * field assignment with styling properties embedded.
 *
 * @param {string} templateId - The unique ID of the template to update
 * @param {QuizContainer[]} containers - New containers to merge or replace with (with embedded fields and styling)
 * @param {'merge' | 'replace'} updateMode - Update strategy (default: 'replace')
 * @returns {ContainerTemplate | null} Updated template or null if template not found
 *
 * @example
 * ```tsx
 * // Replace all containers in template
 * const newContainers = [questionContainer, newAnswerContainer];
 * // Each container should have assignedField with styling properties
 * const updated = updateExistingTemplate('template-123', newContainers, 'replace');
 *
 * if (updated) {
 *   console.log(`Updated template: ${updated.name}`);
 *   console.log(`New container count: ${updated.containers.length}`);
 * }
 *
 * // Merge containers (update existing, add new)
 * const additionalContainers = [modifiedQuestionContainer, newHintContainer];
 * const merged = updateExistingTemplate('template-123', additionalContainers, 'merge');
 *
 * // The merge will update modifiedQuestionContainer and add newHintContainer
 * console.log('Merge completed');
 * ```
 */
export const updateExistingTemplate = (
  templateId: string,
  containers: QuizContainer[],
  updateMode: 'merge' | 'replace' = 'replace'
): ContainerTemplate | null => {
  try {
    const existingTemplate = getContainerTemplateById(templateId);
    if (!existingTemplate) {
      return null;
    }

    let updatedContainers: QuizContainer[];

    if (updateMode === 'merge') {
      const existingContainerMap = new Map(
        existingTemplate.containers.map(container => [container.id, container])
      );

      containers.forEach(container => {
        existingContainerMap.set(container.id, sanitizeContainerForJson(container));
      });

      updatedContainers = Array.from(existingContainerMap.values());
    } else {
      updatedContainers = containers.map(sanitizeContainerForJson);
    }

    const updatedTemplate: ContainerTemplate = {
      ...existingTemplate,
      containers: updatedContainers,
      createdAt: Date.now(),
    };

    saveContainerTemplate(updatedTemplate);
    return updatedTemplate;
  } catch (error) {
    showStorageError('update existing template', error);
    return null;
  }
};

/**
 * Removes all container templates from browser local storage
 *
 * Completely clears all saved templates from persistent storage. This is
 * a destructive operation that cannot be undone. Use with caution, typically
 * only for reset functionality or data cleanup operations.
 *
 * @example
 * ```tsx
 * // Confirm before clearing all templates
 * const confirmClear = window.confirm(
 *   'Are you sure you want to delete all saved templates? This cannot be undone.'
 * );
 *
 * if (confirmClear) {
 *   clearAllContainerTemplates();
 *   console.log('All templates have been cleared');
 *   // Refresh UI to reflect empty state
 *   refreshTemplateList();
 * }
 *
 * // Use in reset functionality
 * const handleFactoryReset = () => {
 *   clearAllContainerTemplates();
 *   // Clear other app data as needed
 *   console.log('Factory reset completed');
 * };
 * ```
 */
export const clearAllContainerTemplates = (): void => {
  try {
    localStorage.removeItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
  } catch (error) {
    showStorageError('clear all container templates', error);
  }
};

/**
 * Generates a unique identifier for container templates
 *
 * Creates a unique ID using the standard template prefix and separator
 * pattern. This ensures consistent ID formatting across all templates
 * and prevents ID collisions through the underlying unique ID generator.
 *
 * @returns {string} A unique template ID with standard prefix formatting
 *
 * @example
 * ```tsx
 * const templateId = generateTemplateId();
 * console.log(templateId); // "template_a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *
 * // Use in template creation
 * const newTemplate = {
 *   id: generateTemplateId(),
 *   name: 'My Template',
 *   containers: [...],
 *   createdAt: Date.now()
 * };
 * ```
 */
const generateTemplateId = (): string => {
  return generateUniqueId(TEMPLATE_ID_PREFIX, TEMPLATE_ID_SEPARATOR);
};

/**
 * Efficiently saves multiple container templates in a single operation
 *
 * Performs a batch save of multiple templates using a single localStorage
 * write operation for better performance. Can either replace all existing
 * templates or merge with existing ones. Handles deduplication automatically
 * and respects the maximum template history size limit.
 *
 * @param {ContainerTemplate[]} templates - Array of templates to save
 * @param {boolean} replaceExisting - Whether to replace all existing templates (default: false)
 * @returns {number} Number of templates that were attempted to be saved
 *
 * @example
 * ```tsx
 * // Save multiple new templates, merging with existing
 * const newTemplates = [template1, template2, template3];
 * const savedCount = batchSaveTemplates(newTemplates, false);
 * console.log(`Attempted to save ${savedCount} templates`);
 *
 * // Replace all existing templates with new set
 * const replacementTemplates = [primaryTemplate, backupTemplate];
 * const replacedCount = batchSaveTemplates(replacementTemplates, true);
 * console.log(`Replaced all templates with ${replacedCount} new ones`);
 *
 * // Import templates from file
 * const importedTemplates = await loadTemplatesFromFile();
 * const importCount = batchSaveTemplates(importedTemplates, false);
 * console.log(`Imported ${importCount} templates`);
 * ```
 */
export const batchSaveTemplates = (
  templates: ContainerTemplate[],
  replaceExisting = false
): number => {
  try {
    if (templates.length === 0) {
      return 0;
    }

    let finalTemplates: ContainerTemplate[];

    if (replaceExisting) {
      const templateMap = new Map<string, ContainerTemplate>();
      templates.forEach(template => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });
      finalTemplates = Array.from(templateMap.values()).slice(0, MAX_TEMPLATE_HISTORY_SIZE);
    } else {
      const existingTemplates = getContainerTemplates(true);
      const templateMap = new Map<string, ContainerTemplate>();

      templates.forEach(template => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });

      existingTemplates.forEach(template => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });

      finalTemplates = Array.from(templateMap.values()).slice(0, MAX_TEMPLATE_HISTORY_SIZE);
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(finalTemplates));
    return templates.length;
  } catch (error) {
    showStorageError('batch save templates', error);
    return 0;
  }
};

/**
 * Validates whether an object is a properly structured container template
 *
 * Performs comprehensive validation to ensure the provided object contains
 * all required properties with correct types for a valid ContainerTemplate.
 * Checks for proper structure of ID, name, containers array, and timestamp.
 * Each container should include its field assignments with styling embedded.
 *
 * @param {unknown} template - Object to validate as a container template
 * @returns {boolean} True if object is a valid ContainerTemplate, false otherwise
 *
 * @example
 * ```tsx
 * // Validate template before saving
 * const potentialTemplate = {
 *   id: 'template-123',
 *   name: 'Quiz Template',
 *   containers: [container1, container2], // Each container includes assignedField with styling
 *   createdAt: Date.now()
 * };
 *
 * if (isValidContainerTemplate(potentialTemplate)) {
 *   saveContainerTemplate(potentialTemplate);
 *   console.log('Template is valid and saved');
 * } else {
 *   console.error('Invalid template structure');
 * }
 *
 * // Validate imported data
 * const importedData = JSON.parse(fileContents);
 * const validTemplates = importedData.filter(isValidContainerTemplate);
 * console.log(`Found ${validTemplates.length} valid templates`);
 * ```
 */
export const isValidContainerTemplate = (template: unknown): template is ContainerTemplate => {
  if (!template || typeof template !== TEMPLATE_VALIDATION_OBJECT_TYPE) {
    return false;
  }

  const t = template as Record<string, unknown>;

  return (
    typeof t.id === TEMPLATE_VALIDATION_STRING_TYPE &&
    typeof t.name === TEMPLATE_VALIDATION_STRING_TYPE &&
    Array.isArray(t.containers) &&
    typeof t.createdAt === TEMPLATE_VALIDATION_NUMBER_TYPE
  );
};

/**
 * Exports all container templates as a formatted JSON string for backup
 *
 * Creates a complete backup of all saved container templates in JSON format
 * with proper indentation for human readability. This is useful for data
 * export, backup operations, or transferring templates between systems.
 *
 * @returns {string} Formatted JSON string containing all templates
 *
 * @example
 * ```tsx
 * // Create a backup file
 * const backupData = exportTemplatesAsJson();
 * const blob = new Blob([backupData], { type: 'application/json' });
 * const url = URL.createObjectURL(blob);
 *
 * // Create download link
 * const link = document.createElement('a');
 * link.href = url;
 * link.download = `templates-backup-${Date.now()}.json`;
 * link.click();
 *
 * // Log export for debugging
 * console.log('Templates exported:', backupData);
 *
 * // Send to server for backup
 * fetch('/api/backup/templates', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: backupData
 * });
 * ```
 */
export const exportTemplatesAsJson = (): string => {
  const templates = getContainerTemplates();
  return JSON.stringify(templates, null, 2);
};

/**
 * Imports container templates from a JSON string with validation
 *
 * Parses and validates template data from JSON format, then imports valid
 * templates into local storage. Provides options to either merge with
 * existing templates or completely replace them. Automatically filters
 * out invalid templates and handles deduplication.
 *
 * @param {string} jsonString - JSON string containing template data to import
 * @param {boolean} replaceExisting - Whether to replace existing templates (default: false)
 * @returns {number} Number of valid templates successfully imported
 *
 * @example
 * ```tsx
 * // Import from backup file
 * const fileInput = document.querySelector('#template-file');
 * const file = fileInput.files[0];
 * const jsonString = await file.text();
 *
 * const importedCount = importTemplatesFromJson(jsonString, false);
 * console.log(`Successfully imported ${importedCount} templates`);
 *
 * // Replace all templates with new set
 * const newTemplatesJson = '{"templates": [...]}';
 * const replacedCount = importTemplatesFromJson(newTemplatesJson, true);
 * console.log(`Replaced all templates with ${replacedCount} new ones`);
 *
 * // Handle import errors
 * const invalidJson = 'invalid json data';
 * const failedCount = importTemplatesFromJson(invalidJson, false);
 * if (failedCount === 0) {
 *   console.error('No valid templates found in import data');
 * }
 * ```
 */
export const importTemplatesFromJson = (jsonString: string, replaceExisting = false): number => {
  try {
    const importedTemplates = JSON.parse(jsonString);

    if (!Array.isArray(importedTemplates)) {
      throw new Error(TemplateValidationError.INVALID_FORMAT);
    }

    const validTemplates = importedTemplates.filter(isValidContainerTemplate);

    if (validTemplates.length === 0) {
      return 0;
    }

    let finalTemplates: ContainerTemplate[];

    if (replaceExisting) {
      const templateMap = new Map<string, ContainerTemplate>();
      validTemplates.forEach(template => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });
      finalTemplates = Array.from(templateMap.values()).slice(0, MAX_TEMPLATE_HISTORY_SIZE);
    } else {
      const storedTemplates = localStorage.getItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY);
      const existingTemplates = storedTemplates ? JSON.parse(storedTemplates) : [];

      const templateMap = new Map<string, ContainerTemplate>();

      validTemplates.forEach(template => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });

      existingTemplates.forEach((template: ContainerTemplate) => {
        if (!templateMap.has(template.id)) {
          templateMap.set(template.id, template);
        }
      });

      finalTemplates = Array.from(templateMap.values()).slice(0, MAX_TEMPLATE_HISTORY_SIZE);
    }

    localStorage.setItem(LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY, JSON.stringify(finalTemplates));
    return validTemplates.length;
  } catch (error) {
    showStorageError('import templates from JSON', error);
    return 0;
  }
};

/**
 * Retrieves the most recently created container template from storage
 *
 * Finds and returns the template with the latest creation timestamp from
 * all saved templates. This is useful for features like "load last template"
 * or showing recent activity. Returns null if no templates exist.
 *
 * @returns {ContainerTemplate | null} Most recent template or null if none exist
 *
 * @example
 * ```tsx
 * // Load the most recent template on app startup
 * const recentTemplate = getMostRecentContainerTemplate();
 * if (recentTemplate) {
 *   console.log(`Loading recent template: ${recentTemplate.name}`);
 *   console.log(`Created: ${new Date(recentTemplate.createdAt).toLocaleDateString()}`);
 *   loadTemplate(recentTemplate);
 * } else {
 *   console.log('No recent templates found, starting with blank slate');
 * }
 *
 * // Show recent activity
 * const recent = getMostRecentContainerTemplate();
 * if (recent) {
 *   const timeSinceCreated = Date.now() - recent.createdAt;
 *   const hoursAgo = Math.round(timeSinceCreated / (1000 * 60 * 60));
 *   console.log(`Last template created ${hoursAgo} hours ago`);
 * }
 * ```
 */
export const getMostRecentContainerTemplate = (): ContainerTemplate | null => {
  try {
    const templates = getContainerTemplates();
    if (templates.length === 0) {
      return null;
    }

    return templates.reduce((mostRecent, template) =>
      template.createdAt > mostRecent.createdAt ? template : mostRecent
    );
  } catch (error) {
    showStorageError(TEMPLATE_OPERATION_RETRIEVE_MOST_RECENT, error);
    return null;
  }
};

// ============================================================================
// QUIZ STORAGE FUNCTIONS (NEW STRUCTURE)
// ============================================================================

// Quiz storage functions are now imported from localStorage.utils

/**
 * Creates a new quiz with default structure
 *
 * @param name - Quiz name
 * @param brand - Quiz brand
 * @param description - Optional description
 * @returns New Quiz object
 */
export const createQuiz = (name: string, brand: string = 'Custom', description?: string): Quiz => {
  return {
    id: generateQuizId(),
    name,
    createdAt: Date.now(),
    brand,
    layout: {
      totalScreens: 1,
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
    },
    screens: [],
    description,
  };
};

/**
 * Creates a screen template for a quiz
 *
 * @param screenIndex - Screen index (0-based)
 * @param name - Screen name
 * @param containers - Screen containers (with embedded field assignments)
 * @param styles - Screen styles
 * @returns ScreenTemplate object
 */
export const createScreenTemplate = (
  screenIndex: number,
  name: string = `Screen ${screenIndex + 1}`,
  containers: QuizContainer[] = [],
  styles: ScreenStyles = { backgroundColor: '#ffffff' }
): ScreenTemplate => {
  return {
    screenIndex,
    name,
    containers: containers.map(sanitizeContainerForJson),
    styles,
    active: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    layoutSource: null,
    isCustomLayout: true,
    questionDataPath: `questions[${screenIndex}]`,
  };
};

/**
 * Saves a specific screen to a quiz
 *
 * @param quizId - The quiz ID
 * @param screenTemplate - The screen template to save
 */
export const saveScreenToQuiz = (quizId: string, screenTemplate: ScreenTemplate): void => {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz) {
      throw new Error(`Quiz with ID ${quizId} not found`);
    }

    const updatedScreens = [...quiz.screens];
    const existingIndex = updatedScreens.findIndex(
      screen => screen.screenIndex === screenTemplate.screenIndex
    );

    if (existingIndex >= 0) {
      // Update existing screen
      updatedScreens[existingIndex] = {
        ...screenTemplate,
        updatedAt: Date.now(),
      };
    } else {
      // Add new screen
      updatedScreens.push({
        ...screenTemplate,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      updatedScreens.sort((a, b) => a.screenIndex - b.screenIndex);
    }

    const updatedQuiz: Quiz = {
      ...quiz,
      screens: updatedScreens,
      layout: {
        ...quiz.layout,
        totalScreens: Math.max(quiz.layout.totalScreens, screenTemplate.screenIndex + 1),
      },
    };

    saveQuiz(updatedQuiz);
    console.log('[Quiz Storage] Saved screen', screenTemplate.screenIndex, 'to quiz', quizId);
  } catch (error) {
    showStorageError('save screen to quiz', error);
  }
};

/**
 * Saves global components to a quiz
 *
 * @param quizId - The quiz ID
 * @param globalComponents - Array of global components
 */
export const saveGlobalComponentsToQuiz = (
  quizId: string,
  globalComponents: GlobalComponent[]
): void => {
  try {
    const quiz = getQuizById(quizId);
    if (!quiz) {
      throw new Error(`Quiz with ID ${quizId} not found`);
    }

    const updatedQuiz: Quiz = {
      ...quiz,
      layout: {
        ...quiz.layout,
        globalComponents,
      },
    };

    saveQuiz(updatedQuiz);
    console.log('[Quiz Storage] Saved global components to quiz', quizId);
  } catch (error) {
    showStorageError('save global components to quiz', error);
  }
};

// deleteQuiz function is now imported from localStorage.utils

/**
 * Converts UnifiedTemplate to Quiz structure for migration
 *
 * @param template - UnifiedTemplate to convert
 * @returns Quiz object
 */
export const convertUnifiedTemplateToQuiz = (template: UnifiedTemplate): Quiz => {
  return {
    id: template.id,
    name: template.title,
    createdAt: template.createdAt,
    brand: template.brand,
    layout: {
      totalScreens: 1,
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
    },
    screens: [
      {
        screenIndex: 0,
        name: 'Screen 1',
        containers: template.containers,
        styles: { backgroundColor: '#ffffff' },
        active: true,
        createdAt: template.createdAt,
        updatedAt: Date.now(),
        layoutSource: null,
        isCustomLayout: true,
        questionDataPath: 'questions[0]',
      },
    ],
    description: template.description,
  };
};

/**
 * Converts Quiz to UnifiedTemplate structure for backward compatibility
 *
 * @param quiz - Quiz to convert
 * @returns UnifiedTemplate object
 */
export const convertQuizToUnifiedTemplate = (quiz: Quiz): UnifiedTemplate => {
  // Get the first screen's data for the unified template
  const firstScreen = quiz.screens[0];

  // Containers already have assignedField embedded, so use them directly
  const containersWithFields = firstScreen?.containers || [];

  return {
    id: quiz.id,
    title: quiz.name,
    brand: quiz.brand,
    containers: containersWithFields,
    createdAt: quiz.createdAt,
    description: quiz.description,
  };
};

/**
 * Generates a unique quiz ID
 *
 * @returns Unique quiz ID
 */
const generateQuizId = (): string => {
  return generateUniqueId('quiz', '_');
};

/**
 * Validates a Quiz object
 *
 * @param quiz - Quiz to validate
 * @returns True if valid
 */
export const isValidQuiz = (quiz: unknown): quiz is Quiz => {
  if (!quiz || typeof quiz !== 'object') {
    return false;
  }

  const q = quiz as Record<string, unknown>;

  return (
    typeof q.id === 'string' &&
    typeof q.name === 'string' &&
    typeof q.createdAt === 'number' &&
    typeof q.brand === 'string' &&
    typeof q.layout === 'object' &&
    Array.isArray(q.screens)
  );
};
