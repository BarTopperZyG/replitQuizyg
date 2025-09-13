import { useCallback, useEffect } from 'react';
import { KeyboardEventName } from '../constants/dom-events.constants';

/**
 * Keyboard shortcut definitions
 */
export interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  metaKey?: boolean;
  action: () => void;
  description: string;
  preventDefault?: boolean;
}

/**
 * Default keyboard shortcuts for the editor
 */
export const DEFAULT_SHORTCUTS = {
  // Navigation shortcuts
  NEXT_SCREEN: {
    key: 'ArrowRight',
    ctrlKey: true,
    description: 'Navigate to next screen',
    preventDefault: true,
  },
  PREV_SCREEN: {
    key: 'ArrowLeft',
    ctrlKey: true,
    description: 'Navigate to previous screen',
    preventDefault: true,
  },
  FIRST_SCREEN: {
    key: 'Home',
    ctrlKey: true,
    description: 'Navigate to first screen',
    preventDefault: true,
  },
  LAST_SCREEN: {
    key: 'End',
    ctrlKey: true,
    description: 'Navigate to last screen',
    preventDefault: true,
  },

  // Preview shortcuts
  TOGGLE_PREVIEW: {
    key: 'p',
    ctrlKey: true,
    description: 'Toggle preview mode',
    preventDefault: true,
  },

  // Editor shortcuts
  SAVE: {
    key: 's',
    ctrlKey: true,
    description: 'Save current work',
    preventDefault: true,
  },
  UNDO: {
    key: 'z',
    ctrlKey: true,
    description: 'Undo last action',
    preventDefault: true,
  },
  REDO: {
    key: 'y',
    ctrlKey: true,
    description: 'Redo last action',
    preventDefault: true,
  },

  // Field management shortcuts
  DELETE_FIELD: {
    key: 'Delete',
    description: 'Delete selected field',
    preventDefault: true,
  },
  ESCAPE: {
    key: 'Escape',
    description: 'Cancel current action',
    preventDefault: true,
  },

  // Quick actions
  DUPLICATE: {
    key: 'd',
    ctrlKey: true,
    description: 'Duplicate selected item',
    preventDefault: true,
  },
  SELECT_ALL: {
    key: 'a',
    ctrlKey: true,
    description: 'Select all fields',
    preventDefault: true,
  },

  // Help
  HELP: {
    key: 'F1',
    description: 'Show keyboard shortcuts help',
    preventDefault: true,
  },
} as const;

/**
 * Checks if a keyboard event matches a shortcut definition
 * @param event The keyboard event
 * @param shortcut The shortcut definition
 * @returns Whether the event matches the shortcut
 */
export function matchesShortcut(
  event: KeyboardEvent,
  shortcut: Omit<KeyboardShortcut, 'action' | 'description'>
): boolean {
  const keyMatches = event.key === shortcut.key;
  const ctrlMatches = !!event.ctrlKey === !!shortcut.ctrlKey;
  const altMatches = !!event.altKey === !!shortcut.altKey;
  const shiftMatches = !!event.shiftKey === !!shortcut.shiftKey;
  const metaMatches = !!event.metaKey === !!shortcut.metaKey;

  return keyMatches && ctrlMatches && altMatches && shiftMatches && metaMatches;
}

/**
 * Formats a keyboard shortcut for display
 * @param shortcut The shortcut definition
 * @returns Formatted shortcut string
 */
export function formatShortcut(shortcut: Omit<KeyboardShortcut, 'action' | 'description'>): string {
  const parts: string[] = [];

  if (shortcut.ctrlKey) parts.push('Ctrl');
  if (shortcut.altKey) parts.push('Alt');
  if (shortcut.shiftKey) parts.push('Shift');
  if (shortcut.metaKey) parts.push('Cmd');

  parts.push(shortcut.key);

  return parts.join(' + ');
}

/**
 * Hook for managing keyboard shortcuts
 * @param shortcuts Array of keyboard shortcut definitions
 * @param enabled Whether shortcuts are enabled
 * @returns Shortcut management utilities
 */
export function useKeyboardShortcuts(shortcuts: KeyboardShortcut[], enabled: boolean = true) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // Don't trigger shortcuts when typing in input fields
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return;
      }

      for (const shortcut of shortcuts) {
        if (matchesShortcut(event, shortcut)) {
          if (shortcut.preventDefault) {
            event.preventDefault();
          }
          shortcut.action();
          break;
        }
      }
    },
    [shortcuts, enabled]
  );

  useEffect(() => {
    if (enabled) {
      document.addEventListener(KeyboardEventName.KEY_DOWN, handleKeyDown);
      return () => {
        document.removeEventListener(KeyboardEventName.KEY_DOWN, handleKeyDown);
      };
    }
  }, [handleKeyDown, enabled]);

  return {
    formatShortcut,
    matchesShortcut,
  };
}

/**
 * Hook for editor-specific keyboard shortcuts
 * @param actions Object containing action callbacks
 * @param enabled Whether shortcuts are enabled
 * @returns Shortcut management utilities
 */
export function useEditorShortcuts(
  actions: {
    nextScreen?: () => void;
    previousScreen?: () => void;
    firstScreen?: () => void;
    lastScreen?: () => void;
    togglePreview?: () => void;
    save?: () => void;
    undo?: () => void;
    redo?: () => void;
    deleteField?: () => void;
    escape?: () => void;
    duplicate?: () => void;
    selectAll?: () => void;
    showHelp?: () => void;
  },
  enabled: boolean = true
) {
  const shortcuts: KeyboardShortcut[] = [
    // Navigation
    ...(actions.nextScreen
      ? [
          {
            ...DEFAULT_SHORTCUTS.NEXT_SCREEN,
            action: actions.nextScreen,
          },
        ]
      : []),
    ...(actions.previousScreen
      ? [
          {
            ...DEFAULT_SHORTCUTS.PREV_SCREEN,
            action: actions.previousScreen,
          },
        ]
      : []),
    ...(actions.firstScreen
      ? [
          {
            ...DEFAULT_SHORTCUTS.FIRST_SCREEN,
            action: actions.firstScreen,
          },
        ]
      : []),
    ...(actions.lastScreen
      ? [
          {
            ...DEFAULT_SHORTCUTS.LAST_SCREEN,
            action: actions.lastScreen,
          },
        ]
      : []),

    // Preview
    ...(actions.togglePreview
      ? [
          {
            ...DEFAULT_SHORTCUTS.TOGGLE_PREVIEW,
            action: actions.togglePreview,
          },
        ]
      : []),

    // Editor actions
    ...(actions.save
      ? [
          {
            ...DEFAULT_SHORTCUTS.SAVE,
            action: actions.save,
          },
        ]
      : []),
    ...(actions.undo
      ? [
          {
            ...DEFAULT_SHORTCUTS.UNDO,
            action: actions.undo,
          },
        ]
      : []),
    ...(actions.redo
      ? [
          {
            ...DEFAULT_SHORTCUTS.REDO,
            action: actions.redo,
          },
        ]
      : []),

    // Field management
    ...(actions.deleteField
      ? [
          {
            ...DEFAULT_SHORTCUTS.DELETE_FIELD,
            action: actions.deleteField,
          },
        ]
      : []),
    ...(actions.escape
      ? [
          {
            ...DEFAULT_SHORTCUTS.ESCAPE,
            action: actions.escape,
          },
        ]
      : []),

    // Quick actions
    ...(actions.duplicate
      ? [
          {
            ...DEFAULT_SHORTCUTS.DUPLICATE,
            action: actions.duplicate,
          },
        ]
      : []),
    ...(actions.selectAll
      ? [
          {
            ...DEFAULT_SHORTCUTS.SELECT_ALL,
            action: actions.selectAll,
          },
        ]
      : []),

    // Help
    ...(actions.showHelp
      ? [
          {
            ...DEFAULT_SHORTCUTS.HELP,
            action: actions.showHelp,
          },
        ]
      : []),
  ];

  return useKeyboardShortcuts(shortcuts, enabled);
}

/**
 * Gets all available shortcuts with their descriptions
 * @param actions Available actions
 * @returns Array of shortcut descriptions
 */
export function getShortcutDescriptions(actions: {
  nextScreen?: boolean;
  previousScreen?: boolean;
  firstScreen?: boolean;
  lastScreen?: boolean;
  togglePreview?: boolean;
  save?: boolean;
  undo?: boolean;
  redo?: boolean;
  deleteField?: boolean;
  escape?: boolean;
  duplicate?: boolean;
  selectAll?: boolean;
  showHelp?: boolean;
}): Array<{ shortcut: string; description: string }> {
  const descriptions: Array<{ shortcut: string; description: string }> = [];

  if (actions.nextScreen) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.NEXT_SCREEN),
      description: DEFAULT_SHORTCUTS.NEXT_SCREEN.description,
    });
  }

  if (actions.previousScreen) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.PREV_SCREEN),
      description: DEFAULT_SHORTCUTS.PREV_SCREEN.description,
    });
  }

  if (actions.firstScreen) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.FIRST_SCREEN),
      description: DEFAULT_SHORTCUTS.FIRST_SCREEN.description,
    });
  }

  if (actions.lastScreen) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.LAST_SCREEN),
      description: DEFAULT_SHORTCUTS.LAST_SCREEN.description,
    });
  }

  if (actions.togglePreview) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.TOGGLE_PREVIEW),
      description: DEFAULT_SHORTCUTS.TOGGLE_PREVIEW.description,
    });
  }

  if (actions.save) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.SAVE),
      description: DEFAULT_SHORTCUTS.SAVE.description,
    });
  }

  if (actions.undo) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.UNDO),
      description: DEFAULT_SHORTCUTS.UNDO.description,
    });
  }

  if (actions.redo) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.REDO),
      description: DEFAULT_SHORTCUTS.REDO.description,
    });
  }

  if (actions.deleteField) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.DELETE_FIELD),
      description: DEFAULT_SHORTCUTS.DELETE_FIELD.description,
    });
  }

  if (actions.escape) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.ESCAPE),
      description: DEFAULT_SHORTCUTS.ESCAPE.description,
    });
  }

  if (actions.duplicate) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.DUPLICATE),
      description: DEFAULT_SHORTCUTS.DUPLICATE.description,
    });
  }

  if (actions.selectAll) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.SELECT_ALL),
      description: DEFAULT_SHORTCUTS.SELECT_ALL.description,
    });
  }

  if (actions.showHelp) {
    descriptions.push({
      shortcut: formatShortcut(DEFAULT_SHORTCUTS.HELP),
      description: DEFAULT_SHORTCUTS.HELP.description,
    });
  }

  return descriptions;
}
