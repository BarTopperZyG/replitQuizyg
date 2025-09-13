import React, { useMemo, useState } from 'react';
import {
  INPUT_PLACEHOLDER_DEFAULT,
  INPUT_PREVIEW_TITLE_PREFIX,
  INPUT_PREVIEW_TITLE_SEPARATOR,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import animationStyles from '../../../core/styles/animations.module.scss';
import type { JsonField } from '../../../core/types/core-editor.types';
import { useValidationAnimation } from '../../../core/utils/animation.utils';
import { getValidationClassNames, useFieldValidation } from '../../../core/utils/validation.utils';
import { VALIDATION_SETTINGS } from '../constants/input-renderer.constants';
import styles from '../styles/InputRenderer.module.scss';
import {
  createContainerStyles,
  determineInputType,
  generateInputStyles,
  getValidationRulesForInputType,
} from '../utils/input-styling.utils';
/**
 * Props interface for the InputPreview component.
 * @interface InputPreviewProps
 */
interface InputPreviewProps {
  /** The JSON field data containing input information */
  field: JsonField;
  /** The width of the container in pixels for responsive styling */
  containerWidth: number;
  /** The height of the container in pixels for responsive styling */
  containerHeight: number;
}

/**
 * Input preview component that renders JSON field data as form input element with validation and styling.
 *
 * Displays how a JSON field will appear when rendered as an input field
 * in the quiz interface. Shows the field as a styled input with placeholder
 * text, appropriate sizing, and form-like appearance. Handles different
 * input types and provides visual feedback for form elements.
 *
 * @component
 * @param {InputPreviewProps} props - Component props
 * @returns {JSX.Element} Form input preview with responsive design
 *
 * @example
 * ```tsx
 * // Basic usage with input field data
 * const inputField = {
 *   path: 'quiz.userInput',
 *   value: 'Enter your name',
 *   displayName: 'User Name Input'
 * };
 *
 * <InputPreview
 *   field={inputField}
 *   containerWidth={300}
 *   containerHeight={40}
 * />
 *
 * // The component automatically:
 * // - Renders as form input with border and styling
 * // - Shows placeholder text from field value
 * // - Applies responsive sizing
 * // - Handles different input types (text, email, etc.)
 * // - Provides disabled state for preview
 * ```
 */
export function InputPreview({ field, containerWidth, containerHeight }: InputPreviewProps) {
  const { getInputStyles, isPreviewMode, themeStyles } = useFieldAssignment();
  const [inputValue, setInputValue] = useState(String(field.value || ''));

  const customStyles = getInputStyles(field.path);

  const inputContent = useMemo(() => {
    if (field.value === null || field.value === undefined) {
      return '';
    }
    return String(field.value);
  }, [field.value]);

  const placeholderText = useMemo(() => {
    return inputContent.trim() || INPUT_PLACEHOLDER_DEFAULT;
  }, [inputContent]);

  const inputType = useMemo(() => determineInputType(field.path), [field.path]);

  const validationRules = useMemo(() => getValidationRulesForInputType(inputType), [inputType]);

  const { setValue, validationResult, hasBeenTouched, isValid, errors, handleBlur } =
    useFieldValidation(inputValue, validationRules, {
      validateOnChange: true,
      validateOnBlur: true,
      debounceMs: VALIDATION_SETTINGS.DEBOUNCE_DELAY_MS,
    });

  const { triggerValidation, getValidationClass } = useValidationAnimation();

  const containerStyles = useMemo(() => createContainerStyles(), []);

  const inputStyles = useMemo(
    () => generateInputStyles(customStyles, themeStyles, containerWidth, containerHeight),
    [customStyles, themeStyles, containerWidth, containerHeight]
  );

  const previewTitle = useMemo(
    () =>
      `${INPUT_PREVIEW_TITLE_PREFIX}${field.displayName}${INPUT_PREVIEW_TITLE_SEPARATOR}${inputType}`,
    [field.displayName, inputType]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    setValue(newValue);
  };

  React.useEffect(() => {
    if (hasBeenTouched) {
      triggerValidation(isValid);
    }
  }, [isValid, hasBeenTouched, triggerValidation]);

  const validationClasses = getValidationClassNames(validationResult, hasBeenTouched);

  return (
    <div
      className={`${styles.inputPreviewContainer} ${validationClasses}`}
      style={containerStyles}
      title={isPreviewMode ? undefined : previewTitle}
    >
      <input
        type={inputType}
        placeholder={placeholderText}
        value={isPreviewMode ? inputValue : placeholderText}
        onChange={handleInputChange}
        onBlur={handleBlur}
        className={`${styles.inputPreview} ${getValidationClass()} ${animationStyles.fieldFocus}`}
        style={inputStyles}
        disabled={!isPreviewMode}
        readOnly={!isPreviewMode}
      />

      {/* Show validation errors */}
      {isPreviewMode && hasBeenTouched && errors.length > 0 && (
        <div className={`${styles.errorMessages} ${animationStyles.fieldEnter}`}>
          {errors.map((error, index) => (
            <div key={index} className={styles.errorMessage}>
              {error}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
