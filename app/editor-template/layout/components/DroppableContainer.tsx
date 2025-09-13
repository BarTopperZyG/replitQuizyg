import React, { useEffect, useRef, useState } from 'react';
import { Text } from '~/components';
import {
  COMPONENT_LOGO_PATH,
  COMPONENT_PROGRESS_BAR_PATH,
  COMPONENT_PROGRESS_PERCENTAGE_PATH,
  DRAG_DATA_TYPE,
  DROP_EFFECT_COPY,
  DROP_FIELD_HERE_TEXT,
  DROP_TO_REPLACE_FIELD_TEXT,
  HtmlElement,
  POSITION_RELATIVE,
  REMOVE_BUTTON_SYMBOL,
  REMOVE_BUTTON_TITLE_PREFIX,
  TextVariant,
  TYPE_NUMBER,
  TYPE_STRING,
} from '../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../core/contexts/FieldAssignmentContext';
import animationStyles from '../../core/styles/animations.module.scss';
import type { JsonField, QuizContainer } from '../../core/types/core-editor.types';
import {
  AnimationDirection,
  AnimationSpeed,
  AnimationType,
  useFieldAnimation,
} from '../../core/utils/animation.utils';
import { isMediaUrl } from '../../core/utils/editor.utils';
import { ButtonPreview } from '../../fields/button/components/ButtonRenderer';
import { InputPreview } from '../../fields/input/components/InputRenderer';
import { LogoPreview } from '../../fields/media/components';
import { ProgressBarPreview } from '../../fields/progress/components/ProgressBarRenderer';
import { UniversalQuestionRenderer } from '../../fields/questions/components';
import { TextPreview, TitlePreview } from '../../fields/text/components';
import styles from '../styles/DroppableContainer.module.scss';

/**
 * Props interface for the DroppableContainer component
 * @interface DroppableContainerProps
 */
interface DroppableContainerProps {
  /** The quiz container that will receive dropped fields */
  container: QuizContainer;
  /** React children to render within the container */
  children: React.ReactNode;
  /** Callback fired when a JSON field is dropped onto the container */
  onFieldDrop: (containerId: string, field: JsonField) => void;
  /** Optional callback fired when an assigned field is removed from the container */
  onFieldRemove?: (containerId: string, fieldPath: string) => void;
}

/**
 * Droppable container component that accepts JSON field assignments
 *
 * Provides drag-and-drop functionality for assigning JSON fields to quiz
 * containers. Displays appropriate previews based on the assigned field type
 * (buttons, progress bars, logos) and provides visual feedback during drop
 * operations. Shows removal controls for assigned fields and handles both
 * assignment and removal of field data.
 *
 * @component
 * @param {DroppableContainerProps} props - Component props
 * @returns {JSX.Element} Droppable container with field assignment capabilities
 *
 * @example
 * ```tsx
 * // Basic usage with container and drop handlers
 * <DroppableContainer
 *   container={quizContainer}
 *   onFieldDrop={(containerId, field) => {
 *     // Field dropped on container
 *     // Handle field assignment logic
 *   }}
 *   onFieldRemove={(containerId, fieldPath) => {
 *     // Field removed from container
 *     // Handle field removal logic
 *   }}
 * >
 *   <div>Container content</div>
 * </DroppableContainer>
 *
 * // The component automatically:
 * // - Handles drag and drop events
 * // - Shows appropriate previews for different field types
 * // - Provides visual feedback during drag operations
 * // - Displays removal controls for assigned fields
 * ```
 */
export function DroppableContainer({
  container,
  children,
  onFieldDrop,
  onFieldRemove,
}: DroppableContainerProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPreviewMode, themeStyles } = useFieldAssignment();

  // Animation hooks
  const fieldAnimation = useFieldAnimation();

  // Track container size for responsive adjustments
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
      updateSize(); // Initial size
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    // Safely set dropEffect only if dataTransfer exists (for test compatibility)
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = DROP_EFFECT_COPY;
    }
    setIsDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    // Only set drag over to false if we're leaving the container itself, not a child
    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);

    try {
      const fieldData = event.dataTransfer.getData(DRAG_DATA_TYPE);
      if (fieldData) {
        const field: JsonField = JSON.parse(fieldData);

        // Animate field change if there's already a field assigned
        if (assignedField) {
          fieldAnimation.startAnimation({
            type: AnimationType.SCALE,
            direction: AnimationDirection.OUT,
            speed: AnimationSpeed.FAST,
          });

          // After exit animation, assign new field with enter animation
          setTimeout(() => {
            onFieldDrop(container.id, field);
            fieldAnimation.startAnimation({
              type: AnimationType.SCALE,
              direction: AnimationDirection.IN,
              speed: AnimationSpeed.FAST,
            });
          }, 150);
        } else {
          // No existing field, just animate entrance
          onFieldDrop(container.id, field);
          fieldAnimation.startAnimation({
            type: AnimationType.FADE,
            direction: AnimationDirection.IN,
            speed: AnimationSpeed.NORMAL,
          });
        }
      }
    } catch {
      // Silently handle invalid JSON data - onFieldDrop won't be called
      // This prevents console spam while maintaining functionality
    }
  };

  const handleRemoveField = (fieldPath: string) => {
    // Animate field removal
    fieldAnimation.startAnimation({
      type: AnimationType.FADE,
      direction: AnimationDirection.OUT,
      speed: AnimationSpeed.FAST,
    });

    // Remove field after animation
    setTimeout(() => {
      onFieldRemove?.(container.id, fieldPath);
    }, 150);
  };

  // Get the single assigned field for this container
  const assignedField = container.assignedField || undefined;

  // Check if the assigned field is a progress bar field
  const isProgressBarField = (field: JsonField): boolean => {
    return (
      field.path === COMPONENT_PROGRESS_BAR_PATH ||
      field.path === COMPONENT_PROGRESS_PERCENTAGE_PATH ||
      // Check if field value is numeric (could be progress percentage)
      (typeof field.value === TYPE_NUMBER &&
        (field.value as number) >= 0 &&
        (field.value as number) <= 100)
    );
  };

  // Check if the assigned field is a logo field
  const isLogoField = (field: JsonField): boolean => {
    return (
      field.path === COMPONENT_LOGO_PATH ||
      // Check if field value is a URL string that looks like an image or video
      (typeof field.value === TYPE_STRING && isMediaUrl(field.value as string))
    );
  };

  // Check if the assigned field is a title field
  const isTitleField = (field: JsonField): boolean => {
    if (!field.path) return false;
    const path = field.path.toLowerCase();
    return (
      path.includes('title') ||
      path.includes('heading') ||
      path.includes('header') ||
      path.endsWith('.title')
    );
  };

  // Check if the assigned field is a text field (subtitle, message, description, etc.)
  const isTextField = (field: JsonField): boolean => {
    if (!field.path) return false;
    const path = field.path.toLowerCase();
    return (
      path.includes('subtitle') ||
      path.includes('message') ||
      path.includes('description') ||
      path.includes('text') ||
      path.includes('content') ||
      path.includes('label') ||
      (typeof field.value === TYPE_STRING &&
        !isMediaUrl(field.value as string) &&
        !path.includes('button') &&
        !path.includes('input') &&
        !path.includes('title'))
    );
  };

  // Check if the assigned field is an input field
  const isInputField = (field: JsonField): boolean => {
    if (!field.path) return false;
    const path = field.path.toLowerCase();
    return (
      path.includes('input') ||
      path.includes('field') ||
      path.includes('form') ||
      path.includes('placeholder') ||
      path.includes('email') ||
      path.includes('phone') ||
      path.includes('name') ||
      path.includes('address')
    );
  };

  // Check if the assigned field is a question field
  const isQuestionField = (field: JsonField): boolean => {
    if (!field.path && !field.displayName) return false;

    // Method 1: Check displayName for "Type:" pattern (most reliable)
    if (field.displayName && typeof field.displayName === TYPE_STRING) {
      const displayName = field.displayName.toLowerCase();
      if (displayName.includes('type:')) {
        return true;
      }
    }

    // Method 2: Check if field value is an object with type property
    if (field.value && typeof field.value === 'object' && 'type' in field.value) {
      return true;
    }

    // Method 3: Check path for specific question field indicators (more specific)
    if (field.path) {
      const path = field.path.toLowerCase();
      // Only consider it a question field if the path ends with specific question-related terms
      // Avoid matching questions[0].title or questions[0].button which should be other field types
      if (
        path.endsWith('.question') ||
        path.endsWith('_question') ||
        path === 'question' ||
        path.startsWith('q.') ||
        path.startsWith('question.') ||
        (path.includes('question') && !path.includes('questions[') && !path.includes('.'))
      ) {
        return true;
      }
    }

    return false;
  };

  // Note: isMediaUrl function is now imported from utils

  // Create the additional content to inject into the container
  const additionalContent = (
    <>
      {/* Show component previews by default in editor */}
      {assignedField && (
        <div
          className={`${styles.componentPreviewContainer} ${isPreviewMode ? styles.previewModeActive : styles.editModeActive}`}
        >
          {/* Remove button overlay for editing mode */}
          {!isPreviewMode && (
            <button
              className={styles.removeButton}
              onClick={() => handleRemoveField(assignedField.path)}
              title={`${REMOVE_BUTTON_TITLE_PREFIX}${assignedField.displayName}`}
            >
              {REMOVE_BUTTON_SYMBOL}
            </button>
          )}

          {/* Render component preview based on field type */}
          <div
            className={`${styles.previewContent} ${fieldAnimation.getAnimationClass()} ${animationStyles.fieldHover} ${animationStyles.fieldFocus}`}
          >
            {isProgressBarField(assignedField) ? (
              <ProgressBarPreview
                field={assignedField}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            ) : isLogoField(assignedField) ? (
              <LogoPreview field={assignedField} />
            ) : isQuestionField(assignedField) ? (
              <UniversalQuestionRenderer
                field={assignedField}
                containerHeight={containerSize.height}
              />
            ) : isTitleField(assignedField) ? (
              <TitlePreview
                field={assignedField}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            ) : isTextField(assignedField) ? (
              <TextPreview
                field={assignedField}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            ) : isInputField(assignedField) ? (
              <InputPreview
                field={assignedField}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            ) : (
              <ButtonPreview
                field={assignedField}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            )}
          </div>
        </div>
      )}

      {/* Drop zone indicator inside the container */}
      {isDragOver && !isPreviewMode && (
        <div
          className={styles.dropZoneIndicatorInside}
          style={{
            color: themeStyles?.textColor || undefined,
            fontFamily: themeStyles?.fontFamily || undefined,
            fontWeight: themeStyles?.fontWeight || undefined,
          }}
        >
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            {assignedField ? DROP_TO_REPLACE_FIELD_TEXT : DROP_FIELD_HERE_TEXT}
          </Text>
        </div>
      )}
    </>
  );

  // Clone the children and add both drag/drop props and additional content
  if (!React.isValidElement(children)) {
    return null;
  }

  const originalStyle = children.props.style || {};
  const enhancedChildren = React.cloneElement(
    children as React.ReactElement<
      React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }
    >,
    {
      ref: containerRef,
      onDragOver: handleDragOver,
      onDragLeave: handleDragLeave,
      onDrop: handleDrop,
      className:
        `${children.props.className || ''} ${isDragOver ? styles.dragOver : ''} ${animationStyles.containerBounce}`.trim(),
      style: {
        ...originalStyle,
        // Only set position to relative if it's not already set to something else
        position: originalStyle.position || POSITION_RELATIVE,
      },
      children: [
        <React.Fragment key='original-content'>{children.props.children}</React.Fragment>,
        <React.Fragment key='additional-content'>{additionalContent}</React.Fragment>,
      ],
    }
  );

  return enhancedChildren;
}
