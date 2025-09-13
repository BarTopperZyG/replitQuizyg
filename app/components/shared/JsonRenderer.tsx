import React, { useCallback, useMemo } from 'react';
import { isJsonArray, isJsonObject } from '../../utils/json.utils';
import {
  JSON_RENDERING_CONSTANTS,
  type JsonField,
  createJsonField,
  createNoDataMessage,
  generateArrayItemKey,
  generateArrayItemTitle,
  generateFieldTitle,
  hasJsonContent,
  parseJsonDataSafely,
} from '../../utils/jsonRenderer.utils';
import { BlockStack, Text } from '../index';

enum GapSize {
  SMALL = '100',
  MEDIUM = '200',
  LARGE = '300',
}

enum TextVariant {
  BODY_MD = 'bodyMd',
  HEADING_MD = 'headingMd',
}

enum HtmlElement {
  PARAGRAPH = 'p',
  HEADING_4 = 'h4',
}

/**
 * Props for the JsonRenderer component
 * @interface JsonRendererProps
 */
interface JsonRendererProps {
  /** The title to display for the JSON data section */
  title: string;
  /** The JSON data to render */
  data: unknown;
  /** Rendering mode: 'interactive' allows custom field rendering, 'static' shows formatted text */
  mode?: 'interactive' | 'static';
  /** Custom renderer function for fields in interactive mode */
  onFieldRender?: (field: JsonField) => React.ReactNode;
  /** Additional CSS class name */
  className?: string;
  /** Optional prefix for field paths */
  fieldPathPrefix?: string;
}

/**
 * Props for the JsonFieldRenderer component
 * @interface JsonFieldProps
 */
interface JsonFieldProps {
  /** The JSON field data to render */
  field: JsonField;
  /** Rendering mode */
  mode: 'interactive' | 'static';
  /** Custom renderer function for interactive mode */
  onFieldRender?: (field: JsonField) => React.ReactNode;
}

/**
 * Renders a single JSON field based on the selected mode
 *
 * In interactive mode, delegates to custom renderer if provided.
 * In static mode, displays field as formatted text with name-value pairs.
 *
 * @component
 * @param {JsonFieldProps} props - The component props
 * @returns {JSX.Element} A rendered JSON field
 */
const JsonFieldRenderer: React.FC<JsonFieldProps> = ({ field, mode, onFieldRender }) => {
  if (mode === 'interactive' && onFieldRender) {
    const renderedField = onFieldRender(field);
    // Don't render anything if the field renderer returns null (e.g., for blacklisted fields)
    if (renderedField === null) {
      return null;
    }
    return <>{renderedField}</>;
  }

  const displayValue =
    field.value === null
      ? 'null'
      : field.value === undefined
        ? 'undefined'
        : typeof field.value === 'string'
          ? field.value
          : JSON.stringify(field.value);

  return (
    <div>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>
          {field.displayName}
          {JSON_RENDERING_CONSTANTS.FIELD_TITLE_SEPARATOR}
        </strong>{' '}
        {displayValue}
      </Text>
    </div>
  );
};

/**
 * Flexible JSON renderer component for displaying structured data
 *
 * Supports both interactive and static rendering modes:
 * - Interactive mode: Allows custom field rendering via callback (used in editor)
 * - Static mode: Displays formatted text representation (used in dashboard)
 *
 * Features:
 * - Handles nested objects and arrays
 * - Safely parses JSON strings
 * - Provides fallback for invalid or empty data
 * - Customizable styling and field rendering
 *
 * @component
 * @param {JsonRendererProps} props - The component props
 * @returns {JSX.Element} A structured display of JSON data
 *
 * @example
 * ```tsx
 * // Static mode
 * <JsonRenderer
 *   title="User Data"
 *   data={userData}
 *   mode="static"
 * />
 *
 * // Interactive mode with custom field renderer
 * <JsonRenderer
 *   title="Editable Fields"
 *   data={formData}
 *   mode="interactive"
 *   onFieldRender={(field) => <DraggableField field={field} />}
 * />
 * ```
 */
export const JsonRenderer: React.FC<JsonRendererProps> = ({
  title,
  data,
  mode = 'static',
  onFieldRender,
  className = '',
  fieldPathPrefix = '',
}) => {
  const renderJsonField = useCallback(
    (fieldTitle: string, value: unknown): React.ReactNode => {
      const field = createJsonField(fieldTitle, value);

      return (
        <JsonFieldRenderer
          key={fieldTitle}
          field={field}
          mode={mode}
          onFieldRender={onFieldRender}
        />
      );
    },
    [mode, onFieldRender]
  );

  const renderArrayItems = useCallback(
    (arr: unknown[], arrayName: string): React.ReactNode[] => {
      return arr.map((item, index) => {
        const itemTitle = generateArrayItemTitle(arrayName, index);
        const itemKey = generateArrayItemKey(arrayName, index);

        if (isJsonObject(item)) {
          // Check if this object looks like a question object
          const obj = item as Record<string, unknown>;
          const isQuestionObject = 'type' in obj && ('question' in obj || 'title' in obj);

          if (isQuestionObject) {
            // Render question objects as single fields instead of flattening
            return renderJsonField(itemTitle, item);
          } else {
            const itemFields = Object.entries(obj).map(([key, value]) => {
              const fieldTitle = generateFieldTitle(key, itemTitle);
              return renderJsonField(fieldTitle, value);
            });
            return (
              <div key={itemKey}>
                <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                  <strong>
                    {itemTitle}
                    {JSON_RENDERING_CONSTANTS.FIELD_TITLE_SEPARATOR}
                  </strong>
                </Text>
                <div style={JSON_RENDERING_CONSTANTS.ARRAY_ITEM_MARGIN_STYLE}>
                  <BlockStack gap={GapSize.SMALL}>{itemFields}</BlockStack>
                </div>
              </div>
            );
          }
        }
        return renderJsonField(itemTitle, item);
      });
    },
    [renderJsonField]
  );

  const renderObjectFields = useCallback(
    (
      obj: Record<string, unknown>,
      prefix: string = JSON_RENDERING_CONSTANTS.EMPTY_STRING_FALLBACK
    ): React.ReactNode[] => {
      return Object.entries(obj).flatMap(([key, value]) => {
        const fieldTitle = generateFieldTitle(key, prefix);

        if (isJsonArray(value)) {
          return value.length > 0
            ? renderArrayItems(value, fieldTitle)
            : [renderJsonField(fieldTitle, JSON_RENDERING_CONSTANTS.EMPTY_ARRAY_DISPLAY)];
        }
        if (isJsonObject(value)) {
          // Check if this object looks like a question object
          const obj = value as Record<string, unknown>;
          const isQuestionObject = 'type' in obj && ('question' in obj || 'title' in obj);

          if (isQuestionObject) {
            return [renderJsonField(fieldTitle, value)];
          } else {
            return renderObjectFields(obj, fieldTitle);
          }
        }
        return [renderJsonField(fieldTitle, value)];
      });
    },
    [renderArrayItems, renderJsonField]
  );

  const renderJsonData = useCallback(
    (jsonTitle: string, jsonData: unknown): React.ReactNode => {
      if (!hasJsonContent(jsonData)) {
        return (
          <BlockStack gap={GapSize.SMALL}>
            <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
              {jsonTitle}
            </Text>
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              {createNoDataMessage(jsonTitle)}
            </Text>
          </BlockStack>
        );
      }

      // Parse JSON data safely
      const { parsedData, error } = parseJsonDataSafely(jsonData);

      if (error) {
        return (
          <BlockStack gap={GapSize.SMALL}>
            <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
              {jsonTitle}
            </Text>
            {renderJsonField(JSON_RENDERING_CONSTANTS.JSON_CONTENT_FIELD_NAME, jsonData)}
          </BlockStack>
        );
      }

      return (
        <BlockStack gap={GapSize.SMALL}>
          <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
            {jsonTitle}
          </Text>
          <BlockStack gap={GapSize.MEDIUM}>
            {isJsonObject(parsedData)
              ? renderObjectFields(parsedData, fieldPathPrefix)
              : [
                  renderJsonField(
                    fieldPathPrefix
                      ? `${fieldPathPrefix}.${JSON_RENDERING_CONSTANTS.JSON_VALUE_FIELD_NAME}`
                      : JSON_RENDERING_CONSTANTS.JSON_VALUE_FIELD_NAME,
                    parsedData
                  ),
                ]}
          </BlockStack>
        </BlockStack>
      );
    },
    [renderObjectFields, renderJsonField, fieldPathPrefix]
  );

  const content = useMemo(
    () => (
      <div className={className}>
        <BlockStack gap={GapSize.LARGE}>{renderJsonData(title, data)}</BlockStack>
      </div>
    ),
    [title, data, renderJsonData, className, fieldPathPrefix]
  );

  return content;
};

export type { JsonField, JsonRendererProps };
