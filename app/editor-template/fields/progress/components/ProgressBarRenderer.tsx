import { useMemo } from 'react';
import { getUploadedJsonFromStorage } from '../../../../utils/localStorage.utils';
import {
  COMPONENT_PROGRESS_BAR_PATH,
  COMPONENT_PROGRESS_PERCENTAGE_PATH,
  PROGRESS_DEFAULT_LABEL,
  PROGRESS_FONT_SIZE_EXTRA_LARGE,
  PROGRESS_FONT_SIZE_LARGE,
  PROGRESS_FONT_SIZE_MEDIUM,
  PROGRESS_FONT_SIZE_SMALL,
  PROGRESS_HEIGHT_LARGE_THRESHOLD,
  PROGRESS_HEIGHT_MEDIUM_THRESHOLD,
  PROGRESS_HEIGHT_SMALL_THRESHOLD,
  PROGRESS_LABEL_MIN_HEIGHT,
  PROGRESS_MAX_VALUE,
  PROGRESS_MIN_VALUE,
  PROGRESS_PERCENTAGE_MIN_WIDTH,
  PROGRESS_PERCENTAGE_SUFFIX,
  PROGRESS_TITLE_PREFIX,
  PROGRESS_TITLE_SEPARATOR,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import { ProgressBarColor, ProgressBarType } from '../../../core/types/core-editor.types';
import { getProgressBarContent } from '../../../core/utils/editor.utils';
import styles from '../styles/ProgressRenderer.module.scss';
import {
  createContainerStyles,
  createLabelStyles,
  createPercentageOnlyStyles,
  createPercentageStyles,
  createProgressBarStyles,
  createProgressContainerStyles,
  filterUndefinedStyles,
} from '../utils/progress.utils';

/**
 * Props interface for the ProgressBarPreview component
 * @interface ProgressBarPreviewProps
 */
interface ProgressBarPreviewProps {
  /** The JSON field data containing progress information */
  field: JsonField;
  /** The width of the container in pixels for responsive styling */
  containerWidth: number;
  /** The height of the container in pixels for responsive styling */
  containerHeight: number;
}

/**
 * Progress bar preview component that renders JSON field data as an animated progress indicator
 *
 * Displays how a JSON field will appear when rendered as a progress bar component
 * in the quiz interface. Automatically determines progress type (bar, percentage, or
 * custom) based on the field path and applies appropriate styling and colors.
 * Features responsive design, animation support, and dynamic font sizing.
 *
 * @component
 * @param {ProgressBarPreviewProps} props - Component props
 * @returns {JSX.Element} Animated progress bar preview with responsive design
 *
 * @example
 * ```tsx
 * // Basic usage with progress field data
 * const progressField = {
 *   path: 'quiz.progress',
 *   value: 75,
 *   displayName: 'Quiz Progress'
 * };
 *
 * <ProgressBarPreview
 *   field={progressField}
 *   containerWidth={200}
 *   containerHeight={30}
 * />
 *
 * // The component automatically:
 * // - Determines progress type from field path
 * // - Calculates percentage values (0-100%)
 * // - Applies responsive font sizing
 * // - Shows animated progress bar fill
 * // - Displays labels and percentages conditionally
 * // - Applies primary or success color schemes
 * ```
 */
export function ProgressBarPreview({
  field,
  containerWidth,
  containerHeight,
}: ProgressBarPreviewProps) {
  const {
    getProgressBarStyles,
    isPreviewMode,
    assignments,
    themeStyles,
    currentScreenIndex,
    totalScreens,
  } = useFieldAssignment();

  // For percentage fields, find the related progress bar field to get the actual progress value
  const getRelatedProgressValue = useMemo(() => {
    const isPercentageField =
      field.path.toLowerCase().includes('percentage') ||
      field.path.toLowerCase().includes('percent');

    if (isPercentageField) {
      // Look for a related progress bar field in the same container or with similar path
      const progressBarField = assignments.find(assignment => {
        const assignmentPath = assignment.fieldPath.toLowerCase();
        return (
          assignmentPath.includes('progress') &&
          !assignmentPath.includes('percentage') &&
          !assignmentPath.includes('percent') &&
          (assignmentPath.includes('bar') || assignmentPath.includes('progress'))
        );
      });

      if (progressBarField) {
        // Use the progress bar's value for the percentage display
        return typeof progressBarField.fieldValue === 'number'
          ? progressBarField.fieldValue
          : parseFloat(String(progressBarField.fieldValue)) || 0;
      }
    }

    // Default to the field's own value
    return typeof field.value === 'number' ? field.value : parseFloat(String(field.value)) || 0;
  }, [field.path, field.value, assignments]);

  const progressContent = useMemo(() => {
    // Get uploaded JSON data and current screen info for enhanced progress calculation
    const uploadedJsonData = getUploadedJsonFromStorage();

    return getProgressBarContent(
      field.path,
      getRelatedProgressValue, // Use the related progress value
      field.displayName,
      COMPONENT_PROGRESS_BAR_PATH,
      COMPONENT_PROGRESS_PERCENTAGE_PATH,
      ProgressBarType.PROGRESS_BAR,
      ProgressBarType.PROGRESS_PERCENTAGE,
      ProgressBarType.CUSTOM,
      PROGRESS_DEFAULT_LABEL,
      ProgressBarColor.PRIMARY,
      ProgressBarColor.SUCCESS,
      PROGRESS_MIN_VALUE,
      PROGRESS_MAX_VALUE,
      uploadedJsonData?.content, // Pass JSON data for question calculation
      currentScreenIndex, // Pass current screen index
      totalScreens // Pass total screens
    );
  }, [field.path, getRelatedProgressValue, field.displayName, currentScreenIndex, totalScreens]);

  // Get custom styles from context
  const customStyles = getProgressBarStyles(field.path);

  const fontSize = useMemo(() => {
    if (containerHeight < PROGRESS_HEIGHT_SMALL_THRESHOLD) return PROGRESS_FONT_SIZE_SMALL;
    if (containerHeight < PROGRESS_HEIGHT_MEDIUM_THRESHOLD) return PROGRESS_FONT_SIZE_MEDIUM;
    if (containerHeight < PROGRESS_HEIGHT_LARGE_THRESHOLD) return PROGRESS_FONT_SIZE_LARGE;
    return PROGRESS_FONT_SIZE_EXTRA_LARGE;
  }, [containerHeight]);

  // Merge theme styles, responsive styles, and custom styles
  const containerStyles = useMemo(
    () =>
      createContainerStyles(customStyles || {}, themeStyles as Record<string, unknown>, fontSize),
    [fontSize, customStyles, themeStyles]
  );

  // Label styles
  const labelStyles = useMemo(
    () => createLabelStyles(customStyles || {}, themeStyles as Record<string, unknown>),
    [customStyles, themeStyles]
  );

  // Progress container styles
  const progressContainerStyles = useMemo(
    () => createProgressContainerStyles(customStyles || {}, themeStyles as Record<string, unknown>),
    [customStyles, themeStyles]
  );

  // Progress bar filling styles with gradient support
  // NOTE: Border radius is applied to match the track container for consistent appearance
  const progressBarStyles = useMemo(
    () => createProgressBarStyles(customStyles || {}, themeStyles as Record<string, unknown>),
    [customStyles, themeStyles]
  );

  // Percentage text styles with full customization
  const percentageStyles = useMemo(
    () => createPercentageStyles(customStyles || {}, themeStyles as Record<string, unknown>),
    [customStyles, themeStyles]
  );

  const progressTitle = useMemo(
    () =>
      `${PROGRESS_TITLE_PREFIX}${progressContent.label}${PROGRESS_TITLE_SEPARATOR}${progressContent.percentage}${PROGRESS_PERCENTAGE_SUFFIX}`,
    [progressContent.label, progressContent.percentage]
  );

  const colorClassName = useMemo(
    () => (progressContent.color === ProgressBarColor.SUCCESS ? styles.success : styles.primary),
    [progressContent.color]
  );

  const containerClassName = useMemo(
    () => `${styles.progressBarPreview} ${colorClassName}`,
    [colorClassName]
  );

  const showLabel =
    Boolean(progressContent.label) &&
    containerHeight > PROGRESS_LABEL_MIN_HEIGHT &&
    customStyles?.labelPosition !== 'none' &&
    !isPreviewMode;
  const showPercentage =
    (customStyles?.showPercentage ?? progressContent.showPercentage) &&
    containerWidth > PROGRESS_PERCENTAGE_MIN_WIDTH;

  const progressBarClassName = useMemo(
    () =>
      `${styles.progressBar} ${(customStyles?.animated ?? progressContent.animated) ? styles.animated : ''}`,
    [progressContent.animated, customStyles?.animated]
  );

  const finalProgressBarStyle = useMemo(
    () => ({
      width: `${progressContent.percentage}${PROGRESS_PERCENTAGE_SUFFIX}`,
      ...progressBarStyles,
    }),
    [progressContent.percentage, progressBarStyles]
  );

  const finalContainerStyles = useMemo(
    () => ({
      ...containerStyles,
      // Remove any undefined values to avoid React warnings
      ...filterUndefinedStyles(containerStyles),
    }),
    [containerStyles]
  );

  // Check if this is a percentage-only field (should not render visual progress bar)
  const isPercentageOnly = progressContent.type === ProgressBarType.PROGRESS_PERCENTAGE;

  if (isPercentageOnly) {
    // Render only the percentage text for percentage-only fields
    return (
      <div
        className={containerClassName}
        style={{
          ...finalContainerStyles,
          ...createPercentageOnlyStyles(
            customStyles || {},
            themeStyles as Record<string, unknown>,
            fontSize
          ),
        }}
        title={isPreviewMode ? undefined : progressTitle}
      >
        {progressContent.percentage}
        {PROGRESS_PERCENTAGE_SUFFIX}
      </div>
    );
  }

  // Render full progress bar for progress-bar and custom types
  return (
    <div
      className={containerClassName}
      style={finalContainerStyles}
      title={isPreviewMode ? undefined : progressTitle}
    >
      {/* Progress Bar Label */}
      {showLabel && customStyles?.labelPosition !== 'bottom' && (
        <div className={styles.label} style={labelStyles}>
          {progressContent.label}
        </div>
      )}

      {/* Progress Bar Container */}
      <div className={styles.progressContainer} style={progressContainerStyles}>
        <div className={progressBarClassName} style={finalProgressBarStyle}>
          {/* Progress Bar Fill */}
        </div>

        {/* Percentage Text */}
        {showPercentage && (
          <div className={styles.percentageText} style={percentageStyles}>
            {progressContent.percentage}
            {PROGRESS_PERCENTAGE_SUFFIX}
          </div>
        )}
      </div>

      {/* Bottom Label */}
      {showLabel && customStyles?.labelPosition === 'bottom' && (
        <div className={styles.label} style={labelStyles}>
          {progressContent.label}
        </div>
      )}
    </div>
  );
}
