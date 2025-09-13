/**
 * Constants for JsonViewer component tests
 * Centralizes test data and magic strings
 */

// Mock Data for JSON File
export const MOCK_JSON_FILE_DATA = {
  NAME: 'test.json',
  CONTENT: { test: 'data', number: 123 },
  SIZE: 1024,
  TYPE: 'application/json',
} as const;

// Mock Data for Template
export const MOCK_TEMPLATE_DATA = {
  ID: 'template_1',
  NAME: 'Test Template',
  CONTAINERS: [],
} as const;

// Test IDs and Selectors
export const TEST_SELECTORS = {
  CARD: 'card',
  DRAGGABLE_FIELD: 'draggable-field',
} as const;

// Expected Test Values
export const TEST_EXPECTATIONS = {
  CARD_COUNT: 1,
  MIN_DRAGGABLE_FIELDS: 0,
} as const;

// Mock Function Return Values
export const MOCK_CONTEXT_VALUES = {
  IS_FIELD_ASSIGNED: false,
  GET_FIELD_ASSIGNMENT: undefined,
} as const;
