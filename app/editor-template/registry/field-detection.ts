/**
 * Auto-detection logic for field types
 *
 * Provides intelligent field type detection based on field paths, display names,
 * and values to automatically determine the most appropriate renderer for JSON fields.
 */

import type { JsonField } from '../core/types/core-editor.types';
import type { FieldType } from './field-types';

/**
 * Detects the most appropriate field type based on JsonField data
 *
 * Uses a hierarchical detection strategy:
 * 1. Check for interactive question fields (objects with question/placeholder properties)
 * 2. Analyze display name patterns for component hints
 * 3. Check path patterns for structural clues
 * 4. Default to text rendering if no specific patterns match
 *
 * @param field - The JSON field to analyze for type detection
 * @returns Detected field type or null if no type can be determined
 *
 * @example
 * ```typescript
 * const emailField = {
 *   path: 'user.email',
 *   displayName: 'Email Address',
 *   value: { question: 'Enter your email', placeholder: 'user@example.com' }
 * };
 * const type = detectFieldType(emailField); // Returns 'EMAIL_QUESTION'
 * ```
 */
export function detectFieldType(field: JsonField): FieldType | null {
  const { path, displayName, value } = field;

  // Check for question fields first (interactive)
  if (
    typeof value === 'object' &&
    value !== null &&
    ('question' in value || 'placeholder' in value || 'defaultValue' in value)
  ) {
    if (displayName?.includes('email') || path?.includes('email')) {
      return 'EMAIL_QUESTION';
    }
    if (displayName?.includes('phone') || path?.includes('phone')) {
      return 'PHONE_QUESTION';
    }
    if (displayName?.includes('number') || path?.includes('number')) {
      return 'NUMBER_QUESTION';
    }
    return 'TEXT_QUESTION';
  }

  // Check by display name patterns
  if (displayName) {
    const lowerName = displayName.toLowerCase();

    // Button fields
    if (lowerName.includes('button') || lowerName.includes('btn')) {
      return 'BUTTON';
    }

    // Progress fields
    if (lowerName.includes('progress')) {
      if (lowerName.includes('percentage') || lowerName.includes('%')) {
        return 'PROGRESS_PERCENTAGE';
      }
      return 'PROGRESS_BAR';
    }

    // Media fields
    if (lowerName.includes('logo') || lowerName.includes('image') || lowerName.includes('media')) {
      return 'MEDIA';
    }

    // Title vs regular text
    if (lowerName.includes('title') || lowerName.includes('heading')) {
      return 'TITLE';
    }

    // Input fields
    if (lowerName.includes('input') || lowerName.includes('field')) {
      return 'INPUT';
    }
  }

  // Check by path patterns
  if (path) {
    const lowerPath = path.toLowerCase();

    if (lowerPath.includes('button')) {
      return 'BUTTON';
    }
    if (lowerPath.includes('progress')) {
      return 'PROGRESS_BAR';
    }
    if (lowerPath.includes('logo') || lowerPath.includes('image')) {
      return 'MEDIA';
    }
    if (lowerPath.includes('title')) {
      return 'TITLE';
    }
  }

  // Default to text if no specific pattern found
  return 'TEXT';
}

/**
 * Determines if a field represents an interactive question component
 *
 * Question fields are interactive components that collect user input,
 * such as text inputs, dropdowns, radio buttons, or number fields.
 *
 * @param field - The JSON field to check
 * @returns True if the field is a question type that collects user input
 *
 * @example
 * ```typescript
 * const textField = { path: 'user.name', value: { question: 'Your name?' } };
 * const isQuestion = isQuestionField(textField); // Returns true
 * ```
 */
export function isQuestionField(field: JsonField): boolean {
  const type = detectFieldType(field);
  return type?.includes('_QUESTION') || false;
}

/**
 * Determines if a field represents an interactive component
 *
 * Interactive fields are components that users can click, type in, or otherwise
 * interact with, including questions, buttons, and input fields.
 *
 * @param field - The JSON field to check
 * @returns True if the field supports user interaction
 *
 * @example
 * ```typescript
 * const buttonField = { path: 'actions.continue', displayName: 'Continue Button' };
 * const isInteractive = isInteractiveField(buttonField); // Returns true
 * ```
 */
export function isInteractiveField(field: JsonField): boolean {
  return isQuestionField(field) || detectFieldType(field) === 'BUTTON';
}
