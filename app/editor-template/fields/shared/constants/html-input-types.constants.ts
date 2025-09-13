/**
 * HTML Input Types Constants
 *
 * Centralized constants for HTML input element types used throughout
 * the quiz editor. These constants prevent typos in input type attributes
 * and provide type safety for form validation and rendering.
 *
 * @module HtmlInputTypesConstants
 */

/**
 * HTML input element types
 * @enum HtmlInputType
 */
export enum HtmlInputType {
  TEXT = 'text',
  NUMBER = 'number',
  EMAIL = 'email',
  PASSWORD = 'password',
  TEL = 'tel',
  URL = 'url',
  DATE = 'date',
  TIME = 'time',
  DATETIME_LOCAL = 'datetime-local',
  FILE = 'file',
  COLOR = 'color',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  RANGE = 'range',
  SEARCH = 'search',
  HIDDEN = 'hidden',
  SUBMIT = 'submit',
  BUTTON = 'button',
  RESET = 'reset',
}

/**
 * Mapping of question types to HTML input types
 * @constant QUESTION_TO_HTML_INPUT_TYPE
 */
export const QUESTION_TO_HTML_INPUT_TYPE = {
  TEXT: HtmlInputType.TEXT,
  NUMBER: HtmlInputType.NUMBER,
  EMAIL: HtmlInputType.EMAIL,
  PASSWORD: HtmlInputType.PASSWORD,
  PHONE: HtmlInputType.TEL,
  TEL: HtmlInputType.TEL,
  URL: HtmlInputType.URL,
  DATE: HtmlInputType.DATE,
  TIME: HtmlInputType.TIME,
  DATETIME: HtmlInputType.DATETIME_LOCAL,
  FILE: HtmlInputType.FILE,
  COLOR: HtmlInputType.COLOR,
  CHECKBOX: HtmlInputType.CHECKBOX,
  RADIO: HtmlInputType.RADIO,
} as const;

/**
 * HTML form input types that support text input
 * @constant TEXT_INPUT_TYPES
 */
export const TEXT_INPUT_TYPES = [
  HtmlInputType.TEXT,
  HtmlInputType.EMAIL,
  HtmlInputType.PASSWORD,
  HtmlInputType.TEL,
  HtmlInputType.URL,
  HtmlInputType.SEARCH,
] as const;

/**
 * HTML form input types that support numeric input
 * @constant NUMERIC_INPUT_TYPES
 */
export const NUMERIC_INPUT_TYPES = [HtmlInputType.NUMBER, HtmlInputType.RANGE] as const;

/**
 * HTML form input types that support date/time input
 * @constant DATETIME_INPUT_TYPES
 */
export const DATETIME_INPUT_TYPES = [
  HtmlInputType.DATE,
  HtmlInputType.TIME,
  HtmlInputType.DATETIME_LOCAL,
] as const;

/**
 * HTML form input types that support selection
 * @constant SELECTION_INPUT_TYPES
 */
export const SELECTION_INPUT_TYPES = [HtmlInputType.CHECKBOX, HtmlInputType.RADIO] as const;

/**
 * Default HTML input type for fallback scenarios
 * @constant DEFAULT_HTML_INPUT_TYPE
 */
export const DEFAULT_HTML_INPUT_TYPE = HtmlInputType.TEXT;
