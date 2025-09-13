import { useMemo } from 'react';
import {
  TEXT_PREVIEW_TITLE_PREFIX,
  TEXT_PREVIEW_TITLE_SEPARATOR,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import { calculateResponsiveFontSize } from '../../shared/utils/responsive-sizing.utils';
import styles from '../styles/TextRenderer.module.scss';
import type { JsonField } from '../../../core/types/core-editor.types';

/**
 * Props interface for the TextPreview component
 * @interface TextPreviewProps
 */
interface TextPreviewProps {
  /** The JSON field data containing text information */
  field: JsonField;
  /** The width of the container in pixels for responsive styling */
  containerWidth: number;
  /** The height of the container in pixels for responsive styling */
  containerHeight: number;
}

/**
 * Text preview component that renders JSON field data as floating text
 *
 * Displays how a JSON field will appear when rendered as pure text content
 * in the quiz interface. Shows the field value as floating text without any
 * container background, making it perfect for titles, subtitles, and messages.
 * Features responsive font sizing based on container dimensions.
 *
 * @component
 * @param {TextPreviewProps} props - Component props
 * @returns {JSX.Element} Floating text preview with responsive design
 *
 * @example
 * ```tsx
 * // Basic usage with text field data
 * const textField = {
 *   path: 'quiz.title',
 *   value: 'Welcome to the Quiz',
 *   displayName: 'Quiz Title'
 * };
 *
 * <TextPreview
 *   field={textField}
 *   containerWidth={300}
 *   containerHeight={50}
 * />
 *
 * // The component automatically:
 * // - Renders text value without background container
 * // - Applies responsive font sizing
 * // - Shows floating text that fills the container
 * // - Handles empty or null values gracefully
 * // - Provides accessibility with title attribute
 * ```
 */
export function TextPreview({ field, containerWidth, containerHeight }: TextPreviewProps) {
  const { getFieldStyles, isPreviewMode, themeStyles } = useFieldAssignment();

  const textContent = useMemo(() => {
    if (field.value === null || field.value === undefined) {
      return '';
    }
    return String(field.value);
  }, [field.value]);

  const defaultFontSize = useMemo(() => {
    return calculateResponsiveFontSize(containerWidth, containerHeight, 'text');
  }, [containerWidth, containerHeight]);

  // Get custom styles for this field
  const customStyles = getFieldStyles(field.path);

  // Merge theme styles, responsive styles, and custom styles
  const mergedStyles = useMemo(() => {
    const baseStyles: React.CSSProperties = {
      width: '100%',
      height: '100%',
      fontSize: customStyles?.fontSize ? `${customStyles.fontSize}px` : `${defaultFontSize}px`,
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
      fontWeight: themeStyles?.fontWeight || '400',
      borderRadius: themeStyles?.borderRadius ? `${themeStyles.borderRadius}` : undefined,
    };

    // Apply custom styles on top of theme defaults
    const finalStyles: React.CSSProperties = {
      ...baseStyles,
      ...themeDefaults,
    };

    // Override with custom styles if they exist
    if (customStyles) {
      return {
        ...finalStyles,
        fontFamily: customStyles.fontFamily || finalStyles.fontFamily,
        fontWeight: customStyles.fontWeight || finalStyles.fontWeight,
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
      `${TEXT_PREVIEW_TITLE_PREFIX}${field.displayName}${TEXT_PREVIEW_TITLE_SEPARATOR}${textContent}`,
    [field.displayName, textContent]
  );

  // Don't render anything if there's no text content
  if (!textContent.trim()) {
    return (
      <div
        className={styles.emptyTextPreview}
        style={mergedStyles}
        title={isPreviewMode ? undefined : `${field.displayName} (empty)`}
      >
        <span className={styles.emptyText}>No text</span>
      </div>
    );
  }

  return (
    <div
      className={styles.textPreview}
      style={mergedStyles}
      title={isPreviewMode ? undefined : previewTitle}
    >
      {textContent}
    </div>
  );
}
