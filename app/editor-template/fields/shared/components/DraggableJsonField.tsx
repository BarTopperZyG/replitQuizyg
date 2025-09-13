import { useContext, useMemo } from 'react';
import { Text } from '~/components';
import {
  COMPONENT_LOGO_PATH,
  COMPONENT_PROGRESS_BAR_PATH,
  COMPONENT_PROGRESS_PERCENTAGE_PATH,
  CURSOR_GRAB,
  FIELD_DRAG_TOOLTIP_TEMPLATE,
  FIELD_TITLE_SEPARATOR,
  HtmlElement,
  JSON_FIELD_CSS_CLASS,
  JSON_FIELD_TITLE_CSS_CLASS,
  JSON_FIELD_VALUE_CSS_CLASS,
  TextVariant,
  TYPE_NUMBER,
  TYPE_STRING,
  UNASSIGNED_FIELD_OPACITY,
} from '../../../core/constants/editor-core.constants';
import { FieldAssignmentContext } from '../../../core/contexts/FieldAssignmentContext';
import { useDragAndDrop } from '../../../core/hooks/useDragAndDrop';
import type { JsonField, JsonFieldAssignment } from '../../../core/types/core-editor.types';
import {
  generateDraggableFieldClassName,
  generateDraggableFieldStyles,
  generateDraggableFieldTooltip,
  isMediaUrl,
} from '../../../core/utils/editor.utils';
import { ButtonPreview } from '../../button/components';
import { InputPreview } from '../../input/components';
import { LogoPreview } from '../../media/components';
import { ProgressBarPreview } from '../../progress/components';
import { UniversalQuestionRenderer } from '../../questions/components';
import { TextPreview, TitlePreview } from '../../text/components';
import styles from '../styles/JsonViewer.module.scss';

/**
 * Props interface for the DraggableJsonField component
 * @interface DraggableJsonFieldProps
 */
interface DraggableJsonFieldProps {
  /** The JSON field data to render as a draggable element */
  field: JsonField;
  /** Optional callback fired when drag operation starts */
  onDragStart?: (field: JsonField) => void;
  /** Optional callback fired when drag operation ends */
  onDragEnd?: () => void;
}

/**
 * Draggable JSON field component for the quiz editor
 *
 * Renders individual JSON fields as draggable elements that can be assigned
 * to containers in the editor canvas. Shows visual feedback for assignment
 * status, handles drag operations, and provides tooltips with field information.
 * Fields appear dimmed when already assigned to containers.
 *
 * @component
 * @param {DraggableJsonFieldProps} props - Component props
 * @returns {JSX.Element} Draggable field element with assignment status
 *
 * @example
 * ```tsx
 * // Basic usage with a JSON field
 * const jsonField = {
 *   path: 'user.name',
 *   value: 'John Doe',
 *   displayName: 'User Name'
 * };
 *
 * <DraggableJsonField
 *   field={jsonField}
 *   onDragStart={(field) => { // Handle drag start }}
 *   onDragEnd={() => { // Handle drag end }}
 * />
 *
 * // The component automatically:
 * // - Makes the field draggable
 * // - Shows assignment status (assigned fields are dimmed)
 * // - Provides drag tooltip with field information
 * // - Handles field assignment context
 * ```
 */
export function DraggableJsonField({ field, onDragStart, onDragEnd }: DraggableJsonFieldProps) {
  // Safe context access - provide defaults if context is not available
  const context = useContext(FieldAssignmentContext);
  const { isFieldAssigned, assignments } = context || {
    isFieldAssigned: () => false,
    assignments: [],
  };
  const { dragHandlers } = useDragAndDrop({ field, onDragStart, onDragEnd });

  const isAssigned = isFieldAssigned(field.path);
  const fieldAssignments = useMemo(
    () =>
      assignments.filter((assignment: JsonFieldAssignment) => assignment.fieldPath === field.path),
    [assignments, field.path]
  );

  // Field type detection functions (same as DroppableContainer)
  const isProgressBarField = (field: JsonField): boolean => {
    return (
      field.path === COMPONENT_PROGRESS_BAR_PATH ||
      field.path === COMPONENT_PROGRESS_PERCENTAGE_PATH ||
      (typeof field.value === TYPE_NUMBER &&
        (field.value as number) >= 0 &&
        (field.value as number) <= 100)
    );
  };

  const isLogoField = (field: JsonField): boolean => {
    return (
      field.path === COMPONENT_LOGO_PATH ||
      (typeof field.value === TYPE_STRING && isMediaUrl(field.value as string))
    );
  };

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

  const isQuestionField = (field: JsonField): boolean => {
    if (!field.path && !field.displayName) {
      return false;
    }

    if (field.displayName && typeof field.displayName === TYPE_STRING) {
      const displayName = field.displayName.toLowerCase();
      if (displayName.includes('type:')) {
        return true;
      }
    }

    if (field.value && typeof field.value === 'object' && 'type' in field.value) {
      return true;
    }

    if (field.path) {
      const path = field.path.toLowerCase();
      // Only match specific question input patterns, not all question-related fields
      if (
        path === 'question' || // Root level question
        path.startsWith('q.') || // Q. prefixed questions
        path.startsWith('question.') || // Question. prefixed
        path.endsWith('.question') || // Ends with .question
        path.includes('_question') || // Contains _question
        // Direct question array item (questions[0], not questions[0].title)
        // This should match the complete question object we're creating
        path.match(/^questions\[\d+\]$/) !== null
      ) {
        return true;
      }
    }

    return false;
  };

  const containerClassName = useMemo(
    () =>
      generateDraggableFieldClassName(
        isAssigned,
        `${styles[JSON_FIELD_CSS_CLASS]} ${styles.draggableField}`,
        styles.assignedField
      ),
    [isAssigned]
  );

  const tooltipText = useMemo(
    () =>
      generateDraggableFieldTooltip(
        isAssigned,
        field.displayName,
        fieldAssignments,
        FIELD_DRAG_TOOLTIP_TEMPLATE
      ),
    [isAssigned, field.displayName, fieldAssignments]
  );

  const inlineStyles = useMemo(
    () => generateDraggableFieldStyles(CURSOR_GRAB, UNASSIGNED_FIELD_OPACITY),
    []
  );

  // Render component preview based on field type
  const renderFieldPreview = () => {
    // Fixed container dimensions for sidebar previews
    const sidebarPreviewWidth = 200;
    const sidebarPreviewHeight = 40;

    if (isProgressBarField(field)) {
      return (
        <ProgressBarPreview
          field={field}
          containerWidth={sidebarPreviewWidth}
          containerHeight={sidebarPreviewHeight}
        />
      );
    } else if (isLogoField(field)) {
      return <LogoPreview field={field} />;
    } else if (isQuestionField(field)) {
      return <UniversalQuestionRenderer field={field} containerHeight={sidebarPreviewHeight} />;
    } else if (isTitleField(field)) {
      return (
        <TitlePreview
          field={field}
          containerWidth={sidebarPreviewWidth}
          containerHeight={sidebarPreviewHeight}
        />
      );
    } else if (isTextField(field)) {
      return (
        <TextPreview
          field={field}
          containerWidth={sidebarPreviewWidth}
          containerHeight={sidebarPreviewHeight}
        />
      );
    } else if (isInputField(field)) {
      return (
        <InputPreview
          field={field}
          containerWidth={sidebarPreviewWidth}
          containerHeight={sidebarPreviewHeight}
        />
      );
    } else {
      return (
        <ButtonPreview
          field={field}
          containerWidth={sidebarPreviewWidth}
          containerHeight={sidebarPreviewHeight}
        />
      );
    }
  };

  return (
    <div
      className={containerClassName}
      draggable
      onDragStart={dragHandlers.onDragStart}
      onDragEnd={dragHandlers.onDragEnd}
      title={tooltipText}
      style={inlineStyles}
    >
      <div className={styles[JSON_FIELD_TITLE_CSS_CLASS]}>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          {field.displayName}
          {FIELD_TITLE_SEPARATOR}
        </Text>
      </div>
      <div className={`${styles[JSON_FIELD_VALUE_CSS_CLASS]} ${styles.previewContainer}`}>
        {renderFieldPreview()}
      </div>
    </div>
  );
}
