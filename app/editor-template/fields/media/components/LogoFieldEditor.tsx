import React, { useCallback, useMemo, useRef, useState } from 'react';
import { BlockStack, Button, InlineStack, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import {
  BUTTON_CONFIG,
  ERROR_MESSAGES,
  FILE_TYPES,
  FILE_UPLOAD,
  INPUT_TYPES,
  UI_TEXT,
} from '../constants/media.constants';
import {
  createHiddenInputStyles,
  createPreviewContainerStyles,
  createPreviewImageStyles,
  formatUIText,
  isValidImageUrl,
  processFileToMedia,
  validateFile,
} from '../utils/media.utils';

/**
 * Props interface for LogoFieldEditor component
 */
interface LogoFieldEditorProps {
  /** Current field value (URL or data URL) */
  value: string;
  /** Callback when field value changes */
  onChange: (value: string) => void;
  /** Optional placeholder text */
  placeholder?: string;
  /** Optional help text */
  helpText?: string;
}

/**
 * Logo field editor component with direct image upload capability
 *
 * Provides both URL input and direct image upload functionality for logo fields.
 * Users can either paste image URLs or upload image files directly. When files
 * are uploaded, they're converted to data URLs and set as the field value.
 *
 * @component
 * @param {LogoFieldEditorProps} props - Component props
 * @returns {JSX.Element} Logo field editor with upload capability
 */
export function LogoFieldEditor({
  value,
  onChange,
  placeholder = UI_TEXT.LOGO_PLACEHOLDER,
  helpText = UI_TEXT.LOGO_HELP_TEXT,
}: LogoFieldEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  /**
   * Validates if a file meets image upload requirements
   */
  const validateFileForUpload = useCallback((file: File): string | null => {
    return validateFile(file, false);
  }, []);

  /**
   * Processes an uploaded file and converts it to a data URL
   */
  const processFile = useCallback(
    async (file: File): Promise<void> => {
      const validationError = validateFileForUpload(file);
      if (validationError) {
        setUploadError(validationError);
        return;
      }

      setIsUploading(true);
      setUploadError(null);

      try {
        const media = await processFileToMedia(file);

        if (!media) {
          setUploadError(ERROR_MESSAGES.FAILED_TO_READ);
          return;
        }

        // Set the data URL as the field value
        onChange(media.dataUrl);
      } catch {
        setUploadError(ERROR_MESSAGES.FAILED_TO_PROCESS);
      } finally {
        setIsUploading(false);
      }
    },
    [validateFileForUpload, onChange]
  );

  /**
   * Handles file input change event
   */
  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        processFile(files[0]);
        e.target.value = ''; // Reset input
      }
    },
    [processFile]
  );

  /**
   * Triggers file input dialog
   */
  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  /**
   * Clears the current image value
   */
  const handleClearImage = useCallback(() => {
    onChange('');
    setUploadError(null);
  }, [onChange]);

  /**
   * Check if current value is a valid image URL or data URL
   */
  const isValidImage = useMemo(() => isValidImageUrl(value), [value]);

  return (
    <BlockStack gap={GapSize.MEDIUM}>
      {/* URL Input Field */}
      <TextField
        label=''
        type={INPUT_TYPES.TEXT}
        autoComplete={AUTO_COMPLETE_OFF}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        helpText={helpText}
      />

      {/* Upload Controls */}
      <div>
        <input
          ref={fileInputRef}
          type={INPUT_TYPES.FILE}
          accept={FILE_TYPES.IMAGES}
          onChange={handleFileSelect}
          style={createHiddenInputStyles()}
        />

        <InlineStack gap={GapSize.SMALL}>
          <Button
            variant={BUTTON_CONFIG.VARIANT_SECONDARY}
            size={BUTTON_CONFIG.SIZE_SLIM}
            loading={isUploading}
            onClick={handleUploadClick}
            disabled={isUploading}
          >
            {isUploading ? UI_TEXT.UPLOADING : UI_TEXT.UPLOAD_IMAGE}
          </Button>

          {value && (
            <Button
              variant={BUTTON_CONFIG.VARIANT_PLAIN}
              size={BUTTON_CONFIG.SIZE_SLIM}
              onClick={handleClearImage}
              disabled={isUploading}
            >
              {UI_TEXT.CLEAR}
            </Button>
          )}
        </InlineStack>
      </div>

      {/* Upload Error */}
      {uploadError && (
        <Text variant={TextVariant.BODY_MD} tone='critical' as={HtmlElement.PARAGRAPH}>
          {uploadError}
        </Text>
      )}

      {/* Image Preview */}
      {value && isValidImage && (
        <div style={createPreviewContainerStyles()}>
          <img
            src={value}
            alt={UI_TEXT.LOGO_PREVIEW_ALT}
            style={createPreviewImageStyles()}
            onError={() => setUploadError(ERROR_MESSAGES.FAILED_TO_LOAD_PREVIEW)}
          />
        </div>
      )}

      {/* Upload Instructions */}
      <Text variant={TextVariant.BODY_MD} tone='subdued' as={HtmlElement.PARAGRAPH}>
        {formatUIText(UI_TEXT.UPLOAD_INSTRUCTIONS, FILE_UPLOAD.MAX_SIZE_MB)}
      </Text>
    </BlockStack>
  );
}
