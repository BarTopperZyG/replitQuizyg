/**
 * Dashboard constants following the cursor rules for no magic values
 */

// File Upload Constants
export const ACCEPTED_FILE_TYPES = '.json';
export const MAX_FILE_SIZE_MB = 10;
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB in bytes

// UI Constants
export const PREVIEW_MAX_HEIGHT = '400px';
export const UPLOAD_AREA_HEIGHT = '200px';
export const BUTTON_VARIANT_PRIMARY = 'primary';
export const BUTTON_VARIANT_SECONDARY = 'secondary';

// Color Constants
export const BORDER_COLOR_DEFAULT = '#ccc';
export const BORDER_COLOR_HOVER = '#999';
export const BACKGROUND_COLOR_DRAG_OVER = '#f5f5f5';
export const BACKGROUND_COLOR_PREVIEW = '#f6f6f7';
export const BORDER_COLOR_PREVIEW = '#e1e3e5';

// Layout Constants
export const GAP_SIZE_DEFAULT = '16px';
export const GAP_SIZE_SMALL = '8px';
export const GAP_SIZE_METADATA = '12px';
export const PADDING_UPLOAD_AREA = '40px';
export const PADDING_PREVIEW = '16px';
export const BORDER_RADIUS_DEFAULT = '8px';
export const BORDER_RADIUS_SMALL = '4px';

// Message Constants
export const UPLOAD_PROMPT_MESSAGE = 'Click to upload or drag and drop your JSON file here';
export const UPLOAD_SUCCESS_MESSAGE = 'File uploaded successfully!';
export const UPLOAD_ERROR_MESSAGE = 'Error uploading file. Please try again.';
export const INVALID_JSON_MESSAGE = 'Invalid JSON file. Please upload a valid JSON file.';
export const FILE_TOO_LARGE_MESSAGE = 'File is too large. Maximum size is 10MB.';
export const NO_FILE_SELECTED_MESSAGE = 'No file selected';

// ARIA Label Constants
export const FILE_INPUT_ARIA_LABEL = 'Upload JSON file';
export const FILE_INPUT_FIELD_ARIA_LABEL = 'JSON file input field';
export const CLEAR_BUTTON_ARIA_LABEL = 'Clear uploaded file';
export const JSON_PREVIEW_ARIA_LABEL = 'JSON file preview';

// Component Text Constants
export const UPLOAD_BUTTON_TEXT_IDLE = 'Choose File';
export const UPLOAD_BUTTON_TEXT_LOADING = 'Uploading...';
export const CLEAR_BUTTON_TEXT = 'Clear';
export const JSON_PREVIEW_TITLE_PREFIX = '📄';
export const UPLOAD_SECTION_TITLE = '📄 Upload JSON File';
export const JSON_CONTENT_SECTION_TITLE = 'JSON Content:';

// Local Storage Constants
export const LOCAL_STORAGE_UPLOADED_JSON_KEY = 'quizyg_uploaded_json';
export const LOCAL_STORAGE_UPLOAD_HISTORY_KEY = 'quizyg_upload_history';
export const LOCAL_STORAGE_CONTAINER_TEMPLATES_KEY = 'quizyg_container_templates';
export const UNIFIED_TEMPLATES_STORAGE_KEY = 'quizyg_templates';
export const QUIZZES_STORAGE_KEY = 'quizyg_quizzes'; // New Quiz storage key
export const LEGACY_DASHBOARD_TEMPLATES_KEY = 'user-templates';
export const MAX_UPLOAD_HISTORY_SIZE = 10;
export const MAX_TEMPLATE_HISTORY_SIZE = 20;

// Template Storage Error Messages
export const TEMPLATE_SAVE_ERROR_MESSAGE = 'Failed to save container template to local storage:';
export const TEMPLATE_RETRIEVE_ERROR_MESSAGE =
  'Failed to retrieve container templates from local storage:';
export const TEMPLATE_RETRIEVE_BY_ID_ERROR_MESSAGE = 'Failed to retrieve container template by ID:';
export const TEMPLATE_DELETE_ERROR_MESSAGE = 'Failed to delete container template:';
export const TEMPLATE_CLEAR_ERROR_MESSAGE =
  'Failed to clear container templates from local storage:';
export const TEMPLATE_IMPORT_ERROR_MESSAGE = 'Failed to import templates from JSON:';

// Template Storage Operation Names (for error reporting)
export const TEMPLATE_OPERATION_RETRIEVE_MOST_RECENT = 'retrieve most recent container template';

// Template Validation Constants
export const TEMPLATE_VALIDATION_OBJECT_TYPE = 'object';
export const TEMPLATE_VALIDATION_STRING_TYPE = 'string';
export const TEMPLATE_VALIDATION_NUMBER_TYPE = 'number';

// Template Validation Error Types Enum
export enum TemplateValidationError {
  INVALID_FORMAT = 'Invalid template format: expected array',
  INVALID_OBJECT_TYPE = 'Template must be an object',
  MISSING_ID = 'Template must have an id',
  MISSING_NAME = 'Template must have a name',
  INVALID_CONTAINERS = 'Template containers must be an array',
  INVALID_CREATED_AT = 'Template createdAt must be a number',
}

// JSON Processing Constants
export const JSON_PARSE_ERROR_MESSAGE = 'Invalid JSON format';
export const UPLOAD_FAILED_MESSAGE = 'Upload failed';
export const JSON_FORMAT_INDENT_SIZE = 2;

// File Size Constants
export const BYTES_PER_KB = 1024;
export const BYTES_PER_MB = 1024 * 1024;
export const SIZE_DECIMAL_PLACES = 1;

// Template Generation Constants
export const TEMPLATE_ID_PREFIX = 'template_';
export const TEMPLATE_ID_SEPARATOR = '_';
export const TEMPLATE_ID_RANDOM_LENGTH = 6;
export const TEMPLATE_ID_RANDOM_BASE = 36;
export const TEMPLATE_ID_RANDOM_START = 2;

// Page Content Constants
export const PAGE_TITLE_DASHBOARD = 'JSON File Dashboard';
export const PAGE_SUBTITLE_DASHBOARD = 'Upload and preview JSON files';
export const BANNER_TITLE_UPLOAD_ERROR = 'Upload Error';
export const BANNER_TITLE_FILE_UPLOADED = 'File Uploaded Successfully';

// UI Component Constants
export const TEXT_VARIANT_HEADING_MD = 'headingMd';
export const TEXT_VARIANT_HEADING_SM = 'headingSm';
export const TEXT_VARIANT_BODY_MD = 'bodyMd';
export const TEXT_VARIANT_BODY_SM = 'bodySm';
export const TEXT_TONE_SUBDUED = 'subdued';
export const BANNER_TONE_CRITICAL = 'critical';
export const BANNER_TONE_SUCCESS = 'success';
export const BADGE_TONE_SUCCESS = 'success';

// HTML Element Constants
export const HTML_ELEMENT_H3 = 'h3';
export const HTML_ELEMENT_H4 = 'h4';
export const HTML_ELEMENT_P = 'p';
export const INPUT_TYPE_FILE = 'file';
export const ROLE_REGION = 'region';

// Badge and Label Text Constants
export const BADGE_TEXT_JSON = 'JSON';
export const FILE_SIZE_UNIT_MB = 'MB';
export const FILE_SIZE_UNIT_KB = 'KB';
export const FILE_SIZE_UNIT_B = 'B';
export const FILE_SIZE_LABEL_PREFIX = 'Maximum file size: ';
export const FILE_MODIFIED_LABEL_PREFIX = 'Modified: ';

// Test ID Constants
export const TEST_ID_PAGE = 'page';
export const TEST_ID_LAYOUT = 'layout';
export const TEST_ID_LAYOUT_SECTION = 'layout-section';
export const TEST_ID_UPLOAD_BUTTON = 'upload-button';
export const TEST_ID_CARD = 'card';
export const TEST_ID_JSON_PREVIEW_CONTAINER = 'json-preview-container';
export const TEST_ID_BUTTON = 'button';

// CSS Class Constants
export const CSS_CLASS_DASHBOARD_LAYOUT = 'dashboard__layout';
export const CSS_CLASS_FILE_UPLOAD_AREA = 'file-upload-area';
export const CSS_CLASS_JSON_PREVIEW = 'json-preview';

// Generic Error Messages
export const GENERIC_UPLOAD_FAILED_MESSAGE = 'Upload failed';

// CSS Class Suffix Constants
export const CSS_CLASS_SUFFIX_DROP_ZONE = '__drop-zone';
export const CSS_CLASS_SUFFIX_DROP_ZONE_DRAG_OVER = '__drop-zone--drag-over';
export const CSS_CLASS_SUFFIX_DROP_ZONE_LOADING = '__drop-zone--loading';
export const CSS_CLASS_SUFFIX_INPUT = '__input';
export const CSS_CLASS_SUFFIX_CONTENT = '__content';
export const CSS_CLASS_SUFFIX_PROMPT = '__prompt';
export const CSS_CLASS_SUFFIX_BUTTON_CONTAINER = '__button-container';
export const CSS_CLASS_SUFFIX_FILE_INFO = '__file-info';
export const CSS_CLASS_SUFFIX_HEADER = '__header';
export const CSS_CLASS_SUFFIX_METADATA = '__metadata';
export const CSS_CLASS_SUFFIX_CONTENT_SECTION = '__content-section';
export const CSS_CLASS_SUFFIX_CONTENT_CONTAINER = '__content-container';
export const CSS_CLASS_SUFFIX_CODE = '__code';

// File Input Reset Value
export const FILE_INPUT_RESET_VALUE = '';

// Array Length Constants
export const EMPTY_FILE_LIST_LENGTH = 0;
export const FIRST_FILE_INDEX = 0;

// File Validation Constants
export const JSON_FILE_TYPE_SUBSTRING = 'json';
export const JSON_FILE_EXTENSION = '.json';
export const FILE_READ_ERROR_FALLBACK = 'Failed to read file';

// String Manipulation Constants
export const STRING_JOIN_SEPARATOR = ' ';

// Modal Constants
export const MODAL_OVERLAY_CSS_CLASS = 'modal-overlay';
export const MODAL_CONTENT_CSS_CLASS = 'modal-content';
export const MODAL_TITLE_CSS_CLASS = 'modal-title';
export const MODAL_FORM_CSS_CLASS = 'modal-form';
export const FORM_FIELD_CSS_CLASS = 'form-field';
export const QUIZ_TYPE_SELECTOR_CSS_CLASS = 'quiz-type-selector';
export const SWITCH_CONTAINER_CSS_CLASS = 'switch-container';
export const MODAL_ACTIONS_CSS_CLASS = 'modal-actions';

// Modal Text Constants
export const MODAL_TITLE_CREATE_QUIZ = 'Create New Quiz';
export const QUIZ_TITLE_LABEL = 'Quiz Title';
export const QUIZ_TITLE_PLACEHOLDER = 'Enter quiz title...';
export const BRAND_LABEL = 'Brand';
export const BRAND_PLACEHOLDER = 'Enter brand name...';
export const QUIZ_TYPE_LABEL = 'Quiz Type';
export const SINGLE_SCREEN_LABEL = 'Single Screen';
export const MULTI_SCREEN_LABEL = 'Multi-Screen';
export const SINGLE_SCREEN_DESCRIPTION =
  'Create a simple single-screen quiz with all questions together';
export const MULTI_SCREEN_DESCRIPTION =
  'Create a quiz with multiple screens in a screen group with navigation';
export const CANCEL_BUTTON_TEXT = 'Cancel';
export const CREATE_QUIZ_BUTTON_TEXT = 'Create Quiz';
export const CREATING_BUTTON_TEXT = 'Creating...';

// Default Values
export const DEFAULT_BRAND_VALUE = 'Mills-USA';
export const DEFAULT_SWITCH_LABEL = '';

// Modal ARIA Labels
export const MODAL_ARIA_LABELLEDBY = 'modal-title';
export const MODAL_ROLE_DIALOG = 'dialog';

// HTML Attributes
export const AUTOCOMPLETE_OFF = 'off';
export const TEXT_FONT_WEIGHT_MEDIUM = 'medium';
export const HTML_ELEMENT_SPAN = 'span';

// Keyboard Events
export const KEYBOARD_EVENT_ESCAPE = 'Escape';
export const KEYBOARD_EVENT_ENTER = 'Enter';
export const KEYBOARD_EVENT_SPACE = ' ';

// Console Error Messages
export const CONSOLE_ERROR_CREATE_QUIZ = 'Failed to create quiz:';

// Success Popup Constants
export const SUCCESS_POPUP_CSS_CLASS = 'success-popup';
export const CHECKMARK_CIRCLE_CSS_CLASS = 'checkmark-circle';
export const POPUP_TEXT_CSS_CLASS = 'popup-text';
export const TEMPLATE_CREATED_MESSAGE = 'Template created';
export const SUCCESS_POPUP_DURATION_MS = 3000;

// Dashboard Page Constants
export const PAGE_CSS_CLASS = 'page';
export const WRAP_CSS_CLASS = 'wrap';
export const HEADER_ROW_CSS_CLASS = 'headerRow';
export const TITLE_CSS_CLASS = 'title';
export const ACTIONS_CSS_CLASS = 'actions';
export const SEARCH_ROW_CSS_CLASS = 'searchRow';
export const GRID_CSS_CLASS = 'grid';
export const TEMPLATE_CARD_CSS_CLASS = 'template-card';
export const CARD_HEADER_CSS_CLASS = 'cardHeader';
export const CARD_BODY_CSS_CLASS = 'cardBody';
export const PILL_CSS_CLASS = 'pill';
export const EMPTY_STATE_CSS_CLASS = 'empty-state';
export const EMPTY_STATE_CONTENT_CSS_CLASS = 'empty-state-content';

// Dashboard Button Text
export const CREATE_QUIZ_BUTTON_TEXT_DASHBOARD = 'Create Quiz';
export const UPLOAD_JSON_BUTTON_TEXT = 'Upload JSON';
export const UPLOADING_BUTTON_TEXT = 'Uploading...';

// Dashboard Search Constants
export const SEARCH_PLACEHOLDER_TEXT = 'Search by title, brand, or date...';

// Dashboard Empty State
export const EMPTY_STATE_TITLE = 'No templates yet';
export const EMPTY_STATE_DESCRIPTION = 'Create your first template to get started';

// Dashboard Card Labels
export const CREATED_LABEL_PREFIX = 'Created: ';
export const BRAND_LABEL_PREFIX = 'Brand: ';
export const CONTAINERS_LABEL_PREFIX = 'Containers: ';

// Icon Names
export const ICON_FILE_TEXT = 'file-text';
export const ICON_CALENDAR = 'calendar';
export const ICON_TAG = 'tag';
export const ICON_LAYOUT = 'layout';

// HTML Attributes
export const ROLE_BUTTON = 'button';
export const TAB_INDEX_FOCUSABLE = 0;

// File Input Attributes
export const FILE_INPUT_ACCEPT_JSON = 'application/json,.json';
export const FILE_INPUT_TYPE = 'file';
export const DISPLAY_NONE_STYLE = 'none';

// SVG Attributes
export const SVG_VIEWBOX_CHECKMARK = '0 0 24 24';
export const SVG_FILL_NONE = 'none';
export const SVG_STROKE_CURRENT_COLOR = 'currentColor';
export const SVG_STROKE_LINECAP_ROUND = 'round';
export const SVG_STROKE_LINEJOIN_ROUND = 'round';
export const SVG_PATH_CHECKMARK = 'M20 6L9 17l-5-5';

// Template Creation Constants
export const TEMPLATE_ID_PREFIX_DASHBOARD = 'template-';
export const TEMPLATE_EMPTY_CONTAINERS = [];
export const TEMPLATE_EMPTY_FIELD_ASSIGNMENTS = [];
export const MULTI_SCREEN_TYPE = 'multi-screen';
export const SINGLE_SCREEN_TYPE = 'single-screen';
export const TEMPLATE_DESCRIPTION_SEPARATOR = ' ';
export const TEMPLATE_DESCRIPTION_SUFFIX = 'quiz created on';

// Session Storage Keys
export const SESSION_STORAGE_SELECTED_TEMPLATE = 'selected-template';

// Navigation Paths
export const NAVIGATION_PATH_EDITOR = '/app/editor';
