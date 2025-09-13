/**
 * Field Detection Keywords Constants
 *
 * Centralized keywords used for automatic field type detection based on
 * field paths, display names, and other field metadata. These constants
 * help maintain consistency in field type detection logic across the editor.
 *
 * @module FieldDetectionKeywordsConstants
 */

/**
 * Keywords for detecting text field types
 * @constant TEXT_FIELD_KEYWORDS
 */
export const TEXT_FIELD_KEYWORDS = [
  'title',
  'subtitle',
  'message',
  'text',
  'description',
  'content',
  'label',
  'name',
  'caption',
  'heading',
  'note',
  'comment',
  'summary',
  'info',
  'details',
] as const;

/**
 * Keywords for detecting progress/completion field types
 * @constant PROGRESS_FIELD_KEYWORDS
 */
export const PROGRESS_FIELD_KEYWORDS = [
  'progress',
  'bar',
  'percentage',
  'percent',
  'completion',
  'level',
  'score',
  'achievement',
  'status',
  'step',
  'stage',
] as const;

/**
 * Keywords for detecting button field types
 * @constant BUTTON_FIELD_KEYWORDS
 */
export const BUTTON_FIELD_KEYWORDS = [
  'button',
  'btn',
  'continue',
  'submit',
  'next',
  'previous',
  'prev',
  'back',
  'forward',
  'finish',
  'complete',
  'done',
  'save',
  'cancel',
  'reset',
  'retry',
  'start',
  'begin',
  'action',
  'click',
  'press',
] as const;

/**
 * Keywords for detecting email field types
 * @constant EMAIL_FIELD_KEYWORDS
 */
export const EMAIL_FIELD_KEYWORDS = ['email', 'mail', 'e-mail', 'address', 'contact'] as const;

/**
 * Keywords for detecting phone/telephone field types
 * @constant PHONE_FIELD_KEYWORDS
 */
export const PHONE_FIELD_KEYWORDS = [
  'phone',
  'tel',
  'telephone',
  'mobile',
  'cell',
  'number',
  'contact',
] as const;

/**
 * Keywords for detecting number field types
 * @constant NUMBER_FIELD_KEYWORDS
 */
export const NUMBER_FIELD_KEYWORDS = [
  'number',
  'numeric',
  'digit',
  'count',
  'quantity',
  'amount',
  'value',
  'age',
  'year',
  'years',
  'rating',
  'score',
  'points',
  'total',
  'sum',
  'price',
  'cost',
] as const;

/**
 * Keywords for detecting password field types
 * @constant PASSWORD_FIELD_KEYWORDS
 */
export const PASSWORD_FIELD_KEYWORDS = [
  'password',
  'pass',
  'pwd',
  'secret',
  'key',
  'pin',
  'code',
] as const;

/**
 * Keywords for detecting URL field types
 * @constant URL_FIELD_KEYWORDS
 */
export const URL_FIELD_KEYWORDS = [
  'url',
  'link',
  'website',
  'site',
  'web',
  'address',
  'href',
  'uri',
] as const;

/**
 * Keywords for detecting date field types
 * @constant DATE_FIELD_KEYWORDS
 */
export const DATE_FIELD_KEYWORDS = [
  'date',
  'day',
  'month',
  'year',
  'birthday',
  'birth',
  'dob',
  'created',
  'updated',
  'when',
  'time',
] as const;

/**
 * Keywords for detecting file upload field types
 * @constant FILE_FIELD_KEYWORDS
 */
export const FILE_FIELD_KEYWORDS = [
  'file',
  'upload',
  'attachment',
  'document',
  'image',
  'photo',
  'picture',
  'media',
  'asset',
] as const;

/**
 * Keywords for detecting radio button field types
 * @constant RADIO_FIELD_KEYWORDS
 */
export const RADIO_FIELD_KEYWORDS = [
  'radio',
  'choice',
  'option',
  'select',
  'pick',
  'choose',
  'single',
] as const;

/**
 * Keywords for detecting checkbox field types
 * @constant CHECKBOX_FIELD_KEYWORDS
 */
export const CHECKBOX_FIELD_KEYWORDS = [
  'checkbox',
  'check',
  'agree',
  'accept',
  'consent',
  'confirm',
  'enable',
  'disable',
  'toggle',
  'boolean',
  'yes',
  'no',
] as const;

/**
 * Keywords for detecting dropdown/select field types
 * @constant SELECT_FIELD_KEYWORDS
 */
export const SELECT_FIELD_KEYWORDS = [
  'select',
  'dropdown',
  'list',
  'menu',
  'options',
  'choice',
  'pick',
  'choose',
] as const;

/**
 * Keywords for detecting textarea field types
 * @constant TEXTAREA_FIELD_KEYWORDS
 */
export const TEXTAREA_FIELD_KEYWORDS = [
  'textarea',
  'text',
  'message',
  'comment',
  'note',
  'description',
  'details',
  'content',
  'body',
  'multi',
  'long',
  'large',
] as const;

/**
 * Combined field detection keywords mapping
 * @constant FIELD_DETECTION_KEYWORDS
 */
export const FIELD_DETECTION_KEYWORDS = {
  TEXT: TEXT_FIELD_KEYWORDS,
  PROGRESS: PROGRESS_FIELD_KEYWORDS,
  BUTTON: BUTTON_FIELD_KEYWORDS,
  EMAIL: EMAIL_FIELD_KEYWORDS,
  PHONE: PHONE_FIELD_KEYWORDS,
  NUMBER: NUMBER_FIELD_KEYWORDS,
  PASSWORD: PASSWORD_FIELD_KEYWORDS,
  URL: URL_FIELD_KEYWORDS,
  DATE: DATE_FIELD_KEYWORDS,
  FILE: FILE_FIELD_KEYWORDS,
  RADIO: RADIO_FIELD_KEYWORDS,
  CHECKBOX: CHECKBOX_FIELD_KEYWORDS,
  SELECT: SELECT_FIELD_KEYWORDS,
  TEXTAREA: TEXTAREA_FIELD_KEYWORDS,
} as const;

/**
 * All field detection keywords combined for general matching
 * @constant ALL_FIELD_KEYWORDS
 */
export const ALL_FIELD_KEYWORDS = [
  ...TEXT_FIELD_KEYWORDS,
  ...PROGRESS_FIELD_KEYWORDS,
  ...BUTTON_FIELD_KEYWORDS,
  ...EMAIL_FIELD_KEYWORDS,
  ...PHONE_FIELD_KEYWORDS,
  ...NUMBER_FIELD_KEYWORDS,
  ...PASSWORD_FIELD_KEYWORDS,
  ...URL_FIELD_KEYWORDS,
  ...DATE_FIELD_KEYWORDS,
  ...FILE_FIELD_KEYWORDS,
  ...RADIO_FIELD_KEYWORDS,
  ...CHECKBOX_FIELD_KEYWORDS,
  ...SELECT_FIELD_KEYWORDS,
  ...TEXTAREA_FIELD_KEYWORDS,
] as const;
