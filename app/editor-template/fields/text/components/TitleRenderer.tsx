import { useMemo } from 'react';
import {
  TITLE_PREVIEW_TITLE_PREFIX,
  TITLE_PREVIEW_TITLE_SEPARATOR,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import styles from '../styles/TitleRenderer.module.scss';
import type { JsonField } from '../../../core/types/core-editor.types';

/**
 * Props interface for the TitlePreview component
 * @interface TitlePreviewProps
 */
interface TitlePreviewProps {
  /** The JSON field data containing title information */
  field: JsonField;
  /** The width of the container in pixels for responsive styling */
  containerWidth: number;
  /** The height of the container in pixels for responsive styling */
  containerHeight: number;
}

/**
 * Title preview component that renders JSON field data as floating title text
 *
 * Displays how a JSON field will appear when rendered as a title or heading
 * in the quiz interface. Shows the field value as prominent floating text without any
 * container background, with enhanced typography for title elements. Features
 * responsive font sizing and bold styling appropriate for headings.
 *
 * @component
 * @param {TitlePreviewProps} props - Component props
 * @returns {JSX.Element} Floating title preview with responsive design
 *
 * @example
 * ```tsx
 * // Basic usage with title field data
 * const titleField = {
 *   path: 'quiz.title',
 *   value: 'Welcome to Our Quiz',
 *   displayName: 'Quiz Title'
 * };
 *
 * <TitlePreview
 *   field={titleField}
 *   containerWidth={400}
 *   containerHeight={60}
 * />
 *
 * // The component automatically:
 * // - Renders title with appropriate typography
 * // - Uses bold font weight for prominence
 * // - Applies larger responsive font sizing
 * // - Shows floating text without background
 * // - Handles empty titles gracefully
 * ```
 */
export function TitlePreview({ field, containerWidth, containerHeight }: TitlePreviewProps) {
  const { getFieldStyles, isPreviewMode, themeStyles } = useFieldAssignment();

  const titleContent = useMemo(() => {
    if (field.value === null || field.value === undefined) {
      return '';
    }
    return String(field.value);
  }, [field.value]);

  const defaultFontSize = useMemo(() => {
    // Calculate responsive font size for titles (larger than regular text)
    const minDimension = Math.min(containerWidth, containerHeight);

    if (minDimension < 40) return 12;
    if (minDimension < 60) return 16;
    if (minDimension < 80) return 20;
    if (minDimension < 120) return 24;
    if (minDimension < 160) return 28;
    if (minDimension < 200) return 32;
    return 36;
  }, [containerWidth, containerHeight]);

  // Get custom styles for this field
  const customStyles = getFieldStyles(field.path);

  // Merge theme styles, responsive styles, and custom styles
  const mergedStyles = useMemo(() => {
    const baseStyles: React.CSSProperties = {
      width: '100%',
      height: '100%',
      fontSize: customStyles?.fontSize ? `${customStyles.fontSize}px` : `${defaultFontSize}px`,
      fontWeight: 'bold', // Default bold for titles
      // Ensure text alignment works properly within container bounds
      display: 'flex',
      alignItems: 'center',
      justifyContent:
        customStyles?.textAlign === 'left'
          ? 'flex-start'
          : customStyles?.textAlign === 'right'
            ? 'flex-end'
            : customStyles?.textAlign === 'justify'
              ? 'stretch'
              : 'center',
      textAlign: customStyles?.textAlign || 'center',
    };

    // Apply theme styles as defaults
    const themeDefaults: React.CSSProperties = {
      fontFamily: themeStyles?.fontFamily || 'system-ui, -apple-system, sans-serif',
      color: themeStyles?.textColor || '#000000',
      backgroundColor: themeStyles?.backgroundColor || 'transparent',
      fontWeight: themeStyles?.fontWeight || 'bold', // Keep bold default for titles, but allow theme override
      borderRadius: themeStyles?.borderRadius ? `${themeStyles.borderRadius}` : undefined,
    };

    const finalStyles: React.CSSProperties = {
      ...baseStyles,
      ...themeDefaults,
    };

    // Apply custom styles on top of theme defaults
    if (customStyles) {
      return {
        ...finalStyles,
        fontFamily: customStyles.fontFamily || finalStyles.fontFamily,
        fontWeight: customStyles.fontWeight || 'bold', // Keep bold default unless overridden
        fontStyle: customStyles.fontStyle,
        lineHeight: customStyles.lineHeight,
        letterSpacing: customStyles.letterSpacing ? `${customStyles.letterSpacing}px` : undefined,
        color: customStyles.color || finalStyles.color,
        textTransform: customStyles.textTransform as React.CSSProperties['textTransform'],
        textDecoration: customStyles.textDecoration,
        backgroundColor:
          customStyles.backgroundColor !== undefined
            ? customStyles.backgroundColor === 'transparent'
              ? 'transparent'
              : customStyles.backgroundColor
            : finalStyles.backgroundColor,
        paddingTop: customStyles.paddingTop ? `${customStyles.paddingTop}px` : undefined,
        paddingRight: customStyles.paddingRight ? `${customStyles.paddingRight}px` : undefined,
        paddingBottom: customStyles.paddingBottom ? `${customStyles.paddingBottom}px` : undefined,
        paddingLeft: customStyles.paddingLeft ? `${customStyles.paddingLeft}px` : undefined,
        borderRadius: customStyles.borderRadius
          ? `${customStyles.borderRadius}px`
          : finalStyles.borderRadius,
        textShadow: customStyles.textShadow,
        boxShadow: customStyles.boxShadow,
        opacity: customStyles.opacity,
      };
    }

    return finalStyles;
  }, [customStyles, defaultFontSize, themeStyles]);

  const previewTitle = useMemo(
    () =>
      `${TITLE_PREVIEW_TITLE_PREFIX}${field.displayName}${TITLE_PREVIEW_TITLE_SEPARATOR}${titleContent}`,
    [field.displayName, titleContent]
  );

  // Don't render anything if there's no title content
  if (!titleContent.trim()) {
    return (
      <div
        className={styles.emptyTitlePreview}
        style={mergedStyles}
        title={isPreviewMode ? undefined : `${field.displayName} (empty)`}
      >
        <span className={styles.emptyText}>No title</span>
      </div>
    );
  }

  return (
    <div
      className={styles.titlePreview}
      style={mergedStyles}
      title={isPreviewMode ? undefined : previewTitle}
    >
      {titleContent}
    </div>
  );
}
