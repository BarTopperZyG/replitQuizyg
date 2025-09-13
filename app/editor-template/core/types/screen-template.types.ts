import type { JsonFieldAssignment, QuizContainer } from './core-editor.types';

/**
 * Global component that appears on all screens
 * @interface GlobalComponent
 */
export interface GlobalComponent {
  /** Unique identifier for the global component */
  id: string;
  /** Component type (button, progress-bar, percentage) */
  type: 'button' | 'progress-bar' | 'percentage';
  /** Container definition for positioning and sizing */
  container: QuizContainer;
  /** Field assignment for this global component */
  fieldAssignment: JsonFieldAssignment;
  /** Whether this component is visible on all screens */
  visible: boolean;
  /** Z-index for layering (higher values appear on top) */
  zIndex: number;
}

/**
 * Screen-specific styles for a single screen
 * @interface ScreenStyles
 */
export interface ScreenStyles {
  /** Background color for the screen */
  backgroundColor?: string;
  /** Background image URL */
  backgroundImage?: string;
  /** Screen-specific CSS custom properties */
  customProperties?: Record<string, string>;
  /** Screen-specific animations */
  animations?: Record<string, string>;
  /** Screen-specific responsive breakpoints */
  breakpoints?: Record<string, Record<string, string>>;
}

/**
 * Global styles that apply to all screens
 * @interface GlobalStyles
 */
export interface GlobalStyles {
  /** Global theme colors */
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
    text?: string;
  };
  /** Global typography settings */
  typography?: {
    fontFamily?: string;
    baseFontSize?: number;
    headingFontFamily?: string;
  };
  /** Global spacing system */
  spacing?: {
    unit?: number;
    scale?: number;
  };
  /** Global CSS custom properties */
  customProperties?: Record<string, string>;
}

/**
 * Template for a single screen with its UI and styling
 * @interface ScreenTemplate
 */
export interface ScreenTemplate {
  /** Screen index (0-based) */
  screenIndex: number;
  /** Screen name for identification */
  name: string;
  /** UI containers specific to this screen (with embedded field assignments) */
  containers: QuizContainer[];
  /** Screen-specific styles */
  styles: ScreenStyles;
  /** Whether this screen is active/enabled */
  active: boolean;
  /** Creation timestamp */
  createdAt: number;
  /** Last update timestamp */
  updatedAt: number;
  /** Which screen this layout was copied from (null = original/custom) */
  layoutSource?: number | null;
  /** Whether this screen uses a custom layout (true) or shared layout (false) */
  isCustomLayout: boolean;
  /** Path to question data in JSON (e.g., "questions[0]") */
  questionDataPath: string;
}

/**
 * Multi-screen template that can save each screen separately
 * @interface MultiScreenTemplate
 */
export interface MultiScreenTemplate {
  /** Unique template identifier */
  id: string;
  /** Template title for display */
  title: string;
  /** Brand name for categorization */
  brand: string;
  /** Template description */
  description?: string;
  /** Array of screen templates */
  screens: ScreenTemplate[];
  /** Global components that appear on all screens */
  globalComponents: GlobalComponent[];
  /** Global styles applied to all screens */
  globalStyles: GlobalStyles;
  /** Total number of screens in this template */
  totalScreens: number;
  /** Creation timestamp */
  createdAt: number;
  /** Last update timestamp */
  updatedAt: number;
}

/**
 * Screen template save options
 * @interface ScreenTemplateSaveOptions
 */
export interface ScreenTemplateSaveOptions {
  /** Whether to save only the current screen */
  currentScreenOnly?: boolean;
  /** Whether to save all screens */
  saveAllScreens?: boolean;
  /** Whether to include global components */
  includeGlobalComponents?: boolean;
  /** Whether to update existing template or create new one */
  updateExisting?: boolean;
}

/**
 * Screen template load options
 * @interface ScreenTemplateLoadOptions
 */
export interface ScreenTemplateLoadOptions {
  /** Whether to load only the current screen */
  currentScreenOnly?: boolean;
  /** Whether to load all screens */
  loadAllScreens?: boolean;
  /** Whether to include global components */
  includeGlobalComponents?: boolean;
  /** Whether to merge with existing data */
  mergeWithExisting?: boolean;
}

/**
 * Screen template validation result
 * @interface ScreenTemplateValidationResult
 */
export interface ScreenTemplateValidationResult {
  /** Whether the template is valid */
  valid: boolean;
  /** Array of validation errors */
  errors: string[];
  /** Array of validation warnings */
  warnings: string[];
}

/**
 * Screen template comparison result
 * @interface ScreenTemplateComparisonResult
 */
export interface ScreenTemplateComparisonResult {
  /** Whether the templates are identical */
  identical: boolean;
  /** Differences found between templates */
  differences: {
    screens: {
      added: number[];
      removed: number[];
      modified: number[];
    };
    globalComponents: {
      added: string[];
      removed: string[];
      modified: string[];
    };
    styles: {
      globalChanged: boolean;
      screenChanged: number[];
    };
  };
}

/**
 * Screen template export options
 * @interface ScreenTemplateExportOptions
 */
export interface ScreenTemplateExportOptions {
  /** Export format */
  format: 'json' | 'yaml' | 'xml';
  /** Whether to include metadata */
  includeMetadata?: boolean;
  /** Whether to include global components */
  includeGlobalComponents?: boolean;
  /** Whether to include styles */
  includeStyles?: boolean;
  /** Whether to minify the output */
  minify?: boolean;
}

/**
 * Screen template import options
 * @interface ScreenTemplateImportOptions
 */
export interface ScreenTemplateImportOptions {
  /** Whether to validate before importing */
  validate?: boolean;
  /** Whether to merge with existing templates */
  merge?: boolean;
  /** Whether to overwrite existing templates */
  overwrite?: boolean;
  /** Whether to preserve original IDs */
  preserveIds?: boolean;
}
