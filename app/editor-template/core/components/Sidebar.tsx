import { useEffect, useMemo, useState } from 'react';
import {
  BlockStack,
  Button,
  Divider,
  InlineStack,
  SidebarToggle,
  Text,
  TextField,
} from '~/components';
import { getUploadedJsonFromStorage } from '~/utils/localStorage.utils';
import { ComponentsViewer, PageAwareJsonViewer } from '../../fields/shared';
import {
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_WIDTH,
} from '../../layout/constants/container.constants';
import {
  SIDEBAR_COLLAPSED_CLASS,
  SIDEBAR_EXPANDED_CLASS,
  SIDEBAR_TOGGLE_BUTTON_LABEL,
} from '../../layout/constants/layout.constants';
import {
  Alignment,
  COMPONENTS_TAB,
  DEFAULT_X_POSITION,
  DEFAULT_Y_POSITION,
  DEFAULT_Z_INDEX,
  EMPTY_LABEL,
  FLEX_ONE_STYLE,
  GapSize,
  HEIGHT_FIELD,
  HEIGHT_LABEL,
  HtmlElement,
  JSON_TAB,
  POSITION_SECTION_LABEL,
  PROPERTIES_TAB,
  SIDEBAR_TEST_ID,
  SIZE_SECTION_LABEL,
  TextVariant,
  WIDTH_FIELD,
  WIDTH_LABEL,
  X_POSITION_FIELD,
  X_POSITION_LABEL,
  Y_POSITION_FIELD,
  Y_POSITION_LABEL,
  Z_INDEX_FIELD,
  Z_INDEX_LABEL,
} from '../constants/editor-core.constants';
import { useFieldAssignment } from '../contexts/FieldAssignmentContext';
import sharedStyles from '../styles/shared/BaseSidebar.module.scss';
import type { QuizContainer } from '../types/core-editor.types';
import {
  calculateScreenLimits,
  createLabeledFieldContainer,
  createNavigationButtonStyle,
  createNumericFieldProps,
  extractBaseFieldPath,
  extractQuestionInfo,
  getQuestionDataByIndex,
  getQuestionNumber,
  handleContainerPositionChange,
  handleContainerSizeChange,
  renderTabButtons,
} from '../utils/sidebar.utils';

import {
  BUTTON_CONFIG,
  FIELD_CONSTRAINTS,
  QUESTION_NAVIGATION_STYLES,
  QUESTION_NAVIGATION_TEXT,
  TAB_CONFIG,
  UI_CONSTANTS,
} from '../constants/sidebar.constants';
/**
 * Props for the Sidebar component
 * @interface SidebarProps
 */
interface SidebarProps {
  /** The currently selected container to edit, or null if none selected */
  selectedContainer: QuizContainer | null;
  /** Callback function to update container properties */
  onUpdateContainer: (containerId: string, updates: Partial<QuizContainer>) => void;
  /** Current editor state for saving */
  editorState: {
    containers: QuizContainer[];
    currentTemplateId: string | null;
  };
}

/**
 * Main editor sidebar component for quiz container editing
 *
 * Provides comprehensive editing capabilities for quiz containers including:
 * - Properties tab for position, size, and styling
 * - JSON tab for raw data editing
 * - Components tab for adding new elements
 * - Collapsible interface with toggle functionality
 * - Preview mode switching for testing
 *
 * @component
 * @param props - The component props
 * @returns A collapsible sidebar with tabbed editing interface
 *
 * @example
 * ```tsx
 * <Sidebar
 *   selectedContainer={selectedContainer}
 *   onUpdateContainer={handleContainerUpdate}
 * />
 * ```
 */
export function Sidebar({ selectedContainer, onUpdateContainer, editorState }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<string>(PROPERTIES_TAB);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const {
    assignments,
    updateFieldValue,
    currentQuestionIndex,
    navigateToQuestion,
    totalQuestions,
    setTotalQuestions,
    saveCurrentScreen,
  } = useFieldAssignment();

  /**
   * Handles saving the current template state
   */
  const handleSave = () => {
    // Use the screen-based save functionality instead of the old template system
    saveCurrentScreen(editorState.currentTemplateId || undefined, editorState.containers);
  };

  /**
   * Handles the collapse/expand toggle for the sidebar
   */
  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  /**
   * Updates position properties (x, y, zIndex) of the selected container
   */
  const handlePositionChange = (
    field: typeof X_POSITION_FIELD | typeof Y_POSITION_FIELD | typeof Z_INDEX_FIELD,
    value: number
  ) => {
    if (!selectedContainer) return;
    handleContainerPositionChange(selectedContainer, field, value, onUpdateContainer);
  };

  /**
   * Updates size properties (width, height) of the selected container
   */
  const handleSizeChange = (field: typeof WIDTH_FIELD | typeof HEIGHT_FIELD, value: number) => {
    if (!selectedContainer) return;
    const fieldType = field === WIDTH_FIELD ? 'width' : 'height';
    handleContainerSizeChange(selectedContainer, fieldType, value, onUpdateContainer);
  };

  const displayValues = selectedContainer || {
    position: { x: DEFAULT_X_POSITION, y: DEFAULT_Y_POSITION, zIndex: DEFAULT_Z_INDEX },
    size: {
      width: DEFAULT_CONTAINER_WIDTH,
      height: DEFAULT_CONTAINER_HEIGHT,
    },
    properties: {},
  };

  const screenLimits = calculateScreenLimits(selectedContainer);

  const questionInfo = useMemo(() => {
    const uploadedFile = getUploadedJsonFromStorage();
    return extractQuestionInfo(uploadedFile?.content);
  }, []);

  useEffect(() => {
    if (questionInfo.hasData) {
      setTotalQuestions(questionInfo.count);
    }
  }, [questionInfo.count, questionInfo.hasData, setTotalQuestions]);

  /**
   * Gets field data for a specific question index
   */
  const getQuestionData = (questionIndex: number) => {
    const uploadedFile = getUploadedJsonFromStorage();
    return getQuestionDataByIndex(uploadedFile?.content, questionIndex);
  };

  const currentQuestionData = useMemo(
    () => getQuestionData(currentQuestionIndex),
    [currentQuestionIndex]
  );

  /**
   * Updates field assignments when question changes (safe field data switching)
   */
  useEffect(() => {
    if (totalQuestions > 1 && currentQuestionData && assignments.length > 0) {
      assignments.forEach(assignment => {
        const baseFieldPath = extractBaseFieldPath(assignment.fieldPath);

        if (currentQuestionData && typeof currentQuestionData === 'object') {
          const questionObj = currentQuestionData as Record<string, unknown>;
          if (baseFieldPath in questionObj) {
            const newValue = questionObj[baseFieldPath];

            if (assignment.fieldValue !== newValue) {
              updateFieldValue(assignment.fieldPath, newValue);
            }
          }
        }
      });
    }
  }, [currentQuestionIndex, totalQuestions, currentQuestionData, updateFieldValue, assignments]);

  const renderPropertiesTab = () => (
    <BlockStack gap={GapSize.EXTRA_LARGE}>
      <BlockStack gap={GapSize.LARGE}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {POSITION_SECTION_LABEL}
        </Text>
        <InlineStack gap={GapSize.MEDIUM} align={Alignment.START}>
          {createLabeledFieldContainer(
            X_POSITION_LABEL,
            <TextField
              {...createNumericFieldProps(
                EMPTY_LABEL,
                displayValues.position.x,
                value => handlePositionChange(X_POSITION_FIELD, value),
                !selectedContainer,
                FIELD_CONSTRAINTS.MIN_POSITION,
                screenLimits.maxX,
                UI_CONSTANTS.PERCENTAGE_SUFFIX
              )}
            />,
            FLEX_ONE_STYLE
          )}
          {createLabeledFieldContainer(
            Y_POSITION_LABEL,
            <TextField
              {...createNumericFieldProps(
                EMPTY_LABEL,
                displayValues.position.y,
                value => handlePositionChange(Y_POSITION_FIELD, value),
                !selectedContainer,
                FIELD_CONSTRAINTS.MIN_POSITION,
                screenLimits.maxY,
                UI_CONSTANTS.PERCENTAGE_SUFFIX
              )}
            />,
            FLEX_ONE_STYLE
          )}
        </InlineStack>
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>{Z_INDEX_LABEL}</span>
          <TextField
            {...createNumericFieldProps(
              EMPTY_LABEL,
              displayValues.position.zIndex || DEFAULT_Z_INDEX,
              value => handlePositionChange(Z_INDEX_FIELD, value),
              !selectedContainer,
              FIELD_CONSTRAINTS.MIN_Z_INDEX,
              FIELD_CONSTRAINTS.MAX_Z_INDEX
            )}
          />
        </div>
      </BlockStack>

      <Divider />

      <BlockStack gap={GapSize.LARGE}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {SIZE_SECTION_LABEL}
        </Text>
        <InlineStack gap={GapSize.MEDIUM} align={Alignment.START}>
          {createLabeledFieldContainer(
            WIDTH_LABEL,
            <TextField
              {...createNumericFieldProps(
                EMPTY_LABEL,
                displayValues.size.width,
                value => handleSizeChange(WIDTH_FIELD, value),
                !selectedContainer,
                FIELD_CONSTRAINTS.MIN_SIZE,
                screenLimits.maxWidth,
                UI_CONSTANTS.PERCENTAGE_SUFFIX
              )}
            />,
            FLEX_ONE_STYLE
          )}
          {createLabeledFieldContainer(
            HEIGHT_LABEL,
            <TextField
              {...createNumericFieldProps(
                EMPTY_LABEL,
                displayValues.size.height,
                value => handleSizeChange(HEIGHT_FIELD, value),
                !selectedContainer,
                FIELD_CONSTRAINTS.MIN_SIZE,
                screenLimits.maxHeight,
                UI_CONSTANTS.PERCENTAGE_SUFFIX
              )}
            />,
            FLEX_ONE_STYLE
          )}
        </InlineStack>
      </BlockStack>
    </BlockStack>
  );

  const collapsedStateClass = isCollapsed ? SIDEBAR_COLLAPSED_CLASS : SIDEBAR_EXPANDED_CLASS;
  const sidebarClassName = `${sharedStyles.sidebar} ${sharedStyles[collapsedStateClass] || ''}`;

  return (
    <div className={sidebarClassName} data-testid={SIDEBAR_TEST_ID}>
      <div className={sharedStyles.sidebarToggleWrapper}>
        <InlineStack align={UI_CONSTANTS.SPACE_BETWEEN_ALIGNMENT}>
          <SidebarToggle
            isCollapsed={isCollapsed}
            onToggle={handleToggleCollapse}
            accessibilityLabel={SIDEBAR_TOGGLE_BUTTON_LABEL}
          />
          {!isCollapsed && (
            <div className={sharedStyles.addContainerButton}>
              <Button
                variant={BUTTON_CONFIG.SAVE_VARIANT}
                size={BUTTON_CONFIG.SAVE_SIZE}
                onClick={handleSave}
                accessibilityLabel={BUTTON_CONFIG.SAVE_LABEL}
              >
                {BUTTON_CONFIG.SAVE_TEXT}
              </Button>
            </div>
          )}
        </InlineStack>
      </div>

      {!isCollapsed && (
        <>
          <div className={sharedStyles.tabNavigation}>
            {renderTabButtons(
              TAB_CONFIG.TABS as ReadonlyArray<{ readonly value: string; readonly label: string }>,
              activeTab,
              setActiveTab,
              sharedStyles.tabButton,
              sharedStyles.tabButtonActive
            )}
          </div>

          {activeTab === JSON_TAB && totalQuestions > 1 && (
            <div style={QUESTION_NAVIGATION_STYLES.CONTAINER}>
              <button
                onClick={() => navigateToQuestion(Math.max(0, currentQuestionIndex - 1))}
                disabled={currentQuestionIndex === 0}
                style={createNavigationButtonStyle(
                  currentQuestionIndex === 0,
                  QUESTION_NAVIGATION_STYLES.BUTTON_BASE,
                  QUESTION_NAVIGATION_STYLES.BUTTON_ENABLED,
                  QUESTION_NAVIGATION_STYLES.BUTTON_DISABLED
                )}
              >
                {QUESTION_NAVIGATION_TEXT.PREVIOUS}
              </button>

              <span style={QUESTION_NAVIGATION_STYLES.QUESTION_TEXT}>
                {QUESTION_NAVIGATION_TEXT.QUESTION_PREFIX} {getQuestionNumber(currentQuestionIndex)}
                {QUESTION_NAVIGATION_TEXT.QUESTION_SEPARATOR}
                {totalQuestions}
              </span>

              <button
                onClick={() =>
                  navigateToQuestion(Math.min(totalQuestions - 1, currentQuestionIndex + 1))
                }
                disabled={currentQuestionIndex === totalQuestions - 1}
                style={createNavigationButtonStyle(
                  currentQuestionIndex === totalQuestions - 1,
                  QUESTION_NAVIGATION_STYLES.BUTTON_BASE,
                  QUESTION_NAVIGATION_STYLES.BUTTON_ENABLED,
                  QUESTION_NAVIGATION_STYLES.BUTTON_DISABLED
                )}
              >
                {QUESTION_NAVIGATION_TEXT.NEXT}
              </button>
            </div>
          )}

          <div className={sharedStyles.tabContentNoPadding}>
            {activeTab === PROPERTIES_TAB && (
              <div className={sharedStyles.tabContent}>{renderPropertiesTab()}</div>
            )}
            {activeTab === JSON_TAB && <PageAwareJsonViewer />}
            {activeTab === COMPONENTS_TAB && (
              <div className={sharedStyles.tabContent}>
                <ComponentsViewer />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
