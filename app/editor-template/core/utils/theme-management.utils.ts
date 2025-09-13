/**
 * Theme Management Utility Functions
 * Contains utility functions for theme management operations
 */

import type { ThemeStyles } from '../../theme/types/theme.types';

/**
 * Updates the global theme styles
 * @param {ThemeStyles} currentTheme - Current theme styles
 * @param {Partial<ThemeStyles>} styles - The theme styles to update
 * @returns {ThemeStyles} Updated theme styles
 */
export function updateThemeStyles(
  currentTheme: ThemeStyles,
  styles: Partial<ThemeStyles>
): ThemeStyles {
  return { ...currentTheme, ...styles } as ThemeStyles;
}

/**
 * Gets the current theme styles (identity function for consistency)
 * @param {ThemeStyles} themeStyles - The current theme styles
 * @returns {ThemeStyles} The current theme styles
 */
export function getThemeStyles(themeStyles: ThemeStyles): ThemeStyles {
  return themeStyles;
}
