import { useMemo } from 'react';
import {
  QUESTION_PREVIEW_CONTAINER_CLASS,
  QUESTION_PREVIEW_INPUT_CLASS,
  QUESTION_PREVIEW_LABEL_CLASS,
  TYPE_STRING,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import { QuestionType } from '../constants/question-types.constants';
import { HtmlInputType } from '../../shared/constants/html-input-types.constants';
import {
  EMAIL_FIELD_KEYWORDS,
  NUMBER_FIELD_KEYWORDS,
  PHONE_FIELD_KEYWORDS,
  PASSWORD_FIELD_KEYWORDS,
  URL_FIELD_KEYWORDS,
  DATE_FIELD_KEYWORDS,
  FILE_FIELD_KEYWORDS,
  RADIO_FIELD_KEYWORDS,
  CHECKBOX_FIELD_KEYWORDS,
  SELECT_FIELD_KEYWORDS,
  TEXTAREA_FIELD_KEYWORDS,
} from '../../../core/constants/field-detection-keywords.constants';
import styles from '../styles/QuestionRenderer.module.scss';

/**
 * Props interface for the QuestionPreview component
 * @interface QuestionPreviewProps
 */
interface QuestionPreviewProps {
  /** The JSON field containing question data */
  field: JsonField;
  /** Container width for responsive sizing */
  containerWidth: number;
  /** Container height for responsive sizing */
  containerHeight: number;
}

// QuestionType enum imported from constants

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
 * - displayName (if it contains "Type: TEXT")
 * - field.value if it's an object with type property
 * - path analysis
 */
function extractQuestionType(field: JsonField): QuestionType {
  // Method 1: Check if displayName contains type information
  if (typeof field.displayName === TYPE_STRING) {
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

  // Method 2: Check if field value is an object with type property
  if (field.value && typeof field.value === 'object' && 'type' in field.value) {
    const valueObj = field.value as { type?: string };
    if (valueObj.type && typeof valueObj.type === TYPE_STRING) {
      const extractedType = valueObj.type.toUpperCase() as keyof typeof QuestionType;
      if (QuestionType[extractedType]) {
        return QuestionType[extractedType];
      }
    }
  }

  // Method 3: Analyze field path for type hints
  if (field.path) {
    if (pathMatchesKeywords(field.path, EMAIL_FIELD_KEYWORDS)) return QuestionType.EMAIL;
    if (pathMatchesKeywords(field.path, NUMBER_FIELD_KEYWORDS)) return QuestionType.NUMBER;
    if (pathMatchesKeywords(field.path, RADIO_FIELD_KEYWORDS)) return QuestionType.RADIO;
    if (pathMatchesKeywords(field.path, CHECKBOX_FIELD_KEYWORDS)) return QuestionType.CHECKBOX;
    if (pathMatchesKeywords(field.path, SELECT_FIELD_KEYWORDS)) return QuestionType.SELECT;
    if (pathMatchesKeywords(field.path, TEXTAREA_FIELD_KEYWORDS)) return QuestionType.TEXTAREA;
    if (pathMatchesKeywords(field.path, DATE_FIELD_KEYWORDS)) return QuestionType.DATE;
    if (pathMatchesKeywords(field.path, URL_FIELD_KEYWORDS)) return QuestionType.URL;
    if (pathMatchesKeywords(field.path, PHONE_FIELD_KEYWORDS)) return QuestionType.TEL;
    if (pathMatchesKeywords(field.path, PASSWORD_FIELD_KEYWORDS)) return QuestionType.PASSWORD;
    if (pathMatchesKeywords(field.path, FILE_FIELD_KEYWORDS)) return QuestionType.FILE;
  }

  // Default to TEXT type
  return QuestionType.TEXT;
}

/**
 * Get question text from field
 */
function getQuestionText(field: JsonField): string {
  // If field value is a string, use it as question text
  if (typeof field.value === TYPE_STRING) {
    return field.value as string;
  }

  // If field value is an object with question property
  if (field.value && typeof field.value === 'object' && 'question' in field.value) {
    const valueObj = field.value as { question?: string };
    if (valueObj.question && typeof valueObj.question === TYPE_STRING) {
      return valueObj.question;
    }
  }

  // Fallback to displayName
  return field.displayName || 'Question';
}

/**
 * Question preview component that renders interactive questions based on type
 *
 * Renders different question types (TEXT, NUMBER, EMAIL, RADIO, etc.) as interactive
 * form elements in preview mode. Supports responsive sizing and theme customization.
 * The question type is extracted from the field's displayName, value object, or path.
 *
 * @component
 * @param {QuestionPreviewProps} props - Component props
 * @returns {JSX.Element} Interactive question preview based on type
 *
 * @example
 * ```tsx
 * // Basic TEXT question
 * <QuestionPreview
 *   field={{
 *     path: 'question1',
 *     displayName: 'Name (Type: TEXT)',
 *     value: 'What is your name?'
 *   }}
 *   containerWidth={300}
 *   containerHeight={150}
 * />
 *
 * // EMAIL question
 * <QuestionPreview
 *   field={{
 *     path: 'question2',
 *     displayName: 'Email (Type: EMAIL)',
 *     value: 'What is your email address?'
 *   }}
 *   containerWidth={300}
 *   containerHeight={150}
 * />
 * ```
 */
export function QuestionPreview({ field, containerHeight }: QuestionPreviewProps) {
  const { themeStyles, isPreviewMode } = useFieldAssignment();

  const questionType = useMemo(() => {
    const detectedType = extractQuestionType(field);
    return detectedType;
  }, [field.path, field.displayName, field.value]);
  const questionText = useMemo(() => getQuestionText(field), [field.value, field.displayName]);

  // Calculate responsive styles based on container size
  const containerStyles = useMemo(() => {
    const baseStyles = {
      fontFamily: themeStyles?.fontFamily,
      fontSize: containerHeight < 60 ? '12px' : containerHeight < 100 ? '14px' : '16px',
      color: themeStyles?.textColor,
    };

    return baseStyles;
  }, [containerHeight, themeStyles]);

  // Render different input types based on question type
  const renderQuestionInput = () => {
    const inputStyles = {
      fontFamily: themeStyles?.fontFamily,
      fontSize: containerStyles.fontSize,
      color: themeStyles?.textColor,
      backgroundColor: themeStyles?.backgroundColor,
    };

    switch (questionType) {
      case QuestionType.TEXT:
        return (
          <input
            type={HtmlInputType.TEXT}
            className={styles.questionInput}
            placeholder='Enter your answer...'
            style={inputStyles}
            disabled={!isPreviewMode}
          />
        );

      case QuestionType.NUMBER:
        return (
          <input
            type={HtmlInputType.NUMBER}
            className={styles.questionInput}
            placeholder='Enter a number...'
            style={inputStyles}
            disabled={!isPreviewMode}
          />
        );

      case QuestionType.EMAIL:
        return (
          <input
            type={HtmlInputType.EMAIL}
            className={styles.questionInput}
            placeholder='Enter your email...'
            style={inputStyles}
            disabled={!isPreviewMode}
          />
        );

      case QuestionType.TEXTAREA:
        return (
          <textarea
            className={styles.questionTextarea}
            placeholder='Enter your detailed answer...'
            style={inputStyles}
            rows={3}
            disabled={!isPreviewMode}
          />
        );

      case QuestionType.RADIO:
        return (
          <div className={styles.radioGroup}>
            <label className={styles.radioOption}>
              <input
                type={HtmlInputType.RADIO}
                name={`question_${field.path}`}
                disabled={!isPreviewMode}
              />
              <span style={{ fontSize: containerStyles.fontSize, color: themeStyles?.textColor }}>
                Option 1
              </span>
            </label>
            <label className={styles.radioOption}>
              <input
                type={HtmlInputType.RADIO}
                name={`question_${field.path}`}
                disabled={!isPreviewMode}
              />
              <span style={{ fontSize: containerStyles.fontSize, color: themeStyles?.textColor }}>
                Option 2
              </span>
            </label>
            <label className={styles.radioOption}>
              <input
                type={HtmlInputType.RADIO}
                name={`question_${field.path}`}
                disabled={!isPreviewMode}
              />
              <span style={{ fontSize: containerStyles.fontSize, color: themeStyles?.textColor }}>
                Option 3
              </span>
            </label>
          </div>
        );

      default:
        // Default to TEXT input for unknown types
        return (
          <input
            type={HtmlInputType.TEXT}
            className={styles.questionInput}
            placeholder='Enter your answer...'
            style={inputStyles}
            disabled={!isPreviewMode}
          />
        );
    }
  };

  return (
    <div
      className={`${styles.questionPreviewContainer} ${QUESTION_PREVIEW_CONTAINER_CLASS}`}
      style={containerStyles}
    >
      {/* Question Label */}
      <label
        className={`${styles.questionLabel} ${QUESTION_PREVIEW_LABEL_CLASS}`}
        style={{
          fontFamily: themeStyles?.fontFamily,
          fontWeight: themeStyles?.fontWeight || 'bold',
          color: themeStyles?.textColor,
          fontSize: containerHeight < 80 ? '12px' : '14px',
        }}
      >
        {questionText}
      </label>

      {/* Question Input/Control */}
      <div className={`${styles.questionInputContainer} ${QUESTION_PREVIEW_INPUT_CLASS}`}>
        {renderQuestionInput()}
      </div>

      {/* Debug info in non-preview mode */}
      {!isPreviewMode && (
        <div className={styles.debugInfo} style={{ opacity: 0.6 }}>
          Type: {questionType}
        </div>
      )}
    </div>
  );
}
