import { TAB_LIMITS, TAB_TEXT } from '../constants/screen-tab-navigator.constants';

/**
 * Ensures minimum screen count for display
 * @param totalScreens - Total number of screens
 * @returns Screen count with minimum of 1
 */
export function getDisplayScreenCount(totalScreens: number): number {
  return Math.max(TAB_LIMITS.MIN_SCREEN_COUNT, totalScreens);
}

/**
 * Determines if tabs should be disabled
 * @param screenCount - Number of screens to display
 * @returns True if tabs should be disabled
 */
export function areTabsDisabled(screenCount: number): boolean {
  return screenCount === TAB_LIMITS.SINGLE_SCREEN_COUNT;
}

/**
 * Determines if screen info should be shown
 * @param screenCount - Number of screens to display
 * @returns True if screen info should be shown
 */
export function shouldShowScreenInfo(screenCount: number): boolean {
  return screenCount > TAB_LIMITS.SINGLE_SCREEN_COUNT;
}

/**
 * Generates tab title for accessibility
 * @param screenIndex - Screen index (0-based)
 * @returns Tab title string
 */
export function generateTabTitle(screenIndex: number): string {
  return `${TAB_TEXT.SWITCH_TO_SCREEN_PREFIX} ${screenIndex + 1}`;
}

/**
 * Generates screen label for tab
 * @param screenIndex - Screen index (0-based)
 * @returns Screen label string
 */
export function generateScreenLabel(screenIndex: number): string {
  return `${TAB_TEXT.SCREEN_PREFIX} ${screenIndex + 1}`;
}

/**
 * Generates screen info text
 * @param screenCount - Number of screens
 * @returns Screen info text
 */
export function generateScreenInfoText(screenCount: number): string {
  return `${screenCount} ${TAB_TEXT.SCREENS_TOTAL_SUFFIX}`;
}

/**
 * Determines if tab should have active styling
 * @param tabIndex - Index of the tab
 * @param currentIndex - Current active screen index
 * @param activeTabClass - CSS class for active tab
 * @returns CSS class string for active state
 */
export function getTabActiveClass(
  tabIndex: number,
  currentIndex: number,
  activeTabClass: string
): string {
  return tabIndex === currentIndex ? activeTabClass : '';
}
