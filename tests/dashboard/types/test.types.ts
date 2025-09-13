/**
 * Test enums for dashboard tests
 * Contains enumerated values used across dashboard test files
 */

/**
 * File upload error types
 */
export enum FileUploadErrorType {
  FILE_TOO_LARGE = 'FILE_TOO_LARGE',
  INVALID_JSON = 'INVALID_JSON',
  UPLOAD_FAILED = 'UPLOAD_FAILED',
  NO_FILE_SELECTED = 'NO_FILE_SELECTED',
}

/**
 * Banner tone types
 */
export enum BannerTone {
  SUCCESS = 'success',
  CRITICAL = 'critical',
  WARNING = 'warning',
  INFO = 'info',
}

/**
 * Button variant types
 */
export enum ButtonVariant {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  PLAIN = 'plain',
  DESTRUCTIVE = 'destructive',
}

/**
 * Component test IDs
 */
export enum TestId {
  UPLOAD_BUTTON = 'upload-button',
  CARD = 'card',
  TEXT = 'text',
  BADGE = 'badge',
  BUTTON = 'button',
  BANNER = 'banner',
  LAYOUT = 'layout',
  LAYOUT_SECTION = 'layout-section',
  PAGE = 'page',
  FILE_UPLOADER = 'file-uploader',
  JSON_PREVIEW = 'json-preview',
  JSON_PREVIEW_CONTAINER = 'json-preview-container',
  PREVIEW_FILENAME = 'preview-filename',
  MOCK_UPLOAD_SUCCESS = 'mock-upload-success',
  MOCK_UPLOAD_ERROR = 'mock-upload-error',
  MOCK_CLEAR = 'mock-clear',
  BANNER_DISMISS = 'banner-dismiss',
}

/**
 * HTML element types
 */
export enum HtmlElement {
  SPAN = 'span',
  H1 = 'h1',
  H3 = 'h3',
  P = 'p',
  PRE = 'pre',
  BUTTON = 'button',
  DIV = 'div',
}

/**
 * MIME types
 */
export enum MimeType {
  JSON = 'application/json',
  TEXT_PLAIN = 'text/plain',
}
