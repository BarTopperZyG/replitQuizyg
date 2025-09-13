/**
 * Media Utility Functions
 *
 * Contains utility functions for:
 * - File validation and processing
 * - Image URL validation
 * - Style generation for media components
 * - Error message formatting
 * - ID generation
 */

import type { FileReaderResult } from '../../../../utils/fileReader.utils';
import { readFileAsDataURL } from '../../../../utils/fileReader.utils';
import {
  COLORS,
  CSS_VALUES,
  DIMENSIONS,
  ERROR_MESSAGES,
  FILE_EXTENSIONS,
  FILE_UPLOAD,
  ID_GENERATION,
  MEDIA_TYPE_PREFIXES,
  UI_TEXT,
} from '../constants/media.constants';

/**
 * Interface for uploaded media file state
 */
export interface UploadedMedia {
  id: string;
  name: string;
  dataUrl: string;
  type: string;
  size: number;
}

/**
 * Validates if a file meets upload requirements
 * @param file - The file to validate
 * @param allowVideo - Whether to allow video files (default: false)
 * @returns Error message if invalid, null if valid
 */
export function validateFile(file: File, allowVideo: boolean = false): string | null {
  // Check file size
  if (file.size > FILE_UPLOAD.MAX_SIZE_BYTES) {
    return formatErrorMessage(ERROR_MESSAGES.FILE_TOO_LARGE, FILE_UPLOAD.MAX_SIZE_MB);
  }

  // Check file type
  const isImage = file.type.startsWith(MEDIA_TYPE_PREFIXES.IMAGE);
  const isVideo = file.type.startsWith(MEDIA_TYPE_PREFIXES.VIDEO);

  if (!isImage && (!allowVideo || !isVideo)) {
    return allowVideo ? ERROR_MESSAGES.INVALID_MEDIA : ERROR_MESSAGES.INVALID_IMAGE;
  }

  return null;
}

/**
 * Processes an uploaded file and converts it to a data URL
 * @param file - The file to process
 * @returns Promise resolving to UploadedMedia or null if failed
 */
export async function processFileToMedia(file: File): Promise<UploadedMedia | null> {
  try {
    const result: FileReaderResult = await readFileAsDataURL(file);

    if (!result.success || !result.content) {
      return null;
    }

    return {
      id: generateMediaId(),
      name: file.name,
      dataUrl: result.content,
      type: file.type,
      size: file.size,
    };
  } catch {
    return null;
  }
}

/**
 * Generates a unique media ID
 * @returns Unique media identifier
 */
export function generateMediaId(): string {
  const timestamp = Date.now();
  const random = Math.random()
    .toString(ID_GENERATION.RANDOM_STRING_RADIX)
    .substr(ID_GENERATION.RANDOM_STRING_START, ID_GENERATION.RANDOM_STRING_LENGTH);
  return `${ID_GENERATION.MEDIA_PREFIX}${timestamp}_${random}`;
}

/**
 * Checks if a value is a valid image URL or data URL
 * @param value - The URL value to check
 * @returns True if valid image URL, false otherwise
 */
export function isValidImageUrl(value: string): boolean {
  if (!value) return false;

  // Check if it's a data URL
  if (value.startsWith(MEDIA_TYPE_PREFIXES.DATA_IMAGE)) return true;

  // Check if it's a URL with image extension
  try {
    const url = new URL(value);
    return FILE_EXTENSIONS.IMAGE_PATTERN.test(url.pathname);
  } catch {
    // If URL constructor fails, check for image extensions anyway
    return FILE_EXTENSIONS.IMAGE_PATTERN.test(value);
  }
}

/**
 * Creates preview container styles
 * @returns CSS properties for preview container
 */
export function createPreviewContainerStyles(): React.CSSProperties {
  return {
    maxWidth: `${DIMENSIONS.PREVIEW_MAX_WIDTH}px`,
    maxHeight: `${DIMENSIONS.PREVIEW_MAX_HEIGHT}px`,
    border: `${CSS_VALUES.BORDER_SOLID} ${COLORS.PREVIEW_BORDER}`,
    borderRadius: `${DIMENSIONS.PREVIEW_BORDER_RADIUS}px`,
    padding: `${DIMENSIONS.PREVIEW_PADDING}px`,
    backgroundColor: COLORS.PREVIEW_BACKGROUND,
  };
}

/**
 * Creates preview image styles
 * @returns CSS properties for preview image
 */
export function createPreviewImageStyles(): React.CSSProperties {
  return {
    width: CSS_VALUES.FULL_WIDTH,
    height: CSS_VALUES.AUTO_HEIGHT,
    maxHeight: `${DIMENSIONS.PREVIEW_IMAGE_MAX_HEIGHT}px`,
    objectFit: CSS_VALUES.OBJECT_FIT_CONTAIN,
    borderRadius: `${DIMENSIONS.PREVIEW_IMAGE_BORDER_RADIUS}px`,
  };
}

/**
 * Creates remove button styles
 * @returns CSS properties for remove button
 */
export function createRemoveButtonStyles(): React.CSSProperties {
  return {
    position: CSS_VALUES.POSITION_ABSOLUTE,
    top: `${DIMENSIONS.REMOVE_BUTTON_OFFSET}px`,
    right: `${DIMENSIONS.REMOVE_BUTTON_OFFSET}px`,
    background: COLORS.REMOVE_BUTTON_BACKGROUND,
    border: `${CSS_VALUES.BORDER_SOLID} ${COLORS.REMOVE_BUTTON_BORDER}`,
    borderRadius: CSS_VALUES.BORDER_RADIUS_CIRCLE,
    width: `${DIMENSIONS.REMOVE_BUTTON_SIZE}px`,
    height: `${DIMENSIONS.REMOVE_BUTTON_SIZE}px`,
    display: CSS_VALUES.DISPLAY_FLEX,
    alignItems: CSS_VALUES.ALIGN_CENTER,
    justifyContent: CSS_VALUES.ALIGN_CENTER,
    cursor: CSS_VALUES.CURSOR_POINTER,
    fontSize: `${DIMENSIONS.REMOVE_BUTTON_FONT_SIZE}px`,
    color: COLORS.REMOVE_BUTTON_TEXT,
  };
}

/**
 * Creates hidden file input styles
 * @returns CSS properties for hidden file input
 */
export function createHiddenInputStyles(): React.CSSProperties {
  return {
    display: CSS_VALUES.DISPLAY_NONE,
  };
}

/**
 * Creates relative container styles
 * @returns CSS properties for relative positioned container
 */
export function createRelativeContainerStyles(): React.CSSProperties {
  return {
    position: CSS_VALUES.POSITION_RELATIVE,
  };
}

/**
 * Formats error messages with placeholders
 * @param message - Message template with {placeholder}
 * @param value - Value to replace placeholder with
 * @returns Formatted error message
 */
export function formatErrorMessage(message: string, value: string | number): string {
  return message.replace('{size}', value.toString());
}

/**
 * Formats UI text with placeholders
 * @param text - Text template with {placeholder}
 * @param value - Value to replace placeholder with
 * @returns Formatted text
 */
export function formatUIText(text: string, value: string | number): string {
  return text.replace('{size}', value.toString());
}

/**
 * Gets file count text with proper singular/plural
 * @param count - Number of files
 * @returns Formatted file count text
 */
export function getFileCountText(count: number): string {
  return count !== 1 ? UI_TEXT.FILE_COUNT_PLURAL : UI_TEXT.FILE_COUNT_SINGULAR;
}
