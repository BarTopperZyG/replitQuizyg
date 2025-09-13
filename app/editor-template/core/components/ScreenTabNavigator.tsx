import { Text } from '~/components';
import { HtmlElement, TextVariant } from '../constants/editor-core.constants';
import { TAB_STYLES } from '../constants/screen-tab-navigator.constants';
import { useFieldAssignment } from '../contexts/FieldAssignmentContext';
import styles from '../styles/ScreenTabNavigator.module.scss';
import {
  areTabsDisabled,
  generateScreenInfoText,
  generateScreenLabel,
  generateTabTitle,
  getDisplayScreenCount,
  getTabActiveClass,
  shouldShowScreenInfo,
} from '../utils/screen-tab-navigator.utils';

/**
 * Screen Tab Navigator component for visual navigation between quiz screens
 *
 * Displays each screen as a clickable tab (Screen 1, Screen 2, etc.) for
 * visual navigation only. This navigation does NOT modify field assignments
 * or component data, ensuring components remain stable when switching screens.
 *
 * This provides a purely visual way to navigate between different screen views
 * without the side effects that caused components to change unexpectedly.
 *
 * Terminology:
 * - Screen: Individual questions[i] with its own question data
 * - Screen Group: Array of screens with navigation rules
 * - Template: Container layout that stays consistent across screens
 *
 * @component
 * @returns Tab-based visual screen navigation controls
 */
export function ScreenTabNavigator() {
  const { currentScreenIndex, totalScreens, setCurrentScreenIndex } = useFieldAssignment();

  const screenCount = getDisplayScreenCount(totalScreens);

  return (
    <div className={styles.screenTabNavigator}>
      <div className={styles.tabContainer}>
        {Array.from({ length: screenCount }, (_, index) => (
          <button
            key={index}
            className={`${styles.screenTab} ${getTabActiveClass(
              index,
              currentScreenIndex,
              styles[TAB_STYLES.ACTIVE_TAB]
            )}`}
            onClick={() => setCurrentScreenIndex(index)}
            disabled={areTabsDisabled(screenCount)}
            title={generateTabTitle(index)}
          >
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              {generateScreenLabel(index)}
            </Text>
          </button>
        ))}
      </div>

      {shouldShowScreenInfo(screenCount) && (
        <div className={styles.screenInfo}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {generateScreenInfoText(screenCount)}
          </Text>
        </div>
      )}
    </div>
  );
}
