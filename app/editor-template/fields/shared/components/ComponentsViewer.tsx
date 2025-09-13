import { BlockStack, Text, Divider } from '~/components';
import {
  COMPONENT_BACK_BUTTON_DISPLAY_NAME,
  COMPONENT_BACK_BUTTON_PATH,
  COMPONENT_BACK_BUTTON_VALUE,
  COMPONENT_CONTINUE_BUTTON_DISPLAY_NAME,
  COMPONENT_CONTINUE_BUTTON_PATH,
  COMPONENT_CONTINUE_BUTTON_VALUE,
  COMPONENT_LOGO_DISPLAY_NAME,
  COMPONENT_LOGO_PATH,
  COMPONENT_LOGO_VALUE,
  COMPONENT_PROGRESS_BAR_DISPLAY_NAME,
  COMPONENT_PROGRESS_BAR_PATH,
  COMPONENT_PROGRESS_BAR_VALUE,
  COMPONENT_PROGRESS_PERCENTAGE_DISPLAY_NAME,
  COMPONENT_PROGRESS_PERCENTAGE_PATH,
  COMPONENT_PROGRESS_PERCENTAGE_VALUE,
  COMPONENTS_TAB_LABEL,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { JsonField } from '../../../core/types/core-editor.types';
import { DraggableJsonField } from './DraggableJsonField';
import { MediaUploader } from '../../media';

// Predefined component field definitions for standard quiz elements
const COMPONENT_FIELDS: JsonField[] = [
  {
    path: COMPONENT_CONTINUE_BUTTON_PATH,
    value: COMPONENT_CONTINUE_BUTTON_VALUE,
    displayName: COMPONENT_CONTINUE_BUTTON_DISPLAY_NAME,
  },
  {
    path: COMPONENT_BACK_BUTTON_PATH,
    value: COMPONENT_BACK_BUTTON_VALUE,
    displayName: COMPONENT_BACK_BUTTON_DISPLAY_NAME,
  },
  {
    path: COMPONENT_PROGRESS_BAR_PATH,
    value: COMPONENT_PROGRESS_BAR_VALUE,
    displayName: COMPONENT_PROGRESS_BAR_DISPLAY_NAME,
  },
  {
    path: COMPONENT_PROGRESS_PERCENTAGE_PATH,
    value: COMPONENT_PROGRESS_PERCENTAGE_VALUE,
    displayName: COMPONENT_PROGRESS_PERCENTAGE_DISPLAY_NAME,
  },
  {
    path: COMPONENT_LOGO_PATH,
    value: COMPONENT_LOGO_VALUE,
    displayName: COMPONENT_LOGO_DISPLAY_NAME,
  },
];

/**
 * Components viewer that displays available quiz component templates
 *
 * Provides a collection of predefined quiz components (buttons, progress bars,
 * logos) that can be dragged and dropped onto containers in the editor canvas.
 * Each component is rendered as a draggable field with appropriate metadata
 * and values for common quiz interface elements.
 *
 * @component
 * @returns {JSX.Element} Card containing draggable component templates
 *
 * @example
 * ```tsx
 * // Basic usage in editor sidebar
 * <ComponentsViewer />
 *
 * // The component provides:
 * // - Continue and Back buttons for navigation
 * // - Progress bar and percentage components
 * // - Logo component for branding
 * // - Each component is draggable to containers
 * // - Predefined values and display names
 * ```
 */
export function ComponentsViewer() {
  return (
    <BlockStack gap={GapSize.EXTRA_LARGE}>
      {/* Predefined Components Section */}
      <BlockStack gap={GapSize.LARGE}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          {COMPONENTS_TAB_LABEL}
        </Text>
        <BlockStack gap={GapSize.MEDIUM}>
          {COMPONENT_FIELDS.map(field => (
            <DraggableJsonField
              key={field.path}
              field={field}
              onDragStart={() => {}}
              onDragEnd={() => {}}
            />
          ))}
        </BlockStack>
      </BlockStack>

      <Divider />

      {/* Media Upload Section */}
      <MediaUploader />
    </BlockStack>
  );
}
