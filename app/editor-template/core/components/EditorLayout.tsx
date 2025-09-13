import { useEffect, useState } from 'react';
import { Button, Layout, Page } from '~/components';
import { StyleSidebar } from '../../layout/components/StyleSidebar';
import {
  EDITOR_CONTAINER_CSS_CLASS,
  EDITOR_CONTAINER_TEST_ID,
  QUIZ_EDITOR_PAGE_TITLE,
  STYLE_MODE_TOGGLE_EMOJI,
  STYLE_MODE_TOGGLE_ENTER_TITLE,
  STYLE_MODE_TOGGLE_EXIT_TITLE,
  STYLE_MODE_TOGGLE_WRAPPER_CSS_CLASS,
} from '../../layout/constants/layout.constants';
import { BUTTON_PROPS, EDITOR_STATE_DEFAULTS } from '../constants/editor-layout.constants';
import { FieldAssignmentProvider, useFieldAssignment } from '../contexts/FieldAssignmentContext';
import { useEditorState } from '../hooks/useEditorState';
import styles from '../styles/EditorLayout.module.scss';
import type { QuizContainer } from '../types/core-editor.types';
import {
  createEditorStateForSidebar,
  findSelectedContainer,
  toggleStyleMode,
  updateEditorStateWithContainer,
} from '../utils/editor-layout.utils';
import { Canvas } from './Canvas';
import ScreenNavigator from './ScreenNavigator';
import { Sidebar } from './Sidebar';

/**
 * Main editor layout component that orchestrates the quiz editor interface
 *
 * Provides the primary layout structure for the quiz editor with:
 * - Main editing sidebar for container properties
 * - Canvas area for visual editing
 * - Optional style sidebar for visual styling
 * - Toggle button for switching between normal and style editing modes
 * - Automatic preview mode activation when style editor is opened
 *
 * @component
 * @returns The complete editor layout with all editing panels
 *
 * @example
 * ```tsx
 * <EditorLayout />
 * ```
 */
export function EditorLayout() {
  return (
    <FieldAssignmentProvider>
      <EditorContent />
    </FieldAssignmentProvider>
  );
}

/**
 * Inner editor content component that manages style mode and preview mode synchronization
 *
 * Handles the style mode state and automatically enables preview mode when style editor is open.
 * This component is separate to allow access to the FieldAssignmentContext hooks.
 *
 * @component
 * @returns The editor content with style mode management
 */
function EditorContent() {
  const {
    setPreviewMode,
    loadAssignments,
    assignments,
    currentScreenIndex,
    totalScreens,
    currentTemplateId,
    switchToScreen,
  } = useFieldAssignment();
  const { state, setState } = useEditorState(loadAssignments);
  const [isStyleModeActive, setIsStyleModeActive] = useState<boolean>(
    EDITOR_STATE_DEFAULTS.INITIAL_STYLE_MODE
  );
  const [isHydrated, setIsHydrated] = useState(false);

  // Prevent hydration mismatch by ensuring client-side rendering consistency
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const selectedContainer = findSelectedContainer(state.containers, state.selectedContainerId);

  /**
   * Updates a container with new properties
   * @param containerId - The ID of the container to update
   * @param updates - The properties to update
   */
  const handleUpdateContainer = (containerId: string, updates: Partial<QuizContainer>) => {
    setState(updateEditorStateWithContainer(state, containerId, updates));
  };

  /**
   * Handles the style mode toggle and automatically enables/disables preview mode
   */
  const handleStyleModeToggle = () => {
    toggleStyleMode(isStyleModeActive, setIsStyleModeActive, setPreviewMode);
  };

  return isHydrated ? (
    <Page title={QUIZ_EDITOR_PAGE_TITLE}>
      <Layout>
        {/* Screen Navigator - only show if we have multiple screens */}
        {totalScreens > 1 && currentTemplateId && (
          <ScreenNavigator
            quizId={currentTemplateId}
            currentScreenIndex={currentScreenIndex}
            totalScreens={totalScreens}
            onScreenChange={switchToScreen}
            onLayoutCopied={() => {
              // Refresh the current view after layout is copied
              window.location.reload();
            }}
            onScreenMadeCustom={() => {
              // Refresh the current view after screen is made custom
              window.location.reload();
            }}
          />
        )}

        <div
          className={`${styles[EDITOR_CONTAINER_CSS_CLASS]} ${isStyleModeActive ? styles.withStyleSidebar : ''}`}
          data-testid={EDITOR_CONTAINER_TEST_ID}
        >
          <Sidebar
            selectedContainer={selectedContainer}
            onUpdateContainer={handleUpdateContainer}
            editorState={createEditorStateForSidebar(state.containers, state.currentTemplateId)}
            fieldAssignments={assignments}
          />
          <div className={styles.canvasArea}>
            <Canvas state={state} setState={setState} />
          </div>
          {isStyleModeActive && <StyleSidebar selectedContainer={selectedContainer} />}

          <div className={styles[STYLE_MODE_TOGGLE_WRAPPER_CSS_CLASS]}>
            <Button
              variant={BUTTON_PROPS.VARIANT}
              onClick={handleStyleModeToggle}
              accessibilityLabel={
                isStyleModeActive ? STYLE_MODE_TOGGLE_EXIT_TITLE : STYLE_MODE_TOGGLE_ENTER_TITLE
              }
              size={BUTTON_PROPS.SIZE}
            >
              {STYLE_MODE_TOGGLE_EMOJI}
            </Button>
          </div>
        </div>
      </Layout>
    </Page>
  ) : null;
}
