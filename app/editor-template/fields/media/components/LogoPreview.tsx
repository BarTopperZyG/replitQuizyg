import { useMemo, useState } from 'react';
import {
  COMPONENT_LOGO_PATH,
  LOGO_DEFAULT_ALT_TEXT,
  LOGO_MEDIA_NOT_FOUND_TEXT,
  LOGO_NO_MEDIA_URL_TEXT,
  LOGO_PLACEHOLDER_ICON,
  LOGO_PREVIEW_TITLE_PREFIX,
  LOGO_PREVIEW_TITLE_SEPARATOR,
  LOGO_URL_TRUNCATE_LENGTH,
  LOGO_URL_TRUNCATE_SUFFIX,
  MEDIA_TYPE_CUSTOM,
  MEDIA_TYPE_LOGO,
  VIDEO_UNSUPPORTED_MESSAGE,
} from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import type { JsonField } from '../../../core/types/core-editor.types';
import { MediaRenderMethod } from '../../../core/types/core-editor.types';
import { determineLogoRenderMethod, getLogoContent } from '../../../core/utils/editor.utils';
import { CSS_VALUES, OBJECT_FIT_VALUES } from '../constants/media.constants';
import styles from '../styles/LogoPreview.module.scss';

/**
 * Props interface for the LogoPreview component
 * @interface LogoPreviewProps
 */
interface LogoPreviewProps {
  /** The JSON field data containing logo/media information */
  field: JsonField;
}

/**
 * Logo preview component that renders JSON field data as media content
 *
 * Displays how a JSON field will appear when rendered as an image or video
 * component in the quiz interface. Automatically detects media type, handles
 * loading errors with fallbacks, and provides responsive media display.
 * Supports images, videos, and shows placeholder content for invalid URLs.
 *
 * @component
 * @param {LogoPreviewProps} props - Component props
 * @returns {JSX.Element} Media preview with error handling and responsiveness
 *
 * @example
 * ```tsx
 * // Basic usage with logo field data
 * const logoField = {
 *   path: 'quiz.logo',
 *   value: 'https://example.com/logo.png',
 *   displayName: 'Quiz Logo'
 * };
 *
 * <LogoPreview field={logoField} />
 *
 * // The component automatically:
 * // - Detects image vs video content
 * // - Handles loading errors gracefully
 * // - Shows placeholder for invalid URLs
 * // - Provides responsive media sizing
 * // - Truncates long URLs in tooltips
 * // - Supports accessibility with alt text
 * ```
 */
export function LogoPreview({ field }: LogoPreviewProps) {
  const { isPreviewMode, getLogoStyles } = useFieldAssignment();

  // Get custom logo styles
  const customStyles = getLogoStyles(field.path);
  const [imageError, setImageError] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const logoContent = useMemo(
    () =>
      getLogoContent(
        field.path,
        field.value,
        field.displayName,
        COMPONENT_LOGO_PATH,
        MEDIA_TYPE_LOGO,
        MEDIA_TYPE_CUSTOM,
        LOGO_DEFAULT_ALT_TEXT
      ),
    [field.path, field.value, field.displayName]
  );

  const responsiveStyles = useMemo(
    () => ({
      width: customStyles?.width ? `${customStyles.width}px` : CSS_VALUES.FULL_WIDTH,
      height: customStyles?.height ? `${customStyles.height}px` : CSS_VALUES.FULL_WIDTH,
      minWidth: customStyles?.minWidth ? `${customStyles.minWidth}px` : undefined,
      minHeight: customStyles?.minHeight ? `${customStyles.minHeight}px` : undefined,
      maxWidth: customStyles?.maxWidth ? `${customStyles.maxWidth}px` : undefined,
      maxHeight: customStyles?.maxHeight ? `${customStyles.maxHeight}px` : undefined,
      objectFit:
        (customStyles?.objectFit as
          | typeof OBJECT_FIT_VALUES.CONTAIN
          | typeof OBJECT_FIT_VALUES.COVER
          | typeof OBJECT_FIT_VALUES.FILL
          | typeof OBJECT_FIT_VALUES.NONE
          | typeof OBJECT_FIT_VALUES.SCALE_DOWN
          | undefined) || OBJECT_FIT_VALUES.CONTAIN,
      objectPosition: customStyles?.objectPosition || undefined,
      borderRadius: customStyles?.borderRadius ? `${customStyles.borderRadius}px` : undefined,
      borderWidth: customStyles?.borderWidth ? `${customStyles.borderWidth}px` : undefined,
      borderColor: customStyles?.borderColor || undefined,
      borderStyle: customStyles?.borderStyle || undefined,
      opacity: customStyles?.opacity !== undefined ? customStyles.opacity : undefined,
      filter: customStyles?.filter || undefined,
      boxShadow: customStyles?.boxShadow || undefined,
      transform: customStyles?.transform || undefined,
      backgroundColor:
        customStyles?.backgroundColor === CSS_VALUES.TRANSPARENT
          ? CSS_VALUES.TRANSPARENT
          : customStyles?.backgroundColor || undefined,
      cursor: customStyles?.cursor || undefined,
    }),
    [customStyles]
  );

  const previewTitle = useMemo(() => {
    const baseTitle = `${LOGO_PREVIEW_TITLE_PREFIX}${logoContent.alt}`;
    return logoContent.url
      ? `${baseTitle}${LOGO_PREVIEW_TITLE_SEPARATOR}${logoContent.url}`
      : baseTitle;
  }, [logoContent.alt, logoContent.url]);

  const renderMethod = useMemo(
    () =>
      determineLogoRenderMethod(
        Boolean(logoContent.url),
        logoContent.isVideo,
        logoContent.isImage,
        videoError,
        imageError
      ),
    [logoContent.url, logoContent.isVideo, logoContent.isImage, videoError, imageError]
  );

  const truncatedUrl = useMemo(() => {
    if (!logoContent.url || logoContent.url.length <= LOGO_URL_TRUNCATE_LENGTH) {
      return logoContent.url;
    }
    return `${logoContent.url.substring(0, LOGO_URL_TRUNCATE_LENGTH)}${LOGO_URL_TRUNCATE_SUFFIX}`;
  }, [logoContent.url]);

  const placeholderText = useMemo(
    () => (logoContent.url ? LOGO_MEDIA_NOT_FOUND_TEXT : LOGO_NO_MEDIA_URL_TEXT),
    [logoContent.url]
  );

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
  };

  // Handle video load error
  const handleVideoError = () => {
    setVideoError(true);
  };

  // Render placeholder when no valid media URL
  const renderPlaceholder = () => (
    <div className={styles.placeholder}>
      <div className={styles.placeholderIcon}>{LOGO_PLACEHOLDER_ICON}</div>
      <div className={styles.placeholderText}>{placeholderText}</div>
      {logoContent.url && <div className={styles.placeholderUrl}>{truncatedUrl}</div>}
    </div>
  );

  // Render video element
  const renderVideo = () => (
    <video
      className={styles.video}
      style={responsiveStyles}
      controls
      muted
      loop
      onError={handleVideoError}
      title={isPreviewMode ? undefined : previewTitle}
    >
      <source src={logoContent.url || ''} />
      {VIDEO_UNSUPPORTED_MESSAGE}
    </video>
  );

  // Render image element
  const renderImage = () => (
    <img
      className={styles.image}
      style={responsiveStyles}
      src={logoContent.url || ''}
      alt={logoContent.alt}
      onError={handleImageError}
      title={isPreviewMode ? undefined : previewTitle}
    />
  );

  const renderContent = () => {
    switch (renderMethod) {
      case MediaRenderMethod.VIDEO:
        return renderVideo();
      case MediaRenderMethod.IMAGE:
        return renderImage();
      case MediaRenderMethod.PLACEHOLDER:
      default:
        return renderPlaceholder();
    }
  };

  return (
    <div className={styles.logoPreview} title={isPreviewMode ? undefined : previewTitle}>
      {renderContent()}
    </div>
  );
}
