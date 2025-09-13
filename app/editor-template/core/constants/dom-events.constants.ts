/**
 * DOM Events Constants
 *
 * Centralized constants for DOM event names used throughout the quiz editor.
 * These constants prevent typos in event handler registration and removal,
 * and provide type safety for event handling code.
 *
 * @module DomEventsConstants
 */

/**
 * Mouse event names
 * @enum MouseEventName
 */
export enum MouseEventName {
  CLICK = 'click',
  DOUBLE_CLICK = 'dblclick',
  MOUSE_DOWN = 'mousedown',
  MOUSE_UP = 'mouseup',
  MOUSE_MOVE = 'mousemove',
  MOUSE_ENTER = 'mouseenter',
  MOUSE_LEAVE = 'mouseleave',
  MOUSE_OVER = 'mouseover',
  MOUSE_OUT = 'mouseout',
  CONTEXT_MENU = 'contextmenu',
  WHEEL = 'wheel',
}

/**
 * Keyboard event names
 * @enum KeyboardEventName
 */
export enum KeyboardEventName {
  KEY_DOWN = 'keydown',
  KEY_UP = 'keyup',
  KEY_PRESS = 'keypress',
}

/**
 * Form event names
 * @enum FormEventName
 */
export enum FormEventName {
  INPUT = 'input',
  CHANGE = 'change',
  SUBMIT = 'submit',
  RESET = 'reset',
  FOCUS = 'focus',
  BLUR = 'blur',
  FOCUS_IN = 'focusin',
  FOCUS_OUT = 'focusout',
}

/**
 * Window and document event names
 * @enum WindowEventName
 */
export enum WindowEventName {
  LOAD = 'load',
  UNLOAD = 'unload',
  BEFORE_UNLOAD = 'beforeunload',
  RESIZE = 'resize',
  SCROLL = 'scroll',
  HASH_CHANGE = 'hashchange',
  POP_STATE = 'popstate',
}

/**
 * Touch event names
 * @enum TouchEventName
 */
export enum TouchEventName {
  TOUCH_START = 'touchstart',
  TOUCH_MOVE = 'touchmove',
  TOUCH_END = 'touchend',
  TOUCH_CANCEL = 'touchcancel',
}

/**
 * Drag and drop event names
 * @enum DragEventName
 */
export enum DragEventName {
  DRAG = 'drag',
  DRAG_START = 'dragstart',
  DRAG_END = 'dragend',
  DRAG_ENTER = 'dragenter',
  DRAG_LEAVE = 'dragleave',
  DRAG_OVER = 'dragover',
  DROP = 'drop',
}

/**
 * Animation and transition event names
 * @enum AnimationEventName
 */
export enum AnimationEventName {
  ANIMATION_START = 'animationstart',
  ANIMATION_END = 'animationend',
  ANIMATION_ITERATION = 'animationiteration',
  TRANSITION_START = 'transitionstart',
  TRANSITION_END = 'transitionend',
  TRANSITION_RUN = 'transitionrun',
  TRANSITION_CANCEL = 'transitioncancel',
}

/**
 * Custom editor events
 * @enum EditorEventName
 */
export enum EditorEventName {
  FIELD_SELECT = 'fieldselect',
  FIELD_UPDATE = 'fieldupdate',
  FIELD_DELETE = 'fielddelete',
  CANVAS_CLICK = 'canvasclick',
  STYLE_CHANGE = 'stylechange',
}

/**
 * All DOM event names combined for reference
 * @constant ALL_DOM_EVENTS
 */
export const ALL_DOM_EVENTS = {
  MOUSE: MouseEventName,
  KEYBOARD: KeyboardEventName,
  FORM: FormEventName,
  WINDOW: WindowEventName,
  TOUCH: TouchEventName,
  DRAG: DragEventName,
  ANIMATION: AnimationEventName,
  EDITOR: EditorEventName,
} as const;

/**
 * Commonly used event names for quick access
 * @constant COMMON_EVENTS
 */
export const COMMON_EVENTS = {
  CLICK: MouseEventName.CLICK,
  KEY_DOWN: KeyboardEventName.KEY_DOWN,
  INPUT: FormEventName.INPUT,
  CHANGE: FormEventName.CHANGE,
  RESIZE: WindowEventName.RESIZE,
  MOUSE_MOVE: MouseEventName.MOUSE_MOVE,
  MOUSE_UP: MouseEventName.MOUSE_UP,
  MOUSE_DOWN: MouseEventName.MOUSE_DOWN,
  FOCUS: FormEventName.FOCUS,
  BLUR: FormEventName.BLUR,
} as const;

/**
 * Event names that require passive listeners for performance
 * @constant PASSIVE_EVENTS
 */
export const PASSIVE_EVENTS = [
  TouchEventName.TOUCH_START,
  TouchEventName.TOUCH_MOVE,
  MouseEventName.WHEEL,
  WindowEventName.SCROLL,
] as const;

/**
 * Event names that bubble by default
 * @constant BUBBLING_EVENTS
 */
export const BUBBLING_EVENTS = [
  MouseEventName.CLICK,
  MouseEventName.DOUBLE_CLICK,
  MouseEventName.MOUSE_DOWN,
  MouseEventName.MOUSE_UP,
  KeyboardEventName.KEY_DOWN,
  KeyboardEventName.KEY_UP,
  FormEventName.INPUT,
  FormEventName.CHANGE,
  FormEventName.FOCUS_IN,
  FormEventName.FOCUS_OUT,
] as const;
