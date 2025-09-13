import React, { useRef } from 'react';
import { Button, Card, Text } from '../../components';
import {
  ACCEPTED_FILE_TYPES,
  BUTTON_VARIANT_PRIMARY,
  CSS_CLASS_FILE_UPLOAD_AREA,
  CSS_CLASS_SUFFIX_BUTTON_CONTAINER,
  CSS_CLASS_SUFFIX_CONTENT,
  CSS_CLASS_SUFFIX_DROP_ZONE,
  CSS_CLASS_SUFFIX_DROP_ZONE_DRAG_OVER,
  CSS_CLASS_SUFFIX_DROP_ZONE_LOADING,
  CSS_CLASS_SUFFIX_FILE_INFO,
  CSS_CLASS_SUFFIX_INPUT,
  CSS_CLASS_SUFFIX_PROMPT,
  EMPTY_FILE_LIST_LENGTH,
  FILE_INPUT_ARIA_LABEL,
  FILE_INPUT_FIELD_ARIA_LABEL,
  FILE_INPUT_RESET_VALUE,
  FILE_SIZE_LABEL_PREFIX,
  FILE_SIZE_UNIT_MB,
  HTML_ELEMENT_H3,
  HTML_ELEMENT_P,
  INPUT_TYPE_FILE,
  MAX_FILE_SIZE_MB,
  NO_FILE_SELECTED_MESSAGE,
  ROLE_REGION,
  TEST_ID_UPLOAD_BUTTON,
  TEXT_TONE_SUBDUED,
  TEXT_VARIANT_BODY_MD,
  TEXT_VARIANT_BODY_SM,
  TEXT_VARIANT_HEADING_MD,
  UPLOAD_BUTTON_TEXT_IDLE,
  UPLOAD_BUTTON_TEXT_LOADING,
  UPLOAD_PROMPT_MESSAGE,
  UPLOAD_SECTION_TITLE,
} from '../constants/dashboard.constants';
import { useDragAndDrop } from '../hooks/useDragAndDrop';
import type { FileUploaderProps } from '../types/dashboard.types';
import { combineClassNames } from '../utils/dashboard.utils';

/**
 * File uploader component with drag-and-drop functionality for JSON files
 *
 * Provides a comprehensive file upload interface featuring:
 * - Drag-and-drop zone for intuitive file selection
 * - Traditional file input with click-to-upload
 * - Visual feedback for drag states and loading
 * - File validation and error handling
 * - Accessibility support with proper ARIA labels
 * - Size limitations and file type restrictions
 *
 * The component integrates with the useDragAndDrop hook for seamless
 * drag-and-drop functionality and provides clear user feedback throughout
 * the upload process.
 *
 * @component
 * @param {FileUploaderProps} props - The component props
 * @returns {JSX.Element} A file upload interface with drag-and-drop support
 *
 * @example
 * ```tsx
 * <FileUploader
 *   onFileUpload={(files) => handleUpload(files)}
 *   onError={(error) => setErrorMessage(error)}
 *   isLoading={uploading}
 *   className="custom-uploader"
 * />
 * ```
 */
export const FileUploader: React.FC<FileUploaderProps> = ({
  onFileUpload,
  onError,
  isLoading = false,
  className = '',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Processes selected files and validates them
   * @param {FileList} files - The files to process
   */
  const handleFiles = (files: FileList) => {
    if (files.length === EMPTY_FILE_LIST_LENGTH) {
      onError(NO_FILE_SELECTED_MESSAGE);
      return;
    }
    onFileUpload(files);
  };

  const { isDragOver, dragHandlers } = useDragAndDrop(handleFiles);

  /**
   * Handles file selection from the input element
   * @param {React.ChangeEvent<HTMLInputElement>} e - The change event
   */
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleFiles(files);
      e.target.value = FILE_INPUT_RESET_VALUE;
    }
  };

  /**
   * Triggers the file input dialog when upload button is clicked
   */
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const dropZoneClass = combineClassNames(
    `${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_DROP_ZONE}`,
    isDragOver && `${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_DROP_ZONE_DRAG_OVER}`,
    isLoading && `${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_DROP_ZONE_LOADING}`,
    className
  );

  return (
    <Card>
      <div
        {...dragHandlers}
        className={dropZoneClass}
        role={ROLE_REGION}
        aria-label={FILE_INPUT_ARIA_LABEL}
      >
        <input
          ref={fileInputRef}
          type={INPUT_TYPE_FILE}
          accept={ACCEPTED_FILE_TYPES}
          onChange={handleFileSelect}
          className={`${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_INPUT}`}
          aria-label={FILE_INPUT_FIELD_ARIA_LABEL}
        />

        <div className={`${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_CONTENT}`}>
          <Text variant={TEXT_VARIANT_HEADING_MD} as={HTML_ELEMENT_H3}>
            {UPLOAD_SECTION_TITLE}
          </Text>

          <div className={`${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_PROMPT}`}>
            <Text variant={TEXT_VARIANT_BODY_MD} tone={TEXT_TONE_SUBDUED} as={HTML_ELEMENT_P}>
              {UPLOAD_PROMPT_MESSAGE}
            </Text>
          </div>

          <div className={`${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_BUTTON_CONTAINER}`}>
            <Button
              variant={BUTTON_VARIANT_PRIMARY}
              loading={isLoading}
              onClick={handleUploadClick}
              data-testid={TEST_ID_UPLOAD_BUTTON}
              data-variant={BUTTON_VARIANT_PRIMARY}
              data-loading={isLoading.toString()}
            >
              {isLoading ? UPLOAD_BUTTON_TEXT_LOADING : UPLOAD_BUTTON_TEXT_IDLE}
            </Button>
          </div>

          <div className={`${CSS_CLASS_FILE_UPLOAD_AREA}${CSS_CLASS_SUFFIX_FILE_INFO}`}>
            <Text variant={TEXT_VARIANT_BODY_SM} tone={TEXT_TONE_SUBDUED} as={HTML_ELEMENT_P}>
              {FILE_SIZE_LABEL_PREFIX}
              {MAX_FILE_SIZE_MB}
              {FILE_SIZE_UNIT_MB}
            </Text>
          </div>
        </div>
      </div>
    </Card>
  );
};
