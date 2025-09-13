import {
  createMultiScreenTemplate,
  deleteMultiScreenTemplate,
  getMultiScreenTemplateById,
  getMultiScreenTemplates,
  saveMultiScreenTemplate,
  type MultiScreenTemplate,
} from '../utils/screenTemplateStorage.utils';
import { ScreenManager } from './screen-manager';

/**
 * Template Manager
 *
 * Centralized template management operations.
 * Provides high-level template operations with screen management integration.
 *
 * @module TemplateManager
 */
export class TemplateManager {
  /**
   * Creates a template from a quiz
   * @param quizId - Source quiz ID
   * @param templateName - Template name
   * @param templateBrand - Template brand
   * @param description - Optional description
   * @returns Template ID
   */
  static createTemplateFromQuiz(
    quizId: string,
    templateName: string,
    templateBrand: string = 'Custom',
    description?: string
  ): string | null {
    try {
      const screens = ScreenManager.getAllScreens(quizId);
      if (screens.length === 0) {
        console.warn(`[TemplateManager] No screens found in quiz ${quizId}`);
        return null;
      }

      const template: MultiScreenTemplate = {
        id: '', // Will be set by createMultiScreenTemplate
        title: templateName,
        brand: templateBrand,
        description: description || '',
        screens: screens,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      const templateId = createMultiScreenTemplate(templateName, templateBrand, description);

      // Save the template with screens
      saveMultiScreenTemplate(template);

      console.log(`[TemplateManager] Created template "${templateName}" from quiz ${quizId}`);
      return templateId;
    } catch (error) {
      console.error(`[TemplateManager] Error creating template from quiz ${quizId}:`, error);
      return null;
    }
  }

  /**
   * Applies a template to a quiz
   * @param templateId - Template ID
   * @param quizId - Target quiz ID
   * @param replaceExisting - Whether to replace existing screens
   * @returns Success status
   */
  static applyTemplateToQuiz(
    templateId: string,
    quizId: string,
    replaceExisting: boolean = false
  ): boolean {
    try {
      const template = getMultiScreenTemplateById(templateId);
      if (!template) {
        console.error(`[TemplateManager] Template ${templateId} not found`);
        return false;
      }

      if (replaceExisting) {
        // Clear existing screens
        const existingScreens = ScreenManager.getAllScreens(quizId);
        existingScreens.forEach(screen => {
          ScreenManager.deleteScreen(quizId, screen.screenIndex);
        });
      }

      // Apply template screens
      template.screens.forEach(screen => {
        ScreenManager.saveScreen(quizId, screen.screenIndex, {
          containers: screen.containers,
          styles: screen.styles,
          name: screen.name,
        });
      });

      console.log(`[TemplateManager] Applied template ${templateId} to quiz ${quizId}`);
      return true;
    } catch (error) {
      console.error(
        `[TemplateManager] Error applying template ${templateId} to quiz ${quizId}:`,
        error
      );
      return false;
    }
  }

  /**
   * Gets all templates
   * @returns Array of templates
   */
  static getAllTemplates(): MultiScreenTemplate[] {
    try {
      return getMultiScreenTemplates();
    } catch (error) {
      console.error('[TemplateManager] Error getting all templates:', error);
      return [];
    }
  }

  /**
   * Gets a template by ID
   * @param templateId - Template ID
   * @returns Template data or null
   */
  static getTemplate(templateId: string): MultiScreenTemplate | null {
    try {
      return getMultiScreenTemplateById(templateId);
    } catch (error) {
      console.error(`[TemplateManager] Error getting template ${templateId}:`, error);
      return null;
    }
  }

  /**
   * Deletes a template
   * @param templateId - Template ID
   * @returns Success status
   */
  static deleteTemplate(templateId: string): boolean {
    try {
      const success = deleteMultiScreenTemplate(templateId);
      if (success) {
        console.log(`[TemplateManager] Deleted template ${templateId}`);
      }
      return success;
    } catch (error) {
      console.error(`[TemplateManager] Error deleting template ${templateId}:`, error);
      return false;
    }
  }

  /**
   * Duplicates a template
   * @param templateId - Source template ID
   * @param newName - Name for the duplicated template
   * @returns New template ID or null if failed
   */
  static duplicateTemplate(templateId: string, newName: string): string | null {
    try {
      const sourceTemplate = getMultiScreenTemplateById(templateId);
      if (!sourceTemplate) return null;

      const newTemplateId = createMultiScreenTemplate(
        newName,
        sourceTemplate.brand,
        sourceTemplate.description
      );

      const duplicatedTemplate: MultiScreenTemplate = {
        ...sourceTemplate,
        id: newTemplateId,
        title: newName,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      saveMultiScreenTemplate(duplicatedTemplate);

      console.log(`[TemplateManager] Duplicated template ${templateId} to ${newTemplateId}`);
      return newTemplateId;
    } catch (error) {
      console.error(`[TemplateManager] Error duplicating template ${templateId}:`, error);
      return null;
    }
  }

  /**
   * Gets template statistics
   * @param templateId - Template ID
   * @returns Template statistics
   */
  static getTemplateStats(templateId: string): {
    totalScreens: number;
    totalContainers: number;
    lastUpdated: number;
  } | null {
    try {
      const template = getMultiScreenTemplateById(templateId);
      if (!template) return null;

      let totalContainers = 0;
      let lastUpdated = template.createdAt;

      template.screens.forEach(screen => {
        totalContainers += screen.containers.length;
        if (screen.updatedAt > lastUpdated) {
          lastUpdated = screen.updatedAt;
        }
      });

      return {
        totalScreens: template.screens.length,
        totalContainers,
        lastUpdated,
      };
    } catch (error) {
      console.error(`[TemplateManager] Error getting template stats for ${templateId}:`, error);
      return null;
    }
  }
}
