/**
 * Question Renderer Types
 *
 * Comprehensive type definitions for question renderer components.
 * These types provide better type safety and IntelliSense support
 * across all question renderer components.
 *
 * @module QuestionRendererTypes
 */

import type { JsonField } from '../../../core/types/core-editor.types';
import { QuestionType } from '../constants/question-types.constants';
import type { QuestionFieldStyles } from './question-styles.types';

/**
 * Base props interface that all question renderers share
 */
export interface BaseQuestionRendererProps {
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
}

/**
 * Props for text-based question renderers (text, email, password, etc.)
 */
export interface TextQuestionRendererProps extends BaseQuestionRendererProps {
  /** Input value change handler */
  onValueChange?: (value: string) => void;
  /** Input validation handler */
  onValidate?: (value: string) => boolean;
  /** The detected question type from the router */
  detectedQuestionType?: QuestionType;
}

/**
 * Props for number question renderers
 */
export interface NumberQuestionRendererProps extends BaseQuestionRendererProps {
  /** Input value change handler */
  onValueChange?: (value: number | null) => void;
  /** Input validation handler */
  onValidate?: (value: number | null) => boolean;
}

/**
 * Props for selection-based question renderers (dropdown, radio, autocomplete)
 */
export interface SelectionQuestionRendererProps extends BaseQuestionRendererProps {
  /** Selection value change handler */
  onValueChange?: (value: string) => void;
  /** Selection validation handler */
  onValidate?: (value: string) => boolean;
}

/**
 * Props for multi-input question renderers
 */
export interface MultiInputQuestionRendererProps extends BaseQuestionRendererProps {
  /** Values change handler (receives object with all field values) */
  onValueChange?: (values: Record<string, string>) => void;
  /** Validation handler */
  onValidate?: (values: Record<string, string>) => boolean;
}

/**
 * Props for question router component
 */
export interface QuestionRouterProps extends BaseQuestionRendererProps {
  /** Input value change handler (generic string) */
  onValueChange?: (value: string) => void;
  /** Input validation handler (generic string) */
  onValidate?: (value: string) => boolean;
}

/**
 * Field definition for multi-input questions
 */
export interface FieldDefinition {
  position: number;
  id: string;
  type: string;
  label: string;
  data_token: string;
  required: boolean;
  placeholder?: string;
  options?: string[];
  validation?: FieldValidationRules;
}

/**
 * Validation rules for field definitions
 */
export interface FieldValidationRules {
  min_length?: number;
  max_length?: number;
  min_value?: number;
  max_value?: number;
  pattern?: string;
  custom_message?: string;
}

/**
 * Structured field value object that can be found in JsonField.value
 */
export interface FieldValueObject {
  question?: string;
  title?: string;
  message?: string;
  placeholder?: string;
  defaultValue?: string | number;
  default_value?: string | number;
  options?: string[];
  min_value?: number;
  max_value?: number;
  step?: number;
  type?: string;
  fields?: FieldDefinition[];
  required?: boolean;
}

/**
 * Extracted and normalized question data
 */
export interface NormalizedQuestionData {
  questionText: string;
  placeholder: string;
  defaultValue: string | number | null;
  options: string[];
  minValue?: number;
  maxValue?: number;
  step?: number;
  required: boolean;
  type: QuestionType;
  fields?: FieldDefinition[];
}

/**
 * Question validation context
 */
export interface QuestionValidationContext {
  isRequired: boolean;
  questionType: QuestionType;
  constraints?: {
    minLength?: number;
    maxLength?: number;
    minValue?: number;
    maxValue?: number;
    pattern?: RegExp;
  };
  options?: string[];
  allowCustomValues?: boolean;
}

/**
 * Question render context for styling and theming
 */
export interface QuestionRenderContext {
  containerHeight: number;
  isPreview: boolean;
  themeStyles?: {
    fontFamily?: string;
    textColor?: string;
    backgroundColor?: string;
    primaryColor?: string;
    fontWeight?: string;
  };
  questionStyles?: QuestionFieldStyles | null;
}

/**
 * Event handlers for question interactions
 */
export interface QuestionEventHandlers<T = string> {
  onValueChange?: (value: T) => void;
  onValidate?: (value: T) => boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onKeyDown?: (event: React.KeyboardEvent) => void;
  onKeyUp?: (event: React.KeyboardEvent) => void;
}

/**
 * Question component state
 */
export interface QuestionComponentState<T = string> {
  value: T;
  isValid: boolean;
  isDirty: boolean;
  isFocused: boolean;
  errorMessage?: string;
  validationInfo?: string;
}

/**
 * Question renderer configuration
 */
export interface QuestionRendererConfig {
  /** Whether to show validation info */
  showValidationInfo?: boolean;
  /** Whether to show help text */
  showHelpText?: boolean;
  /** Whether to show error messages */
  showErrorMessages?: boolean;
  /** Whether to auto-validate on change */
  autoValidate?: boolean;
  /** Debounce delay for auto-validation (ms) */
  validationDelay?: number;
  /** Whether to focus input on mount */
  autoFocus?: boolean;
}

/**
 * Question renderer factory function type
 */
export type QuestionRendererFactory<
  P extends BaseQuestionRendererProps = BaseQuestionRendererProps,
> = (props: P) => JSX.Element;

/**
 * Question renderer registry type
 */
export type QuestionRendererRegistry = {
  [K in QuestionType]?: QuestionRendererFactory;
};

/**
 * Question type detection result
 */
export interface QuestionTypeDetectionResult {
  type: QuestionType;
  confidence: number;
  source: 'explicit' | 'displayName' | 'path' | 'content' | 'fallback';
  metadata?: {
    detectedFrom?: string;
    alternatives?: QuestionType[];
  };
}

/**
 * Question accessibility properties
 */
export interface QuestionAccessibilityProps {
  /** ARIA label for the question */
  ariaLabel?: string;
  /** ARIA description for the question */
  ariaDescription?: string;
  /** Whether the question is required for accessibility */
  ariaRequired?: boolean;
  /** ARIA invalid state */
  ariaInvalid?: boolean;
  /** ID of error message element */
  ariaErrorMessage?: string;
  /** Tab index for keyboard navigation */
  tabIndex?: number;
}

/**
 * Question analytics tracking properties
 */
export interface QuestionAnalyticsProps {
  /** Track question interactions */
  trackInteractions?: boolean;
  /** Track validation events */
  trackValidation?: boolean;
  /** Track completion time */
  trackTiming?: boolean;
  /** Custom analytics metadata */
  analyticsMetadata?: Record<string, unknown>;
}

/**
 * Complete question renderer props with all optional enhancements
 */
export interface EnhancedQuestionRendererProps extends BaseQuestionRendererProps {
  /** Event handlers */
  eventHandlers?: QuestionEventHandlers;
  /** Renderer configuration */
  config?: QuestionRendererConfig;
  /** Accessibility properties */
  accessibility?: QuestionAccessibilityProps;
  /** Analytics properties */
  analytics?: QuestionAnalyticsProps;
  /** Custom CSS classes */
  className?: string;
  /** Custom data attributes */
  dataAttributes?: Record<string, string>;
  /** Ref for the main container element */
  containerRef?: React.RefObject<HTMLDivElement>;
  /** Ref for the input element */
  inputRef?: React.RefObject<HTMLInputElement>;
}
