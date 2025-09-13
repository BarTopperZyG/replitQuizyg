import React from 'react';
import { Badge, Button, Card, Text } from '../../components';
import { createFileMetadata } from '../../utils/fileDisplay.utils';
import { formatJsonContent } from '../../utils/json.utils';
import {
  BADGE_TEXT_JSON,
  BADGE_TONE_SUCCESS,
  BUTTON_VARIANT_SECONDARY,
  CLEAR_BUTTON_ARIA_LABEL,
  CLEAR_BUTTON_TEXT,
  CSS_CLASS_JSON_PREVIEW,
  CSS_CLASS_SUFFIX_CODE,
  CSS_CLASS_SUFFIX_CONTENT_CONTAINER,
  CSS_CLASS_SUFFIX_CONTENT_SECTION,
  CSS_CLASS_SUFFIX_FILE_INFO,
  CSS_CLASS_SUFFIX_HEADER,
  CSS_CLASS_SUFFIX_METADATA,
  FILE_MODIFIED_LABEL_PREFIX,
  HTML_ELEMENT_H3,
  HTML_ELEMENT_H4,
  HTML_ELEMENT_P,
  JSON_CONTENT_SECTION_TITLE,
  JSON_PREVIEW_ARIA_LABEL,
  JSON_PREVIEW_TITLE_PREFIX,
  ROLE_REGION,
  TEST_ID_BUTTON,
  TEST_ID_CARD,
  TEST_ID_JSON_PREVIEW_CONTAINER,
  TEXT_TONE_SUBDUED,
  TEXT_VARIANT_BODY_SM,
  TEXT_VARIANT_HEADING_MD,
  TEXT_VARIANT_HEADING_SM,
} from '../constants/dashboard.constants';
import type { JsonPreviewProps } from '../types/dashboard.types';
import { combineClassNames } from '../utils/dashboard.utils';

/**
 * JSON preview component for displaying uploaded file content and metadata
 *
 * Provides a comprehensive preview interface featuring:
 * - File metadata display (name, size, modification date, type badge)
 * - Formatted JSON content with syntax highlighting
 * - Clear button for resetting the preview
 * - Responsive layout with proper semantic structure
 * - Accessibility support with ARIA labels and roles
 *
 * The component handles JSON formatting and file metadata extraction,
 * presenting the information in a clean, readable format with proper
 * visual hierarchy and interactive controls.
 *
 * @component
 * @param {JsonPreviewProps} props - The component props
 * @returns {JSX.Element | null} A formatted preview of the JSON file or null if no file
 *
 * @example
 * ```tsx
 * <JsonPreview
 *   file={uploadedJsonFile}
 *   onClear={() => resetFile()}
 *   className="custom-preview-styles"
 * />
 * ```
 */
export const JsonPreview: React.FC<JsonPreviewProps> = ({ file, onClear, className = '' }) => {
  if (!file) {
    return null;
  }

  const containerClass = combineClassNames(CSS_CLASS_JSON_PREVIEW, className);
  const formattedJson = formatJsonContent(file.content as string);
  const fileMetadata = createFileMetadata(file);

  return (
    <Card data-testid={TEST_ID_CARD}>
      <div className={containerClass} data-testid={TEST_ID_JSON_PREVIEW_CONTAINER}>
        <div className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_HEADER}`}>
          <div className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_FILE_INFO}`}>
            <Text variant={TEXT_VARIANT_HEADING_MD} as={HTML_ELEMENT_H3}>
              {JSON_PREVIEW_TITLE_PREFIX} {file.name}
            </Text>
            <div className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_METADATA}`}>
              <Badge tone={BADGE_TONE_SUCCESS}>{BADGE_TEXT_JSON}</Badge>
              <Text variant={TEXT_VARIANT_BODY_SM} tone={TEXT_TONE_SUBDUED} as={HTML_ELEMENT_P}>
                {fileMetadata.formattedSize}
              </Text>
              <Text variant={TEXT_VARIANT_BODY_SM} tone={TEXT_TONE_SUBDUED} as={HTML_ELEMENT_P}>
                {FILE_MODIFIED_LABEL_PREFIX}
                {fileMetadata.formattedDate}
              </Text>
            </div>
          </div>

          <Button
            variant={BUTTON_VARIANT_SECONDARY}
            onClick={onClear}
            aria-label={CLEAR_BUTTON_ARIA_LABEL}
            data-testid={TEST_ID_BUTTON}
            data-variant={BUTTON_VARIANT_SECONDARY}
          >
            {CLEAR_BUTTON_TEXT}
          </Button>
        </div>

        <div className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_CONTENT_SECTION}`}>
          <Text variant={TEXT_VARIANT_HEADING_SM} as={HTML_ELEMENT_H4}>
            {JSON_CONTENT_SECTION_TITLE}
          </Text>

          <div
            className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_CONTENT_CONTAINER}`}
            aria-label={JSON_PREVIEW_ARIA_LABEL}
            role={ROLE_REGION}
          >
            <pre className={`${CSS_CLASS_JSON_PREVIEW}${CSS_CLASS_SUFFIX_CODE}`}>
              {formattedJson}
            </pre>
          </div>
        </div>
      </div>
    </Card>
  );
};
