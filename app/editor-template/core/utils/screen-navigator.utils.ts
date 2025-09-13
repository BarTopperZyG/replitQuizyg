import { NAVIGATION_LIMITS } from '../constants/screen-navigator.constants';

/**
 * Determines if navigation should be disabled based on screen state
 * @param currentIndex - Current screen index
 * @param totalScreens - Total number of screens
 * @returns True if navigation should be disabled
 */
export function isNavigationDisabled(currentIndex: number, totalScreens: number): boolean {
  return totalScreens <= NAVIGATION_LIMITS.MIN_SCREENS_FOR_NAVIGATION;
}

/**
 * Determines if previous navigation should be disabled
 * @param currentIndex - Current screen index
 * @param totalScreens - Total number of screens
 * @returns True if previous navigation should be disabled
 */
export function isPreviousDisabled(currentIndex: number, totalScreens: number): boolean {
  return (
    currentIndex === NAVIGATION_LIMITS.FIRST_SCREEN_INDEX ||
    isNavigationDisabled(currentIndex, totalScreens)
  );
}

/**
 * Determines if next navigation should be disabled
 * @param currentIndex - Current screen index
 * @param totalScreens - Total number of screens
 * @returns True if next navigation should be disabled
 */
export function isNextDisabled(currentIndex: number, totalScreens: number): boolean {
  return currentIndex === totalScreens - 1 || isNavigationDisabled(currentIndex, totalScreens);
}

/**
 * Gets the appropriate navigation title based on screen state
 * @param totalScreens - Total number of screens
 * @param titleForMultiple - Title to use when multiple screens exist
 * @param titleForSingle - Title to use when only one screen exists
 * @returns Appropriate title string
 */
export function getNavigationTitle(
  totalScreens: number,
  titleForMultiple: string,
  titleForSingle: string
): string {
  return totalScreens <= NAVIGATION_LIMITS.MIN_SCREENS_FOR_NAVIGATION
    ? titleForSingle
    : titleForMultiple;
}

/**
 * Formats the page display text
 * @param currentIndex - Current screen index (0-based)
 * @param totalScreens - Total number of screens
 * @param pagePrefix - Prefix text for page
 * @param pageSeparator - Separator between current and total
 * @returns Formatted page display text
 */
export function formatPageDisplay(
  currentIndex: number,
  totalScreens: number,
  pagePrefix: string,
  pageSeparator: string
): string {
  const currentPageNumber = currentIndex + 1;
  const baseText = `${pagePrefix} ${currentPageNumber}`;

  return totalScreens > NAVIGATION_LIMITS.MIN_SCREENS_FOR_NAVIGATION
    ? `${baseText}${pageSeparator}${totalScreens}`
    : baseText;
}
