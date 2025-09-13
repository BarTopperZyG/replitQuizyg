import { useCallback, useState } from 'react';
import { BlockStack, Card, Text } from '~/components';
import { Container } from '../../layout/components/Container';
import { EMPTY_ARRAY_LENGTH } from '../../layout/constants/container.constants';
import {
  DROP_MESSAGES,
  ERROR_MESSAGES,
  THEME_DEFAULTS,
} from '../constants/canvas-layout.constants';
import {
  CANVAS_CSS_CLASS,
  CANVAS_TEST_ID,
  NO_CONTAINERS_MESSAGE,
  SUBDUED_TEXT_TONE,
} from '../constants/canvas.constants';
import {
  Alignment,
  DRAG_DATA_TYPE,
  DROP_EFFECT_COPY,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../constants/editor-core.constants';
import { useFieldAssignment } from '../contexts/FieldAssignmentContext';
import { useEditorState } from '../hooks/useEditorState';
import styles from '../styles/Canvas.module.scss';
import type { EditorState, JsonField, QuizContainer } from '../types/core-editor.types';
import { calculateDropPosition } from '../utils/canvas.utils';
import {
  addContainerFromField,
  deleteContainer,
  duplicateContainer,
  selectContainer,
  updateContainerPosition,
  updateContainerSize,
} from '../utils/editor.utils';

/**
 * Props for the Canvas component
 * @interface CanvasProps
 */
interface CanvasProps {
  /** Optional external editor state to use instead of internal state */
  state?: EditorState;
  /** Optional external state setter to use instead of internal setter */
  setState?: (state: EditorState) => void;
}

/**
 * Canvas component for the quiz editor workspace
 *
 * Provides the main editing area where users can:
 * - View and manage quiz containers
 * - Add new containers with smart positioning
 * - Drag containers to reposition them
 * - Resize containers using handles
 * - Select containers for editing
 * - Save container layouts as templates
 *
 * The component supports both internal state management (standalone mode)
 * and external state management (controlled mode) for flexible integration.
 *
 * @component
 * @param {CanvasProps} props - The component props
 * @returns {JSX.Element} The canvas workspace with containers and controls
 *
 * @example
 * ```tsx
 * // Standalone mode (internal state)
 * <Canvas />
 *
 * // Controlled mode (external state)
 * <Canvas
 *   state={editorState}
 *   setState={setEditorState}
 * />
 * ```
 */
export function Canvas({ state: externalState, setState: externalSetState }: CanvasProps = {}) {
  const { state: internalState, setState: internalSetState } = useEditorState();
  const { isPreviewMode, themeStyles, assignFieldToContainer, assignments } = useFieldAssignment();
  const [isDragOver, setIsDragOver] = useState(false);

  const state = externalState || internalState;
  const setState = externalSetState || internalSetState;

  /**
   * Selects a container for editing
   * @param containerId - ID of container to select
   */
  const handleSelectContainer = (containerId: string) => {
    setState(selectContainer(state, containerId));
  };

  const handleResizeContainer = (containerId: string, size: { width: number; height: number }) => {
    setState(updateContainerSize(state, containerId, size));
  };

  const handleMoveContainer = (containerId: string, position: { x: number; y: number }) => {
    setState(updateContainerPosition(state, containerId, position));
  };

  const handleDeleteContainer = (containerId: string) => {
    setState(deleteContainer(state, containerId));
  };

  const handleDuplicateContainer = (containerId: string) => {
    setState(duplicateContainer(state, containerId));
  };

  /**
   * Handles field drop on canvas to create new containers
   * @param event - The drag event
   */
  const handleCanvasDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragOver(false);

      try {
        const fieldData = event.dataTransfer.getData(DRAG_DATA_TYPE);
        if (!fieldData) {
          return;
        }

        const field: JsonField = JSON.parse(fieldData);
        const canvasRect = event.currentTarget.getBoundingClientRect();
        const pixelPosition = {
          x: Math.max(0, event.clientX - canvasRect.left),
          y: Math.max(0, event.clientY - canvasRect.top),
        };

        const dropPosition = calculateDropPosition(pixelPosition, canvasRect);
        const newState = addContainerFromField(state, field, dropPosition);
        const newContainer = newState.containers[newState.containers.length - 1];

        setState(newState);
        assignFieldToContainer(newContainer.id, field);

        // Field assignments are automatically saved to quiz via auto-save mechanism
        // No need to manually save to unified template
      } catch {
        console.error(ERROR_MESSAGES.CONTAINER_CREATION_ERROR);
      }
    },
    [state, setState, assignFieldToContainer, assignments]
  );

  /**
   * Handles drag over canvas for drop zone feedback
   */
  const handleCanvasDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = DROP_EFFECT_COPY;
    }
    setIsDragOver(true);
  }, []);

  /**
   * Handles drag leave canvas
   */
  const handleCanvasDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  }, []);

  const hasContainers = state.containers.length > EMPTY_ARRAY_LENGTH;

  const themeCustomProperties: React.CSSProperties = {
    '--theme-primary-color': themeStyles?.primaryColor || THEME_DEFAULTS.PRIMARY_COLOR,
    '--theme-secondary-color': themeStyles?.secondaryColor || THEME_DEFAULTS.SECONDARY_COLOR,
    '--theme-text-color': themeStyles?.textColor || THEME_DEFAULTS.TEXT_COLOR,
    '--theme-background-color': themeStyles?.backgroundColor || THEME_DEFAULTS.BACKGROUND_COLOR,
    '--theme-font-family': themeStyles?.fontFamily || THEME_DEFAULTS.FONT_FAMILY,
    '--theme-font-size': themeStyles?.fontSize || THEME_DEFAULTS.FONT_SIZE,
    '--theme-font-weight': themeStyles?.fontWeight || THEME_DEFAULTS.FONT_WEIGHT,
    '--theme-border-radius': themeStyles?.borderRadius || THEME_DEFAULTS.BORDER_RADIUS,
    '--theme-spacing': themeStyles?.spacing || THEME_DEFAULTS.SPACING,
    '--theme-shadow': themeStyles?.shadow || THEME_DEFAULTS.SHADOW,
  } as React.CSSProperties;

  const canvasStyle = {
    ...themeCustomProperties,
    ...(isPreviewMode
      ? {
          backgroundColor: themeStyles?.backgroundColor || THEME_DEFAULTS.BACKGROUND_COLOR,
          backgroundImage: 'none',
        }
      : {}),
  };

  const canvasClassName = `${styles[CANVAS_CSS_CLASS]} ${isDragOver ? styles.dragOver : ''}`.trim();

  return (
    <div
      className={canvasClassName}
      data-testid={CANVAS_TEST_ID}
      style={canvasStyle}
      onDrop={handleCanvasDrop}
      onDragOver={handleCanvasDragOver}
      onDragLeave={handleCanvasDragLeave}
    >
      {!hasContainers ? (
        <Card>
          <BlockStack gap={GapSize.EXTRA_LARGE} align={Alignment.CENTER}>
            <Text
              variant={TextVariant.HEADING_MD}
              as={HtmlElement.HEADING_4}
              tone={SUBDUED_TEXT_TONE}
            >
              {isDragOver ? DROP_MESSAGES.DROP_FIELD_HERE : NO_CONTAINERS_MESSAGE}
            </Text>
          </BlockStack>
        </Card>
      ) : (
        <>
          {state.containers.map((container: QuizContainer) => (
            <Container
              key={container.id}
              container={container}
              isSelected={state.selectedContainerId === container.id}
              onSelect={handleSelectContainer}
              onResize={handleResizeContainer}
              onMove={handleMoveContainer}
              onDelete={handleDeleteContainer}
              onDuplicate={handleDuplicateContainer}
            />
          ))}
          {isDragOver && <div className={styles.dropHint}>{DROP_MESSAGES.DROP_TO_CREATE}</div>}
        </>
      )}
    </div>
  );
}
