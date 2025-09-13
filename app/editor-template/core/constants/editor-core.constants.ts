/**
 * Editor Constants and Enums
 * Contains all constants, enums, and configuration values for the editor
 */

/**
 * Layout dimension constants
 */
export const SIDEBAR_WIDTH = 350;
export const CANVAS_MIN_HEIGHT = 400;
export const MOBILE_BREAKPOINT = 768;

/**
 * Default positioning values for new containers
 */
export const DEFAULT_X_POSITION = 0;
export const DEFAULT_Y_POSITION = 0;
export const DEFAULT_Z_INDEX = 0;

/**
 * CSS class names for editor elements
 */
export const SIDEBAR_CSS_CLASS = 'sidebar';

/**
 * Test IDs for automated testing
 */
export const SIDEBAR_TEST_ID = 'sidebar';
export const BLOCK_STACK_TEST_ID = 'block-stack';
export const INLINE_STACK_TEST_ID = 'inline-stack';
export const CARD_TEST_ID = 'card';
export const DIVIDER_TEST_ID = 'divider';
export const SELECT_TEST_ID = 'select';
export const TEXT_FIELD_TEST_ID = 'text-field';

/**
 * Component gap sizes (Polaris spacing tokens)
 */
export enum GapSize {
  SMALL = '100',
  MEDIUM = '200',
  LARGE = '300',
  EXTRA_LARGE = '400',
}

/**
 * Field blacklist - Fields that should not be displayed in the sidebar
 */
export const FIELD_BLACKLIST = [
  /**
   * System/internal fields
   */
  'id',
  'created_at',
  'updated_at',
  'quiz_id',
  'position',

  /**
   * Complex objects that aren't user-editable
   */
  'logic',
  'conditional_logic',
  'validation_rules',
  'answer_tokens',
  'attachments',
  'inline_inputs',

  /**
   * Technical configuration fields
   */
  'data_token',
  'screen_container_id',
  'next_question_id',
  'randomize_options',
  'searchable_options',

  /**
   * File/media management fields (handled by specific components)
   */
  'file_urls',
  'image_urls',
  'file_types',
  'max_file_size_mb',
  'media_urls',
  'option_media',

  /**
   * Advanced/rarely used fields
   */
  'save_field_name',
  'variable_key',
  'template_text',
  'inline_answer_template',
  'option_messages',
  'default_popup_message',

  /**
   * Validation and regex fields (commonly nested)
   */
  'min_length',
  'max_length',
  'min_value',
  'max_value',
  'regex',
  'pattern',
  'required',
  'custom_validation',

  /**
   * Styling and layout fields (handled by specific components)
   */
  'css_classes',
  'inline_styles',
  'theme_overrides',
  'layout_config',
] as const;

/**
 * Field path patterns to blacklist (regex patterns)
 */
export const FIELD_BLACKLIST_PATTERNS = [
  /^questions\[\d+\]\.id$/,
  /^questions\[\d+\]\.created_at$/,
  /^questions\[\d+\]\.updated_at$/,
  /^questions\[\d+\]\.quiz_id$/,
  /^questions\[\d+\]\.position$/,
  /^questions\[\d+\]\.logic$/,
  /^questions\[\d+\]\.conditional_logic$/,
  /^questions\[\d+\]\.validation_rules$/,
  /^questions\[\d+\]\.answer_tokens$/,
  /^questions\[\d+\]\.attachments$/,
  /^questions\[\d+\]\.inline_inputs$/,
  /^questions\[\d+\]\.data_token$/,
  /^questions\[\d+\]\.screen_container_id$/,
  /^questions\[\d+\]\.next_question_id$/,
  /^questions\[\d+\]\.randomize_options$/,
  /^questions\[\d+\]\.searchable_options$/,
  /^questions\[\d+\]\.file_urls$/,
  /^questions\[\d+\]\.image_urls$/,
  /^questions\[\d+\]\.file_types$/,
  /^questions\[\d+\]\.max_file_size_mb$/,
  /^questions\[\d+\]\.media_urls$/,
  /^questions\[\d+\]\.option_media$/,
  /^questions\[\d+\]\.save_field_name$/,
  /^questions\[\d+\]\.variable_key$/,
  /^questions\[\d+\]\.template_text$/,
  /^questions\[\d+\]\.inline_answer_template$/,
  /^questions\[\d+\]\.option_messages$/,
  /^questions\[\d+\]\.default_popup_message$/,
] as const;

/**
 * Text variants (Polaris text variants)
 */
export enum TextVariant {
  BODY_MD = 'bodyMd',
  HEADING_MD = 'headingMd',
}

/**
 * HTML element types for semantic markup
 */
export enum HtmlElement {
  PARAGRAPH = 'p',
  HEADING_4 = 'h4',
}

/**
 * Input field types
 */
export enum InputType {
  CHECKBOX = 'checkbox',
  NUMBER = 'number',
}

/**
 * CSS unit types for styling
 */
export enum CssUnit {
  PERCENT = '%',
  REM = 'rem',
  VH = 'vh',
  VW = 'vw',
}

/**
 * Position units (responsive units for positioning)
 */
export enum PositionUnit {
  PERCENT = CssUnit.PERCENT,
  REM = CssUnit.REM,
  VH = CssUnit.VH,
  VW = CssUnit.VW,
}

/**
 * Size units (responsive units for width/height)
 */
export enum SizeUnit {
  PERCENT = CssUnit.PERCENT,
  REM = CssUnit.REM,
  VH = CssUnit.VH,
  VW = CssUnit.VW,
}

/**
 * Alignment options for layout components
 */
export enum Alignment {
  START = 'start',
  CENTER = 'center',
  END = 'end',
}

/**
 * Section labels for UI components
 */
export const POSITION_SECTION_LABEL = 'Position';
export const SIZE_SECTION_LABEL = 'Size';
export const X_POSITION_LABEL = 'X Position';
export const Y_POSITION_LABEL = 'Y Position';
export const Z_INDEX_LABEL = 'Z-Index';
export const WIDTH_LABEL = 'Width';
export const HEIGHT_LABEL = 'Height';

/**
 * Flex styling constants
 */
export const FLEX_ONE_STYLE = { flex: 1 };

/**
 * Form field configuration
 */
export const AUTO_COMPLETE_OFF = 'off';
export const EMPTY_LABEL = '';

/**
 * Property keys for container properties
 */
export const X_UNIT_PROPERTY = 'xUnit';
export const Y_UNIT_PROPERTY = 'yUnit';
export const WIDTH_UNIT_PROPERTY = 'widthUnit';
export const HEIGHT_UNIT_PROPERTY = 'heightUnit';

/**
 * Position field names
 */
export const X_POSITION_FIELD = 'x';
export const Y_POSITION_FIELD = 'y';
export const Z_INDEX_FIELD = 'zIndex';

/**
 * Size field names
 */
export const WIDTH_FIELD = 'width';
export const HEIGHT_FIELD = 'height';

/**
 * ID generation constants
 */
export const CONTAINER_ID_PREFIX = 'container';
export const RANDOM_STRING_LENGTH = 9;
export const RANDOM_STRING_BASE = 36;
export const SUBSTR_START_INDEX = 2;

/**
 * CSS class names for editor elements
 */
export const RESIZE_HANDLE_CSS_CLASS = 'resizeHandle';

/**
 * Tab constants
 */
export const PROPERTIES_TAB = 'properties';
export const JSON_TAB = 'json';
export const COMPONENTS_TAB = 'components';
export const CSS_TAB = 'css';
export const PROPERTIES_TAB_LABEL = 'Properties';
export const JSON_TAB_LABEL = 'JSON';
export const COMPONENTS_TAB_LABEL = 'Components';
export const CSS_TAB_LABEL = 'CSS';

/**
 * Style sidebar tab constants
 */
export const STYLE_THEME_TAB = 'theme';
export const STYLE_COMPONENT_TAB = 'component';
export const STYLE_CSS_TAB = 'css';
export const STYLE_THEME_TAB_LABEL = 'Theme';
export const STYLE_COMPONENT_TAB_LABEL = 'Component';
export const STYLE_CSS_TAB_LABEL = 'CSS';

/**
 * Tab CSS classes
 */
export const TAB_NAVIGATION_CSS_CLASS = 'tabNavigation';
export const TAB_BUTTON_CSS_CLASS = 'tabButton';
export const TAB_BUTTON_ACTIVE_CSS_CLASS = 'tabButtonActive';
export const TAB_CONTENT_CSS_CLASS = 'tabContent';
export const JSON_VIEWER_CSS_CLASS = 'jsonViewer';
export const JSON_FIELD_CSS_CLASS = 'jsonField';
export const JSON_FIELD_TITLE_CSS_CLASS = 'jsonFieldTitle';
export const JSON_FIELD_VALUE_CSS_CLASS = 'jsonFieldValue';

/**
 * JSON viewer constants
 */
export const JSON_STRINGIFY_INDENT = 2;
export const ARRAY_ITEM_MARGIN_LEFT = '16px';
export const ARRAY_ITEM_MARGIN_STYLE = { marginLeft: ARRAY_ITEM_MARGIN_LEFT };
export const EMPTY_ARRAY_DISPLAY = '[]';
export const JSON_CONTENT_FIELD_NAME = 'content';
export const JSON_VALUE_FIELD_NAME = 'value';
export const UPLOADED_JSON_DATA_TITLE = 'Uploaded JSON Data';
export const TEMPLATE_DATA_TITLE = 'Template Data';
export const NO_DATA_AVAILABLE_SUFFIX = ' available';
export const FIELD_TITLE_SEPARATOR = ':';
export const ARRAY_INDEX_SEPARATOR = '-';
export const OBJECT_PATH_SEPARATOR = '.';
export const ARRAY_BRACKET_OPEN = '[';
export const ARRAY_BRACKET_CLOSE = ']';
export const EMPTY_STRING_FALLBACK = '';

/**
 * Type checking constants (imported from shared constants)
 */
export { TYPE_NUMBER, TYPE_OBJECT, TYPE_STRING } from '../../../constants/json.constants';

/**
 * Question preview constants
 */
export const QUESTION_PREVIEW_CONTAINER_CLASS = 'question-preview-container';
export const QUESTION_PREVIEW_LABEL_CLASS = 'question-preview-label';
export const QUESTION_PREVIEW_INPUT_CLASS = 'question-preview-input';

/**
 * Drag and drop constants
 */
export const DRAG_DATA_TYPE = 'application/json';
export const DROP_EFFECT_COPY = 'copy';
export const POSITION_RELATIVE = 'relative';
export const REMOVE_BUTTON_SYMBOL = '×';

/**
 * UI text constants
 */
export const DROP_FIELD_HERE_TEXT = 'Drop field here';
export const DROP_TO_REPLACE_FIELD_TEXT = 'Drop to replace field';
export const REMOVE_BUTTON_TITLE_PREFIX = 'Remove ';

/**
 * Null and undefined display constants
 */
export const NULL_DISPLAY_VALUE = 'null';
export const UNDEFINED_DISPLAY_VALUE = 'undefined';

/**
 * Error messages
 */
export const FIELD_ASSIGNMENT_CONTEXT_ERROR =
  'useFieldAssignment must be used within a FieldAssignmentProvider';

/**
 * CSS style constants
 */
export const OPACITY_HALF = '0.5';
export const OPACITY_FULL = '1';
export const CURSOR_GRAB = 'grab';
export const ASSIGNED_FIELD_OPACITY = 0.6;
export const UNASSIGNED_FIELD_OPACITY = 1;

/**
 * UI text templates
 */
export const FIELD_ASSIGNED_TOOLTIP_TEMPLATE =
  '"{fieldName}" is assigned to container {containerId}';
export const FIELD_DRAG_TOOLTIP_TEMPLATE = 'Drag to assign "{fieldName}" to a container';
export const ASSIGNED_FIELD_LABEL = '(assigned)';

/**
 * Color constants
 */
export const ASSIGNED_FIELD_COLOR = '#007ace';
export const ASSIGNED_FIELD_FONT_SIZE = '12px';
export const ASSIGNED_FIELD_MARGIN_LEFT = '8px';

/**
 * Component type enum
 */
export enum ComponentType {
  CONTINUE_BUTTON = 'continueButton',
  BACK_BUTTON = 'backButton',
  CUSTOM_BUTTON = 'customButton',
  PROGRESS_BAR = 'progressBar',
  PROGRESS_PERCENTAGE = 'progressPercentage',
  LOGO = 'logo',
}

/**
 * Component constants
 */
export const COMPONENT_NAMESPACE = 'components';
export const COMPONENT_CONTINUE_BUTTON_PATH = `${COMPONENT_NAMESPACE}.${ComponentType.CONTINUE_BUTTON}`;
export const COMPONENT_BACK_BUTTON_PATH = `${COMPONENT_NAMESPACE}.${ComponentType.BACK_BUTTON}`;
export const COMPONENT_PROGRESS_BAR_PATH = `${COMPONENT_NAMESPACE}.${ComponentType.PROGRESS_BAR}`;
export const COMPONENT_PROGRESS_PERCENTAGE_PATH = `${COMPONENT_NAMESPACE}.${ComponentType.PROGRESS_PERCENTAGE}`;
export const COMPONENT_LOGO_PATH = `${COMPONENT_NAMESPACE}.${ComponentType.LOGO}`;

/**
 * Component display names
 */
export const COMPONENT_CONTINUE_BUTTON_DISPLAY_NAME = 'Continue Button';
export const COMPONENT_BACK_BUTTON_DISPLAY_NAME = 'Back Button';
export const COMPONENT_PROGRESS_BAR_DISPLAY_NAME = 'Progress Bar';
export const COMPONENT_PROGRESS_PERCENTAGE_DISPLAY_NAME = 'Progress Percentage';
export const COMPONENT_LOGO_DISPLAY_NAME = 'Logo';

/**
 * Component default values
 */
export const COMPONENT_CONTINUE_BUTTON_VALUE = '';
export const COMPONENT_BACK_BUTTON_VALUE = '';
export const COMPONENT_PROGRESS_BAR_VALUE = '';
export const COMPONENT_PROGRESS_PERCENTAGE_VALUE = '%';
export const COMPONENT_LOGO_VALUE = '';

/**
 * Template operation constants
 */
export const TEMPLATE_OPERATION_REPLACE = 'replace';
export const TEMPLATE_NOT_FOUND_MESSAGE =
  'Template not found. The template may have been deleted. Please start a new template.';
export const TEMPLATE_SAVE_FAILED_PREFIX = 'Failed to save template: ';
export const TEMPLATE_CREATE_FAILED_PREFIX = 'Failed to create new template: ';

/**
 * String methods constants
 */
export const SUBSTR_METHOD_DEPRECATED_WARNING = 'Using deprecated substr method';
export const SUBSTRING_START_INDEX = 2;

/**
 * Default separator constants
 */
export const DEFAULT_SEPARATOR = '_';

/**
 * Media type constants (deprecated - use MediaType enum)
 */
export const MEDIA_TYPE_LOGO = 'logo';
export const MEDIA_TYPE_CUSTOM = 'custom';

/**
 * File extension arrays
 */
export const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.wmv'];
export const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp'];

/**
 * Image detection keywords
 */
export const IMAGE_KEYWORD = 'image';
export const DATA_IMAGE_PREFIX = 'data:image/';

/**
 * Logo preview constants
 */
export const LOGO_PLACEHOLDER_ICON = '🖼️';
export const LOGO_MEDIA_NOT_FOUND_TEXT = 'Media not found';
export const LOGO_NO_MEDIA_URL_TEXT = 'No media URL';
export const LOGO_URL_TRUNCATE_LENGTH = 30;
export const LOGO_URL_TRUNCATE_SUFFIX = '...';
export const LOGO_PREVIEW_TITLE_PREFIX = 'Preview: ';
export const LOGO_PREVIEW_TITLE_SEPARATOR = ' - ';
export const LOGO_DEFAULT_ALT_TEXT = 'Logo';
export const VIDEO_UNSUPPORTED_MESSAGE = 'Your browser does not support the video tag.';

/**
 * Progress bar preview constants
 */
export const PROGRESS_DEFAULT_LABEL = 'Progress';
export const PROGRESS_MIN_VALUE = 0;
export const PROGRESS_MAX_VALUE = 100;
export const PROGRESS_TITLE_PREFIX = 'Preview: ';
export const PROGRESS_TITLE_SEPARATOR = ' - ';
export const PROGRESS_PERCENTAGE_SUFFIX = '%';

/**
 * Progress bar font size breakpoints
 */
export const PROGRESS_FONT_SIZE_SMALL = '10px';
export const PROGRESS_FONT_SIZE_MEDIUM = '12px';
export const PROGRESS_FONT_SIZE_LARGE = '14px';
export const PROGRESS_FONT_SIZE_EXTRA_LARGE = '16px';
export const PROGRESS_HEIGHT_SMALL_THRESHOLD = 25;
export const PROGRESS_HEIGHT_MEDIUM_THRESHOLD = 40;
export const PROGRESS_HEIGHT_LARGE_THRESHOLD = 60;

/**
 * Progress bar display thresholds
 */
export const PROGRESS_LABEL_MIN_HEIGHT = 45;
export const PROGRESS_PERCENTAGE_MIN_WIDTH = 40;

/**
 * Text preview constants
 */
export const TEXT_PREVIEW_TITLE_PREFIX = 'Preview: ';
export const TEXT_PREVIEW_TITLE_SEPARATOR = ' - ';

/**
 * Title preview constants
 */
export const TITLE_PREVIEW_TITLE_PREFIX = 'Preview: ';
export const TITLE_PREVIEW_TITLE_SEPARATOR = ' - ';

/**
 * Input preview constants
 */
export const INPUT_PREVIEW_TITLE_PREFIX = 'Preview: ';
export const INPUT_PREVIEW_TITLE_SEPARATOR = ' (';
export const INPUT_PLACEHOLDER_DEFAULT = 'Enter text here';
