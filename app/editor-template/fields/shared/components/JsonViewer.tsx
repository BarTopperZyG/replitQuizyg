import { useEffect, useState } from 'react';
import { JsonRenderer } from '~/components';
import { getUploadedJsonFromStorage } from '../../../../utils/localStorage.utils';
import {
  JSON_VIEWER_CSS_CLASS,
  UPLOADED_JSON_DATA_TITLE,
} from '../../../core/constants/editor-core.constants';
import { useFieldRenderer } from '../hooks';
import styles from '../styles/JsonViewer.module.scss';

/**
 * JSON data viewer component with drag-and-drop field functionality
 *
 * Displays uploaded JSON data in an interactive format where individual
 * fields can be dragged and assigned to containers. Automatically loads
 * the most recent uploaded JSON from local storage and renders each field
 * as a draggable component for the quiz editor workflow.
 *
 * @component
 * @returns {JSX.Element} Interactive JSON viewer with draggable fields
 *
 * @example
 * ```tsx
 * // Basic usage in editor sidebar
 * <JsonViewer />
 *
 * // The component automatically:
 * // - Loads uploaded JSON from localStorage
 * // - Renders fields as draggable components
 * // - Updates when new JSON data is uploaded
 * // - Handles nested objects and arrays
 * ```
 */
export function JsonViewer() {
  const [uploadedJsonData, setUploadedJsonData] = useState<unknown>(null);

  useEffect(() => {
    const uploadedFile = getUploadedJsonFromStorage();
    if (uploadedFile) {
      setUploadedJsonData(uploadedFile.content);
    }
  }, []);

  // Use shared field renderer hook - prevents duplication
  const handleFieldRender = useFieldRenderer();

  return (
    <JsonRenderer
      title={UPLOADED_JSON_DATA_TITLE}
      data={uploadedJsonData}
      mode='interactive'
      onFieldRender={handleFieldRender}
      className={styles[JSON_VIEWER_CSS_CLASS]}
    />
  );
}
