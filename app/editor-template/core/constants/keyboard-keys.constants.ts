/**
 * Keyboard Keys Constants
 *
 * Centralized constants for keyboard key names used in event handling
 * throughout the quiz editor. These constants prevent typos in keyboard
 * event handlers and provide consistent key name references.
 *
 * @module KeyboardKeysConstants
 */

/**
 * Arrow navigation keys
 * @enum ArrowKey
 */
export enum ArrowKey {
  ARROW_UP = 'ArrowUp',
  ARROW_DOWN = 'ArrowDown',
  ARROW_LEFT = 'ArrowLeft',
  ARROW_RIGHT = 'ArrowRight',
}

/**
 * Function keys
 * @enum FunctionKey
 */
export enum FunctionKey {
  F1 = 'F1',
  F2 = 'F2',
  F3 = 'F3',
  F4 = 'F4',
  F5 = 'F5',
  F6 = 'F6',
  F7 = 'F7',
  F8 = 'F8',
  F9 = 'F9',
  F10 = 'F10',
  F11 = 'F11',
  F12 = 'F12',
}

/**
 * Modifier keys
 * @enum ModifierKey
 */
export enum ModifierKey {
  SHIFT = 'Shift',
  CONTROL = 'Control',
  ALT = 'Alt',
  META = 'Meta',
  CAPS_LOCK = 'CapsLock',
  NUM_LOCK = 'NumLock',
  SCROLL_LOCK = 'ScrollLock',
}

/**
 * Navigation and editing keys
 * @enum NavigationKey
 */
export enum NavigationKey {
  HOME = 'Home',
  END = 'End',
  PAGE_UP = 'PageUp',
  PAGE_DOWN = 'PageDown',
  INSERT = 'Insert',
  DELETE = 'Delete',
  BACKSPACE = 'Backspace',
}

/**
 * Action keys
 * @enum ActionKey
 */
export enum ActionKey {
  ENTER = 'Enter',
  ESCAPE = 'Escape',
  TAB = 'Tab',
  SPACE = ' ',
  CONTEXT_MENU = 'ContextMenu',
}

/**
 * Number keys (top row)
 * @enum NumberKey
 */
export enum NumberKey {
  DIGIT_0 = '0',
  DIGIT_1 = '1',
  DIGIT_2 = '2',
  DIGIT_3 = '3',
  DIGIT_4 = '4',
  DIGIT_5 = '5',
  DIGIT_6 = '6',
  DIGIT_7 = '7',
  DIGIT_8 = '8',
  DIGIT_9 = '9',
}

/**
 * Letter keys
 * @enum LetterKey
 */
export enum LetterKey {
  A = 'a',
  B = 'b',
  C = 'c',
  D = 'd',
  E = 'e',
  F = 'f',
  G = 'g',
  H = 'h',
  I = 'i',
  J = 'j',
  K = 'k',
  L = 'l',
  M = 'm',
  N = 'n',
  O = 'o',
  P = 'p',
  Q = 'q',
  R = 'r',
  S = 's',
  T = 't',
  U = 'u',
  V = 'v',
  W = 'w',
  X = 'x',
  Y = 'y',
  Z = 'z',
}

/**
 * Uppercase letter keys
 * @enum UppercaseLetterKey
 */
export enum UppercaseLetterKey {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
  E = 'E',
  F = 'F',
  G = 'G',
  H = 'H',
  I = 'I',
  J = 'J',
  K = 'K',
  L = 'L',
  M = 'M',
  N = 'N',
  O = 'O',
  P = 'P',
  Q = 'Q',
  R = 'R',
  S = 'S',
  T = 'T',
  U = 'U',
  V = 'V',
  W = 'W',
  X = 'X',
  Y = 'Y',
  Z = 'Z',
}

/**
 * Symbol and punctuation keys
 * @enum SymbolKey
 */
export enum SymbolKey {
  SEMICOLON = ';',
  EQUALS = '=',
  COMMA = ',',
  MINUS = '-',
  PERIOD = '.',
  SLASH = '/',
  BACKTICK = '`',
  BRACKET_LEFT = '[',
  BACKSLASH = '\\',
  BRACKET_RIGHT = ']',
  QUOTE = "'",
}

/**
 * Numpad keys
 * @enum NumpadKey
 */
export enum NumpadKey {
  NUMPAD_0 = 'Numpad0',
  NUMPAD_1 = 'Numpad1',
  NUMPAD_2 = 'Numpad2',
  NUMPAD_3 = 'Numpad3',
  NUMPAD_4 = 'Numpad4',
  NUMPAD_5 = 'Numpad5',
  NUMPAD_6 = 'Numpad6',
  NUMPAD_7 = 'Numpad7',
  NUMPAD_8 = 'Numpad8',
  NUMPAD_9 = 'Numpad9',
  NUMPAD_ADD = 'NumpadAdd',
  NUMPAD_SUBTRACT = 'NumpadSubtract',
  NUMPAD_MULTIPLY = 'NumpadMultiply',
  NUMPAD_DIVIDE = 'NumpadDivide',
  NUMPAD_DECIMAL = 'NumpadDecimal',
  NUMPAD_ENTER = 'NumpadEnter',
}

/**
 * All keyboard keys combined for reference
 * @constant ALL_KEYBOARD_KEYS
 */
export const ALL_KEYBOARD_KEYS = {
  ARROW: ArrowKey,
  FUNCTION: FunctionKey,
  MODIFIER: ModifierKey,
  NAVIGATION: NavigationKey,
  ACTION: ActionKey,
  NUMBER: NumberKey,
  LETTER: LetterKey,
  UPPERCASE_LETTER: UppercaseLetterKey,
  SYMBOL: SymbolKey,
  NUMPAD: NumpadKey,
} as const;

/**
 * Commonly used keys for quick access
 * @constant COMMON_KEYS
 */
export const COMMON_KEYS = {
  ENTER: ActionKey.ENTER,
  ESCAPE: ActionKey.ESCAPE,
  TAB: ActionKey.TAB,
  SPACE: ActionKey.SPACE,
  BACKSPACE: NavigationKey.BACKSPACE,
  DELETE: NavigationKey.DELETE,
  ARROW_UP: ArrowKey.ARROW_UP,
  ARROW_DOWN: ArrowKey.ARROW_DOWN,
  ARROW_LEFT: ArrowKey.ARROW_LEFT,
  ARROW_RIGHT: ArrowKey.ARROW_RIGHT,
  HOME: NavigationKey.HOME,
  END: NavigationKey.END,
} as const;

/**
 * Keys that should be handled by form elements
 * @constant FORM_NAVIGATION_KEYS
 */
export const FORM_NAVIGATION_KEYS = [
  ActionKey.TAB,
  ActionKey.ENTER,
  ArrowKey.ARROW_UP,
  ArrowKey.ARROW_DOWN,
  ArrowKey.ARROW_LEFT,
  ArrowKey.ARROW_RIGHT,
  NavigationKey.HOME,
  NavigationKey.END,
] as const;

/**
 * Keys that should trigger input validation
 * @constant VALIDATION_TRIGGER_KEYS
 */
export const VALIDATION_TRIGGER_KEYS = [ActionKey.ENTER, ActionKey.TAB, ActionKey.ESCAPE] as const;

/**
 * Keys that should be prevented in certain contexts
 * @constant RESTRICTED_KEYS
 */
export const RESTRICTED_KEYS = [FunctionKey.F5, ModifierKey.CONTROL] as const;
