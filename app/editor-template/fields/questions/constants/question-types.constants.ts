/**
 * Question Types Constants
 *
 * Centralized enumeration of all supported question types in the quiz editor.
 * This consolidates previously scattered question type definitions across
 * multiple components into a single source of truth.
 *
 * @module QuestionTypesConstants
 */

/**
 * Supported question types enumeration
 * @enum QuestionType
 */
export enum QuestionType {
  TEXT = 'TEXT',
  NUMBER = 'NUMBER',
  EMAIL = 'EMAIL',
  PHONE = 'PHONE',
  TEL = 'TEL',
  PASSWORD = 'PASSWORD',
  RADIO = 'RADIO',
  CHECKBOX = 'CHECKBOX',
  SELECT = 'SELECT',
  DROPDOWN = 'DROPDOWN',
  TEXTAREA = 'TEXTAREA',
  DATE = 'DATE',
  TIME = 'TIME',
  DATETIME = 'DATETIME',
  URL = 'URL',
  FILE = 'FILE',
  COLOR = 'COLOR',
  BOOLEAN = 'BOOLEAN',
  RATING = 'RATING',
  SCALE = 'SCALE',
  MATRIX = 'MATRIX',
  RANKING = 'RANKING',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  AUTOCOMPLETE = 'AUTOCOMPLETE',
  MULTI_INPUT = 'MULTI_INPUT',
}

/**
 * Question type categories for grouping related question types
 * @enum QuestionCategory
 */
export enum QuestionCategory {
  TEXT_INPUT = 'TEXT_INPUT',
  NUMERIC = 'NUMERIC',
  SELECTION = 'SELECTION',
  MULTIMEDIA = 'MULTIMEDIA',
  DATETIME = 'DATETIME',
  ADVANCED = 'ADVANCED',
}

/**
 * Mapping of question types to their categories
 * @constant QUESTION_TYPE_CATEGORIES
 */
export const QUESTION_TYPE_CATEGORIES: Record<QuestionType, QuestionCategory> = {
  [QuestionType.TEXT]: QuestionCategory.TEXT_INPUT,
  [QuestionType.EMAIL]: QuestionCategory.TEXT_INPUT,
  [QuestionType.PASSWORD]: QuestionCategory.TEXT_INPUT,
  [QuestionType.PHONE]: QuestionCategory.TEXT_INPUT,
  [QuestionType.TEL]: QuestionCategory.TEXT_INPUT,
  [QuestionType.URL]: QuestionCategory.TEXT_INPUT,
  [QuestionType.TEXTAREA]: QuestionCategory.TEXT_INPUT,

  [QuestionType.NUMBER]: QuestionCategory.NUMERIC,
  [QuestionType.RATING]: QuestionCategory.NUMERIC,
  [QuestionType.SCALE]: QuestionCategory.NUMERIC,

  [QuestionType.RADIO]: QuestionCategory.SELECTION,
  [QuestionType.CHECKBOX]: QuestionCategory.SELECTION,
  [QuestionType.SELECT]: QuestionCategory.SELECTION,
  [QuestionType.DROPDOWN]: QuestionCategory.SELECTION,
  [QuestionType.MULTIPLE_CHOICE]: QuestionCategory.SELECTION,
  [QuestionType.AUTOCOMPLETE]: QuestionCategory.SELECTION,

  [QuestionType.FILE]: QuestionCategory.MULTIMEDIA,
  [QuestionType.COLOR]: QuestionCategory.MULTIMEDIA,

  [QuestionType.DATE]: QuestionCategory.DATETIME,
  [QuestionType.TIME]: QuestionCategory.DATETIME,
  [QuestionType.DATETIME]: QuestionCategory.DATETIME,

  [QuestionType.BOOLEAN]: QuestionCategory.ADVANCED,
  [QuestionType.MATRIX]: QuestionCategory.ADVANCED,
  [QuestionType.RANKING]: QuestionCategory.ADVANCED,
  [QuestionType.MULTI_INPUT]: QuestionCategory.ADVANCED,
};

/**
 * Default question type for fallback scenarios
 * @constant DEFAULT_QUESTION_TYPE
 */
export const DEFAULT_QUESTION_TYPE = QuestionType.TEXT;

/**
 * Array of all question type values for iteration
 * @constant QUESTION_TYPE_VALUES
 */
export const QUESTION_TYPE_VALUES = Object.values(QuestionType);

/**
 * Array of all question category values for iteration
 * @constant QUESTION_CATEGORY_VALUES
 */
export const QUESTION_CATEGORY_VALUES = Object.values(QuestionCategory);
