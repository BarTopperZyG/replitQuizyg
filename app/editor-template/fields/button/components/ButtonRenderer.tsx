import { ComponentType } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import { getButtonContent } from '../../../core/utils/editor.utils';
import { UI_TEXT } from '../constants/button-renderer.constants';
import styles from '../styles/ButtonRenderer.module.scss';
import { generateButtonStyles } from '../utils/button-styling.utils';

/**
 * Props interface for the ButtonPreview component
 * @interface ButtonPreviewProps
 */
interface ButtonPreviewProps {
  /** The JSON field data containing button information */
  field: JsonField;
  /** The width of the container in pixels for responsive styling */
  containerWidth: number;
  /** The height of the container in pixels for responsive styling */
  containerHeight: number;
}

/**
 * Button preview component that renders JSON field data as an interactive button
 *
 * Displays how a JSON field will appear when rendered as a button component
 * in the quiz interface. Automatically determines button type (continue, back,
 * or custom) based on the field path and applies appropriate styling. Features
 * responsive font sizing based on container dimensions.
 *
 * @component
 * @param {ButtonPreviewProps} props - Component props
 * @returns {JSX.Element} Styled button preview with responsive design
 *
 * @example
 * ```tsx
 * // Basic usage with JSON field data
 * const buttonField = {
 *   path: 'quiz.continueButton',
 *   value: 'Continue',
 *   displayName: 'Continue Button'
 * };
 *
 * <ButtonPreview
 *   field={buttonField}
 *   containerWidth={150}
 *   containerHeight={40}
 * />
 *
 * // The component automatically:
 * // - Determines button type from field path
 * // - Applies responsive font sizing
 * // - Shows appropriate styling for button type
 * // - Displays field value as button text
 * // - Provides accessibility with title attribute
 * ```
 */
export function ButtonPreview({ field, containerWidth, containerHeight }: ButtonPreviewProps) {
  const { isPreviewMode, getButtonStyles, themeStyles } = useFieldAssignment();

  const customStyles = getButtonStyles(field.path);

  const buttonContent = getButtonContent(field.path, field.value, field.displayName, {
    [ComponentType.CONTINUE_BUTTON]: styles.continueButton,
    [ComponentType.BACK_BUTTON]: styles.backButton,
    [ComponentType.CUSTOM_BUTTON]: styles.customButton,
  });

  const buttonStyles = generateButtonStyles(
    containerWidth,
    containerHeight,
    customStyles,
    themeStyles
  );

  return (
    <button
      className={`${styles.buttonPreview} ${buttonContent.className}`}
      style={buttonStyles}
      disabled={!isPreviewMode}
      title={isPreviewMode ? undefined : `${UI_TEXT.PREVIEW_PREFIX}${buttonContent.text}`}
      onClick={isPreviewMode ? () => {} : undefined}
    >
      {buttonContent.text}
    </button>
  );
}
