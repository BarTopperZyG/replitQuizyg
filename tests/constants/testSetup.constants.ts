/**
 * Constants for test setup configuration
 * Centralizes magic strings and values used in test mocks and setup
 */

// CSS Class Names for Polaris Component Mocks
export const POLARIS_CSS_CLASSES = {
  BUTTON: 'polaris-button',
  CARD: 'polaris-card',
  PAGE: 'polaris-page',
  PAGE_TITLE: 'polaris-page-title',
  PAGE_SUBTITLE: 'polaris-page-subtitle',
  HEADER: 'polaris-header',
  BADGE: 'polaris-badge',
  BANNER: 'polaris-banner',
  BANNER_TITLE: 'polaris-banner-title',
  BANNER_DISMISS: 'polaris-banner-dismiss',
  TEXT: 'polaris-text',
  BOX: 'polaris-box',
  LAYOUT: 'polaris-layout',
  LAYOUT_SECTION: 'polaris-layout-section',
  TEXT_FIELD: 'polaris-text-field',
  TEXT_FIELD_LABEL: 'polaris-text-field-label',
  TEXT_FIELD_INPUT: 'polaris-text-field-input',
  INLINE_STACK: 'polaris-inline-stack',
  BLOCK_STACK: 'polaris-block-stack',
  LIST: 'polaris-list',
  FORM_LAYOUT: 'polaris-form-layout',
  LINK: 'polaris-link',
  SHADOW_BEVEL: 'polaris-shadow-bevel',
  SELECT: 'polaris-select',
  DIVIDER: 'polaris-divider',
  SIDEBAR_TOGGLE: 'polaris-sidebar-toggle',
} as const;

// Default Values for Component Props
export const DEFAULT_VALUES = {
  BUTTON_VARIANT: 'primary',
  BADGE_TONE: 'default',
  BANNER_TONE: 'info',
  TEXT_VARIANT: 'body',
  TEXT_ELEMENT: 'span',
  INPUT_TYPE: 'text',
  BUTTON_VARIANT_PLAIN: 'plain',
  BUTTON_SIZE_SLIM: 'slim',
} as const;

// Test Data IDs
export const TEST_IDS = {
  BANNER: 'banner',
  BANNER_DISMISS: 'banner-dismiss',
} as const;

// Test Data Attributes
export const TEST_DATA_ATTRIBUTES = {
  TONE: 'data-tone',
  TESTID: 'data-testid',
} as const;

// HTML Elements
export const HTML_ELEMENTS = {
  BUTTON: 'button',
  DIV: 'div',
  HEADER: 'header',
  SPAN: 'span',
  H1: 'h1',
  H3: 'h3',
  P: 'p',
  UL: 'ul',
  FORM: 'form',
  A: 'a',
  HR: 'hr',
  LABEL: 'label',
  INPUT: 'input',
  SELECT: 'select',
} as const;

// Component Keys for React Elements
export const COMPONENT_KEYS = {
  TITLE: 'title',
  SUBTITLE: 'subtitle',
  DISMISS: 'dismiss',
  LABEL: 'label',
  INPUT: 'input',
} as const;

// Style Properties
export const STYLE_PROPERTIES = {
  DISPLAY_FLEX: { display: 'flex' },
  FLEX_COLUMN: { display: 'flex', flexDirection: 'column' },
  GAP_8PX: { gap: '8px' },
  FLEX_ROW_GAP: { display: 'flex', gap: '8px' },
  FLEX_COLUMN_GAP: { display: 'flex', flexDirection: 'column', gap: '8px' },
} as const;

// Mock Return Values
export const MOCK_RETURN_VALUES = {
  I18N_LOCALE: 'en',
  DISMISS_SYMBOL: '×',
  EMPTY_STRING: '',
  EMPTY_VALUE: '',
  // Sidebar Toggle
  COLLAPSE_SYMBOL: '◀',
  EXPAND_SYMBOL: '▶',
  COLLAPSE_LABEL: 'Collapse sidebar',
  EXPAND_LABEL: 'Expand sidebar',
} as const;

// Test Role Attributes
export const TEST_ROLES = {
  BUTTON: 'button',
  LINK: 'link',
  TEXT_BOX: 'textbox',
  HEADING: 'heading',
} as const;

// Test Labels and Text
export const TEST_LABELS = {
  CUSTOM_ACCESSIBILITY_LABEL: 'Custom toggle label',
  CUSTOM_BUTTON_LABEL: 'Custom button label',
  CUSTOM_TEXT_LABEL: 'Custom text label',
  // Mock component text
  MOCK_CANVAS_TEXT: 'Canvas',
  MOCK_SIDEBAR_TEXT: 'Sidebar',
  MOCK_STYLE_SIDEBAR_TEXT: 'StyleSidebar',
} as const;

// CSS Classes
export const CSS_CLASSES = {
  WITH_STYLE_SIDEBAR: 'withStyleSidebar',
  STYLE_SIDEBAR_BASE: 'styleSidebar',
} as const;

// Mock Values
export const MOCK_VALUES = {
  NULL: null,
  EMPTY_ARRAY: [] as never[],
} as const;

// Test Query Selectors
export const TEST_SELECTORS = {
  POLARIS_CARD: '.polaris-card',
  POLARIS_BLOCK_STACK: '.polaris-block-stack',
  POLARIS_SIDEBAR_TOGGLE: '.polaris-sidebar-toggle',
} as const;

// Test Attributes
export const TEST_ATTRIBUTES = {
  GAP: 'gap',
  ARIA_LABEL: 'aria-label',
  DATA_TESTID: 'data-testid',
  DATA_TONE: 'data-tone',
} as const;

// Mock Function Names
export const MOCK_FUNCTION_NAMES = {
  OBSERVE: 'observe',
  UNOBSERVE: 'unobserve',
  DISCONNECT: 'disconnect',
} as const;
