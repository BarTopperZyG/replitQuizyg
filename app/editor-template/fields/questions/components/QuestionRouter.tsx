import { useMemo } from 'react';
import {
  EMAIL_FIELD_KEYWORDS,
  NUMBER_FIELD_KEYWORDS,
  PASSWORD_FIELD_KEYWORDS,
  PHONE_FIELD_KEYWORDS,
  RADIO_FIELD_KEYWORDS,
  SELECT_FIELD_KEYWORDS,
} from '../../../core/constants/field-detection-keywords.constants';
import type { JsonField } from '../../../core/types/core-editor.types';
import { DEFAULT_QUESTION_TYPE, QuestionType } from '../constants/question-types.constants';
import type { QuestionFieldStyles } from '../types/question-styles.types';
import { AutocompleteQuestionRenderer } from './AutocompleteQuestionRenderer';
import { DropdownQuestionRenderer } from './DropdownQuestionRenderer';
import { MultiInputQuestionRenderer } from './MultiInputQuestionRenderer';
import { NumberQuestionRenderer } from './NumberQuestionRenderer';
import { RadioQuestionRenderer } from './RadioQuestionRenderer';
import { TextQuestionRenderer } from './TextQuestionRenderer';

/**
 * Question Router Props Interface
 * @interface QuestionRouterProps
 */
interface QuestionRouterProps {
  /** The JSON field data containing question information */
  field: JsonField;
  /** Container height for responsive sizing */
  containerHeight: number;
  /** Custom question styles */
  questionStyles?: QuestionFieldStyles | null;
  /** Whether the field is in preview mode */
  isPreview?: boolean;
  /** Whether the field is required */
  isRequired?: boolean;
  /** Custom validation error message */
  errorMessage?: string;
  /** Custom help text */
  helpText?: string;
  /** Input value change handler */
  onValueChange?: (value: string) => void;
  /** Input validation handler */
  onValidate?: (value: string) => boolean;
}

/**
 * Helper function to check if a path matches any keywords from a list
 */
function pathMatchesKeywords(path: string, keywords: readonly string[]): boolean {
  const lowerPath = path.toLowerCase();
  return keywords.some(keyword => lowerPath.includes(keyword));
}

/**
 * Extract question type from field data
 * This function attempts to determine the question type from various sources:
 * - field.value.type if it's an object with type property
 * - displayName (if it contains "Type: TEXT")
 * - path analysis
 */
function extractQuestionType(field: JsonField): QuestionType {
  /**
   * Method 1: Check if field value is an object with type property
   */
  if (field.value && typeof field.value === 'object') {
    const valueObj = field.value as { type?: string };
    if (valueObj.type && typeof valueObj.type === 'string') {
      const extractedType = valueObj.type.toUpperCase() as keyof typeof QuestionType;
      if (QuestionType[extractedType]) {
        return QuestionType[extractedType];
      }
    }
  }

  /**
   * Method 2: Check if displayName contains type information
   */
  if (typeof field.displayName === 'string') {
    const displayName = field.displayName.toUpperCase();
    if (displayName.includes('TYPE:')) {
      const typeMatch = displayName.match(/TYPE:\s*(\w+)/);
      if (typeMatch && typeMatch[1]) {
        const extractedType = typeMatch[1] as keyof typeof QuestionType;
        if (QuestionType[extractedType]) {
          return QuestionType[extractedType];
        }
      }
    }
  }

  /**
   * Method 3: Analyze field path for type hints
   */
  if (field.path) {
    if (pathMatchesKeywords(field.path, EMAIL_FIELD_KEYWORDS)) {
      return QuestionType.EMAIL;
    }
    if (pathMatchesKeywords(field.path, NUMBER_FIELD_KEYWORDS)) {
      return QuestionType.NUMBER;
    }
    if (pathMatchesKeywords(field.path, PHONE_FIELD_KEYWORDS)) {
      return QuestionType.PHONE;
    }
    if (pathMatchesKeywords(field.path, PASSWORD_FIELD_KEYWORDS)) {
      return QuestionType.PASSWORD;
    }
    if (pathMatchesKeywords(field.path, RADIO_FIELD_KEYWORDS)) {
      return QuestionType.RADIO;
    }
    if (pathMatchesKeywords(field.path, SELECT_FIELD_KEYWORDS)) {
      return QuestionType.SELECT;
    }
  }

  /**
   * Default to TEXT type if no specific type could be determined
   */
  return DEFAULT_QUESTION_TYPE;
}

/**
 * Question Router component - routes questions to appropriate renderers
 *
 * This component acts as a central router that analyzes question data and
 * delegates rendering to the appropriate specialized question renderer based
 * on the detected question type. It supports automatic type detection from
 * multiple sources and provides a clean separation of concerns.
 *
 * @component
 * @param {QuestionRouterProps} props - Component props
 * @returns {JSX.Element} The appropriate question renderer for the detected type
 *
 * @example
 * ```tsx
 * // The router will automatically detect and render the correct component
 * <QuestionRouter
 *   field={{
 *     path: 'user.age',
 *     value: { type: 'NUMBER', question: 'How old are you?', min_value: 0, max_value: 120 },
 *     displayName: 'Age Question'
 *   }}
 *   containerHeight={150}
 *   isPreview={true}
 * />
 * ```
 */
export function QuestionRouter({
  field,
  containerHeight,
  questionStyles = null,
  isPreview = false,
  isRequired = false,
  errorMessage,
  helpText,
  onValueChange,
  onValidate,
}: QuestionRouterProps) {
  // Extract the question type
  const questionType = useMemo(() => extractQuestionType(field), [field]);

  // Route to the appropriate renderer based on type
  switch (questionType) {
    case QuestionType.NUMBER:
      return (
        <NumberQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={value => onValueChange?.(value?.toString() || '')}
          onValidate={value => onValidate?.(value?.toString() || '') || true}
        />
      );

    case QuestionType.DROPDOWN:
    case QuestionType.SELECT:
      return (
        <DropdownQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={onValueChange}
          onValidate={value => onValidate?.(value) || true}
        />
      );

    case QuestionType.AUTOCOMPLETE:
      return (
        <AutocompleteQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={onValueChange}
          onValidate={value => onValidate?.(value) || true}
        />
      );

    case QuestionType.RADIO:
      return (
        <RadioQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={onValueChange}
          onValidate={value => onValidate?.(value) || true}
        />
      );

    case QuestionType.MULTI_INPUT:
      return (
        <MultiInputQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={values => onValueChange?.(JSON.stringify(values))}
          onValidate={values => onValidate?.(JSON.stringify(values)) || true}
        />
      );

    case QuestionType.TEXT:
    case QuestionType.EMAIL:
    case QuestionType.PHONE:
    case QuestionType.TEL:
    case QuestionType.PASSWORD:
    case QuestionType.TEXTAREA:
    case QuestionType.URL:
    default:
      // For now, all text-based types use TextQuestionRenderer
      // TODO: Create specialized renderers for EMAIL, PHONE, etc.
      return (
        <TextQuestionRenderer
          field={field}
          containerHeight={containerHeight}
          questionStyles={questionStyles}
          isPreview={isPreview}
          isRequired={isRequired}
          errorMessage={errorMessage}
          helpText={helpText}
          onValueChange={onValueChange}
          onValidate={onValidate}
          // Pass the detected type to TextQuestionRenderer for proper input type
          detectedQuestionType={questionType}
        />
      );
  }
}

// Export the main router as UniversalQuestionRenderer for backward compatibility
export const UniversalQuestionRenderer = QuestionRouter;

// Export types for use in other components
export type { QuestionRouterProps };
