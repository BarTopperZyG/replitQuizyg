/**
 * Test constants for Editor components
 * Contains all constants used in editor component tests
 */

// Data Attributes for Testing
export const GAP_DATA_ATTRIBUTE = 'data-gap';
export const ALIGN_DATA_ATTRIBUTE = 'data-align';
export const WRAP_DATA_ATTRIBUTE = 'data-wrap';
export const TONE_DATA_ATTRIBUTE = 'data-tone';
export const ICON_DATA_ATTRIBUTE = 'data-icon';

// Test IDs (unique to test files only - main component test IDs are in editor.constants.ts)
export const PAGE_TEST_ID = 'page';
export const LAYOUT_TEST_ID = 'layout';
export const TEXT_VARIANT_TEST_ID_PREFIX = 'text-';

// Test Descriptions
export const RENDERS_WITHOUT_CRASHING_TEST = 'renders without crashing';
export const RENDERS_WITH_CORRECT_TEST_ID_TEST = 'renders with correct test id';
export const RENDERS_CARD_COMPONENT_TEST = 'renders card component';
export const RENDERS_BLOCK_STACK_WITH_CORRECT_GAP_TEST = 'renders block stack with correct gap';
export const RENDERS_WITH_CORRECT_TITLE_TEST = 'renders with correct title';
export const RENDERS_SIDEBAR_AND_CANVAS_TEST = 'renders sidebar and canvas components';
export const RENDERS_CONTAINER_WITH_CORRECT_TEST_ID_TEST =
  'renders layout container with correct test id';

// Component Suite Names
export const SIDEBAR_COMPONENT_SUITE = 'Sidebar';
export const EDITOR_LAYOUT_COMPONENT_SUITE = 'EditorLayout';

// Expected Test Values
export const TO_BE_DEFINED_ASSERTION = 'toBeDefined';
export const TO_BE_IN_DOCUMENT_ASSERTION = 'toBeInTheDocument';
export const TO_HAVE_ATTRIBUTE_ASSERTION = 'toHaveAttribute';

// Mock CSS Classes (for reference - not used in vi.mock due to hoisting issues)
// CSS classes are defined directly in vi.mock calls to avoid hoisting problems

// Mock Component Test IDs
export const MOCK_BUTTON_TEST_ID = 'button';
export const MOCK_CARD_TEST_ID = 'card';
export const MOCK_BLOCK_STACK_TEST_ID = 'block-stack';
export const MOCK_INLINE_STACK_TEST_ID = 'inline-stack';

// Mock Data Attributes
export const MOCK_DATA_VARIANT_ATTRIBUTE = 'data-variant';
export const MOCK_DATA_SIZE_ATTRIBUTE = 'data-size';
export const MOCK_DATA_SELECTED_ATTRIBUTE = 'data-selected';

// Test Type Constants
export const FUNCTION_TYPE_STRING = 'function';
export const BOOLEAN_TRUE_VALUE = true;
export const BOOLEAN_FALSE_VALUE = false;
export const INITIAL_ARRAY_LENGTH = 0;

// Test Container ID Patterns
export const TEST_CONTAINER_ID_PATTERN = 'container-${id}';
export const TEXT_VARIANT_TEST_ID_PATTERN = 'text-${variant}';

// Magic String Constants
export const CONTAINER_TYPE_QUESTION_DISPLAY = 'Question';
export const CONTAINER_TYPE_ANSWER_DISPLAY = 'Answer';
export const GENERATED_CONTAINER_ID = 'generated-container-id';
export const EDITOR_LAYOUT_TEST_ID = 'editor-layout';
export const EDITOR_LAYOUT_MOCK_TEXT = 'Editor Layout Mock';
export const SAVE_TEMPLATE_BUTTON_LABEL = 'Save Template';

// Template Constants (specific to tests)
export const TEMPLATE_NAME_PREFIX = 'My Template';
export const TEMPLATE_DESCRIPTION_MULTIPLE_PATTERN = 'Template with ${count} containers';
export const NEW_TEMPLATE_ID = 'new-template-id';
export const NEW_TEMPLATE_NAME = 'New Template';
export const EXISTING_TEMPLATE_ID = 'existing-template-id';
export const EXISTING_TEMPLATE_NAME = 'Existing Template';
export const EXISTING_TEMPLATE_DESCRIPTION = 'Existing template';

// Test Error Messages
export const SAVE_ERROR_MESSAGE = 'Save error';
export const FAILED_TO_SAVE_TEMPLATE_MESSAGE = 'Failed to save template';
export const FAILED_TO_UPDATE_TEMPLATE_MESSAGE = 'Failed to update template';

// Test Numbers
export const RESIZE_HANDLE_COUNT = 8;
export const TEST_CONTAINER_RESIZE_WIDTH = 250;
export const TEST_CONTAINER_RESIZE_HEIGHT = 125;
export const TEST_POSITION_100 = 100;
export const TEST_POSITION_200 = 200;
export const TEST_SIZE_300 = 300;
export const TEST_SIZE_400 = 400;
export const TEST_ZINDEX_1 = 1;
export const TEST_ZINDEX_5 = 5;
export const TEST_LOOP_COUNT_10 = 10;

// Sample Test Data
export const SAMPLE_QUESTION_TEXT = 'What is your favorite color?';
export const SAMPLE_OPTIONS_ARRAY = ['Red', 'Blue', 'Green'];
export const SAMPLE_CONTAINER_ID = 'test-id';
export const SAMPLE_CONTAINER_ID_1 = 'container-1';
export const SAMPLE_CONTAINER_ID_2 = 'container-2';
export const SAMPLE_CONTAINER_ID_3 = 'container-3';
export const SAMPLE_TEST_PROP = 'testProp';
export const SAMPLE_TEST_VALUE = 'testValue';

// Regex Patterns
export const CONTAINER_ID_REGEX =
  /^container_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
export const TEMPLATE_NAME_TIMESTAMP_REGEX = /My Template - \d+\/\d+\/\d+, \d+:\d+:\d+ [AP]M/;

// Invalid Test Data Arrays
export const INVALID_CONTAINER_TYPES = ['invalid', 'test', 'Question', 'ANSWER_TYPE', 'wrong'];
export const EDGE_CASE_CONTAINER_TYPES = ['', 'question ', ' question'];

// Console Method Names
export const CONSOLE_LOG = 'log';
export const CONSOLE_WARN = 'warn';
export const CONSOLE_ERROR = 'error';

// Template Storage Test Constants
export const TEST_TEMPLATE_ID_OLD = 'template_old';
export const TEST_TEMPLATE_ID_RECENT = 'template_recent';
export const TEST_TEMPLATE_ID_MIDDLE = 'template_middle';
export const TEST_TEMPLATE_ID_SINGLE = 'template_single';
export const TEST_TEMPLATE_ID_EMPTY = 'template_empty';
export const TEST_TEMPLATE_ID_FUTURE = 'template_future';
export const TEST_TEMPLATE_ID_PAST = 'template_past';
export const TEST_TEMPLATE_ID_1 = 'template_1';
export const TEST_TEMPLATE_ID_2 = 'template_2';
export const TEST_TEMPLATE_ID_TEST = 'template_test';

export const TEST_TEMPLATE_NAME_OLD = 'Old Template';
export const TEST_TEMPLATE_NAME_RECENT = 'Recent Template';
export const TEST_TEMPLATE_NAME_MIDDLE = 'Middle Template';
export const TEST_TEMPLATE_NAME_SINGLE = 'Single Template';
export const TEST_TEMPLATE_NAME_EMPTY = 'Empty Template';
export const TEST_TEMPLATE_NAME_FUTURE = 'Future Template';
export const TEST_TEMPLATE_NAME_PAST = 'Past Template';
export const TEST_TEMPLATE_NAME_1 = 'Template 1';
export const TEST_TEMPLATE_NAME_2 = 'Template 2';
export const TEST_TEMPLATE_NAME_TEST = 'Test Template';

// Time Constants for Testing
export const TEST_TIME_OFFSET_10_SECONDS = 10000; // 10 seconds in milliseconds
export const TEST_TIME_OFFSET_5_SECONDS = 5000; // 5 seconds in milliseconds

// Auto-loading Test Constants
export const TEST_CONTAINER_ID_1 = 'container_1';
export const TEST_NOTIFICATION_MESSAGE = 'Template loaded automatically from local storage';

// Test Size and Position Values
export const TEST_POSITION_X_100 = 100;
export const TEST_POSITION_Y_200 = 200;
export const TEST_SIZE_WIDTH_300 = 300;
export const TEST_SIZE_HEIGHT_150 = 150;
export const TEST_Z_INDEX_1 = 1;

// Test Unit Values
export const TEST_UNIT_PX = 'px';

// Mock Field Data Constants
export const MOCK_USER_NAME_FIELD_PATH = 'user.name';
export const MOCK_USER_EMAIL_FIELD_PATH = 'user.email';
export const MOCK_USER_ADDRESS_FIELD_PATH = 'user.address';
export const MOCK_USER_MIDDLE_NAME_FIELD_PATH = 'user.middleName';
export const MOCK_USER_NAME_VALUE = 'John Doe';
export const MOCK_USER_EMAIL_VALUE = 'john@example.com';
export const MOCK_USER_ADDRESS_VALUE = 'Test Address';
export const MOCK_USER_MIDDLE_NAME_VALUE = 'Test Middle';

// Test Content Strings
export const TEST_CONTENT_STRING = 'Test Content';
export const TEST_CONTAINER_PREFIX = 'container-';
export const BUTTON_TEST_ID = 'button';

// Container Test IDs
export const TEST_CONTAINER_ID = 'test-container';
export const TEST_CONTAINER_ID_1_ALT = 'test-container-1';
export const TEST_CONTAINER_ID_2_ALT = 'test-container-2';
export const SELECTABLE_CONTAINER_ID = 'selectable-container';
export const SELECTED_CONTAINER_ID = 'selected-container';
export const UNSELECTED_CONTAINER_ID = 'unselected-container';
export const MOVEABLE_CONTAINER_ID = 'moveable-container';
export const EXISTING_CONTAINER_ID = 'existing-container';

// Test Data Constants
export const TEST_CONTENT_TEST_ID = 'test-content';

// Data Attribute Values
export const DATA_SELECTED_TRUE = 'true';
export const DATA_SELECTED_FALSE = 'false';
