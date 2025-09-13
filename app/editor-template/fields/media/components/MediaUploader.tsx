import React, { useCallback, useMemo, useRef, useState } from 'react';
import { BlockStack, Button, InlineStack, Text } from '~/components';
import { GapSize, HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import type { JsonField } from '../../../core/types/core-editor.types';
import { DraggableJsonField } from '../../shared/components/DraggableJsonField';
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
  createRelativeContainerStyles,
  createRemoveButtonStyles,
  formatUIText,
  getFileCountText,
  processFileToMedia,
  validateFile,
  type UploadedMedia,
} from '../utils/media.utils';

/**
 * Props interface for MediaUploader component
 */
interface MediaUploaderProps {
  /** Optional CSS class name for styling */
  className?: string;
}

/**
 * Media uploader component for images and videos in the editor sidebar
 *
 * Allows users to upload image and video files directly in the sidebar,
 * converts them to data URLs, and creates draggable fields that can be
 * assigned to containers. Supports drag-and-drop and click-to-upload.
 *
 * @component
 * @param {MediaUploaderProps} props - Component props
 * @returns {JSX.Element} Media upload interface with draggable fields
 */
export function MediaUploader({ className = '' }: MediaUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedMedia, setUploadedMedia] = useState<UploadedMedia[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  /**
   * Validates if a file meets media upload requirements
   */
  const validateFileForUpload = useCallback((file: File): string | null => {
    return validateFile(file, true);
  }, []);

  /**
   * Processes an uploaded file and converts it to a data URL
   */
  const processFile = useCallback(
    async (file: File): Promise<UploadedMedia | null> => {
      const validationError = validateFileForUpload(file);
      if (validationError) {
        setUploadError(validationError);
        return null;
      }

      try {
        const media = await processFileToMedia(file);
        if (!media) {
          setUploadError(ERROR_MESSAGES.GENERIC_READ_FAILURE);
          return null;
        }
        return media;
      } catch {
        setUploadError(ERROR_MESSAGES.GENERIC_PROCESS_FAILURE);
        return null;
      }
    },
    [validateFileForUpload]
  );

  /**
   * Handles file selection from input or drag-and-drop
   */
  const handleFiles = useCallback(
    async (files: FileList) => {
      if (files.length === 0) return;

      setIsUploading(true);
      setUploadError(null);

      try {
        // Process all files (though we'll typically get one at a time)
        const processedFiles: UploadedMedia[] = [];

        for (let i = 0; i < files.length; i++) {
          const processedFile = await processFile(files[i]);
          if (processedFile) {
            processedFiles.push(processedFile);
          }
        }

        if (processedFiles.length > 0) {
          setUploadedMedia(prev => [...prev, ...processedFiles]);
        }
      } finally {
        setIsUploading(false);
      }
    },
    [processFile]
  );

  /**
   * Handles file input change event
   */
  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files) {
        handleFiles(files);
        e.target.value = ''; // Reset input
      }
    },
    [handleFiles]
  );

  /**
   * Triggers file input dialog
   */
  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  /**
   * Removes an uploaded media file
   */
  const removeMedia = useCallback((id: string) => {
    setUploadedMedia(prev => prev.filter(media => media.id !== id));
  }, []);

  /**
   * Convert uploaded media to draggable JSON fields
   */
  const mediaFields: JsonField[] = useMemo(() => {
    return uploadedMedia.map(media => ({
      path: `media.${media.id}`,
      value: media.dataUrl,
      displayName: media.name,
    }));
  }, [uploadedMedia]);

  return (
    <BlockStack gap={GapSize.LARGE}>
      {/* Upload Section */}
      <BlockStack gap={GapSize.MEDIUM}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {UI_TEXT.UPLOAD_MEDIA}
        </Text>

        <div className={className}>
          <input
            ref={fileInputRef}
            type={INPUT_TYPES.FILE}
            accept={FILE_TYPES.ALL_MEDIA}
            onChange={handleFileSelect}
            style={createHiddenInputStyles()}
            multiple
          />

          <Button
            variant={BUTTON_CONFIG.VARIANT_PRIMARY}
            loading={isUploading}
            onClick={handleUploadClick}
            disabled={isUploading}
          >
            {isUploading ? UI_TEXT.UPLOADING : UI_TEXT.CHOOSE_FILES}
          </Button>
        </div>

        {uploadError && (
          <Text variant={TextVariant.BODY_MD} tone='critical' as={HtmlElement.PARAGRAPH}>
            {uploadError}
          </Text>
        )}

        <Text variant={TextVariant.BODY_MD} tone='subdued' as={HtmlElement.PARAGRAPH}>
          {formatUIText(UI_TEXT.MEDIA_UPLOAD_INSTRUCTIONS, FILE_UPLOAD.MAX_SIZE_MB)}
        </Text>
      </BlockStack>

      {/* Uploaded Media Fields */}
      {mediaFields.length > 0 && (
        <BlockStack gap={GapSize.MEDIUM}>
          <InlineStack gap={GapSize.SMALL} align='space-between'>
            <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
              {UI_TEXT.MEDIA_FILES}
            </Text>
            <Text variant={TextVariant.BODY_MD} tone='subdued' as={HtmlElement.PARAGRAPH}>
              {mediaFields.length}
              {getFileCountText(mediaFields.length)}
            </Text>
          </InlineStack>

          <BlockStack gap={GapSize.SMALL}>
            {mediaFields.map((field, index) => {
              const media = uploadedMedia[index];
              return (
                <div key={field.path} style={createRelativeContainerStyles()}>
                  <DraggableJsonField field={field} onDragStart={() => {}} onDragEnd={() => {}} />
                  <div
                    style={createRemoveButtonStyles()}
                    onClick={() => removeMedia(media.id)}
                    title={UI_TEXT.REMOVE_MEDIA}
                  >
                    ×
                  </div>
                </div>
              );
            })}
          </BlockStack>
        </BlockStack>
      )}
    </BlockStack>
  );
}
