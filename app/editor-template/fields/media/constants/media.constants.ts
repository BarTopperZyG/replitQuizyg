/**
 * Media Components Constants
 *
 * Contains configuration values for media components including:
 * - File upload settings and constraints
 * - Media type definitions
 * - UI text and labels
 * - CSS values and dimensions
 * - File validation settings
 */

/**
 * File upload constraints and settings
 */
export const FILE_UPLOAD = {
  /** Maximum file size in megabytes */
  MAX_SIZE_MB: 10,
  /** Maximum file size in bytes */
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
  /** Bytes per kilobyte */
  BYTES_PER_KB: 1024,
} as const;

/**
 * Accepted file types for uploads
 */
export const FILE_TYPES = {
  /** Accept all image types */
  IMAGES: 'image/*',
  /** Accept all video types */
  VIDEOS: 'video/*',
  /** Accept all media types (images and videos) */
  ALL_MEDIA: 'image/*,video/*',
} as const;

/**
 * HTML input types
 */
export const INPUT_TYPES = {
  /** File input type */
  FILE: 'file',
  /** Text input type */
  TEXT: 'text',
} as const;

/**
 * Media type prefixes for validation
 */
export const MEDIA_TYPE_PREFIXES = {
  /** Image type prefix */
  IMAGE: 'image/',
  /** Video type prefix */
  VIDEO: 'video/',
  /** Data URL image prefix */
  DATA_IMAGE: 'data:image/',
} as const;

/**
 * File extension patterns
 */
export const FILE_EXTENSIONS = {
  /** Image file extensions regex */
  IMAGE_PATTERN: /\.(jpg|jpeg|png|gif|webp|svg|bmp|ico)$/i,
} as const;

/**
 * UI text messages
 */
export const UI_TEXT = {
  /** Default placeholder for logo field editor */
  LOGO_PLACEHOLDER: 'Enter image URL or upload an image...',
  /** Default help text for logo field editor */
  LOGO_HELP_TEXT: 'This value will be displayed in the preview and saved to your data.',
  /** Upload button text when not uploading */
  UPLOAD_IMAGE: 'Upload Image',
  /** Upload button text when uploading */
  UPLOADING: 'Uploading...',
  /** Clear button text */
  CLEAR: 'Clear',
  /** Logo preview alt text */
  LOGO_PREVIEW_ALT: 'Logo preview',
  /** Upload instructions */
  UPLOAD_INSTRUCTIONS: 'Upload images (max {size}MB) or paste image URLs',
  /** Media uploader heading */
  UPLOAD_MEDIA: 'Upload Media',
  /** Choose files button text */
  CHOOSE_FILES: 'Choose Images/Videos',
  /** Media files section heading */
  MEDIA_FILES: 'Media Files',
  /** Remove media tooltip */
  REMOVE_MEDIA: 'Remove media',
  /** Upload instructions for media uploader */
  MEDIA_UPLOAD_INSTRUCTIONS: 'Upload images or videos (max {size}MB each)',
  /** File count suffix singular */
  FILE_COUNT_SINGULAR: ' file',
  /** File count suffix plural */
  FILE_COUNT_PLURAL: ' files',
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  /** File size too large */
  FILE_TOO_LARGE: 'File size must be less than {size}MB',
  /** Invalid image file */
  INVALID_IMAGE: 'Please select an image file',
  /** Invalid media file */
  INVALID_MEDIA: 'Please select an image or video file',
  /** Failed to read file */
  FAILED_TO_READ: 'Failed to read image file',
  /** Failed to process file */
  FAILED_TO_PROCESS: 'Failed to process image file',
  /** Failed to load preview */
  FAILED_TO_LOAD_PREVIEW: 'Failed to load image preview',
  /** Generic failed to read */
  GENERIC_READ_FAILURE: 'Failed to read file',
  /** Generic failed to process */
  GENERIC_PROCESS_FAILURE: 'Failed to process file',
} as const;

/**
 * CSS dimension values
 */
export const DIMENSIONS = {
  /** Preview container max width */
  PREVIEW_MAX_WIDTH: 200,
  /** Preview container max height */
  PREVIEW_MAX_HEIGHT: 120,
  /** Preview image max height */
  PREVIEW_IMAGE_MAX_HEIGHT: 112,
  /** Border radius for preview container */
  PREVIEW_BORDER_RADIUS: 4,
  /** Padding for preview container */
  PREVIEW_PADDING: 4,
  /** Border radius for preview image */
  PREVIEW_IMAGE_BORDER_RADIUS: 2,
  /** Remove button size */
  REMOVE_BUTTON_SIZE: 20,
  /** Remove button font size */
  REMOVE_BUTTON_FONT_SIZE: 12,
  /** Remove button position offset */
  REMOVE_BUTTON_OFFSET: 4,
} as const;

/**
 * CSS color values
 */
export const COLORS = {
  /** Preview container border color */
  PREVIEW_BORDER: '#ddd',
  /** Preview container background color */
  PREVIEW_BACKGROUND: '#f9f9f9',
  /** Remove button background */
  REMOVE_BUTTON_BACKGROUND: 'rgba(255, 255, 255, 0.9)',
  /** Remove button border */
  REMOVE_BUTTON_BORDER: '#ccc',
  /** Remove button text color */
  REMOVE_BUTTON_TEXT: '#666',
} as const;

/**
 * CSS unit values
 */
export const CSS_VALUES = {
  /** Full width */
  FULL_WIDTH: '100%',
  /** Auto height */
  AUTO_HEIGHT: 'auto',
  /** Hidden display */
  DISPLAY_NONE: 'none',
  /** Absolute positioning */
  POSITION_ABSOLUTE: 'absolute',
  /** Relative positioning */
  POSITION_RELATIVE: 'relative',
  /** Flex display */
  DISPLAY_FLEX: 'flex',
  /** Center alignment */
  ALIGN_CENTER: 'center',
  /** Contain object fit */
  OBJECT_FIT_CONTAIN: 'contain',
  /** Pointer cursor */
  CURSOR_POINTER: 'pointer',
  /** Border style solid */
  BORDER_SOLID: '1px solid',
  /** Border radius circle */
  BORDER_RADIUS_CIRCLE: '50%',
  /** Transparent value */
  TRANSPARENT: 'transparent',
} as const;

/**
 * CSS object-fit values
 */
export const OBJECT_FIT_VALUES = {
  /** Contain object fit */
  CONTAIN: 'contain',
  /** Cover object fit */
  COVER: 'cover',
  /** Fill object fit */
  FILL: 'fill',
  /** None object fit */
  NONE: 'none',
  /** Scale down object fit */
  SCALE_DOWN: 'scale-down',
} as const;

/**
 * ID generation settings
 */
export const ID_GENERATION = {
  /** Base prefix for media IDs */
  MEDIA_PREFIX: 'media_',
  /** Random string length */
  RANDOM_STRING_LENGTH: 9,
  /** Random string start index */
  RANDOM_STRING_START: 2,
  /** Radix for random string */
  RANDOM_STRING_RADIX: 36,
} as const;

/**
 * Button variants and sizes
 */
export const BUTTON_CONFIG = {
  /** Secondary button variant */
  VARIANT_SECONDARY: 'secondary',
  /** Primary button variant */
  VARIANT_PRIMARY: 'primary',
  /** Plain button variant */
  VARIANT_PLAIN: 'plain',
  /** Slim button size */
  SIZE_SLIM: 'slim',
} as const;
