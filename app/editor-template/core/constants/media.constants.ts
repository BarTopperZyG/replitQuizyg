/**
 * Media and file type constants for consistent media handling
 */

/**
 * Supported video file extensions
 */
export const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.wmv'] as const;

/**
 * Supported image file extensions
 */
export const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'] as const;

/**
 * Media detection keywords and prefixes
 */
export const MEDIA_DETECTION = {
  IMAGE_KEYWORD: 'image',
  DATA_IMAGE_PREFIX: 'data:image/',
  IMAGE_MIME_PREFIX: 'image/',
  VIDEO_MIME_PREFIX: 'video/',
} as const;

/**
 * Media preview configuration
 */
export const MEDIA_PREVIEW = {
  PLACEHOLDER_ICON: '🖼️',
  DEFAULT_ALT_TEXT: 'Logo',
  URL_TRUNCATE_LENGTH: 30,
  URL_TRUNCATE_SUFFIX: '...',
  MIN_PREVIEW_WIDTH: 50,
  MIN_PREVIEW_HEIGHT: 50,
} as const;

/**
 * Media error messages
 */
export const MEDIA_ERROR_MESSAGES = {
  MEDIA_NOT_FOUND: 'Media not found',
  NO_MEDIA_URL: 'No media URL',
  VIDEO_UNSUPPORTED: 'Your browser does not support the video tag.',
  IMAGE_LOAD_FAILED: 'Failed to load image',
  INVALID_FORMAT: 'Invalid media format',
} as const;

/**
 * Media render method constants
 */
export const MEDIA_RENDER_METHODS = {
  PLACEHOLDER: 'placeholder',
  VIDEO: 'video',
  IMAGE: 'image',
} as const;

/**
 * Media type constants
 */
export const MEDIA_TYPES = {
  LOGO: 'logo',
  CUSTOM: 'custom',
} as const;
