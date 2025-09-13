import React, { useCallback } from 'react';
import type { JsonField } from '~/components';
import { isFieldBlacklisted } from '../../../core/utils/editor.utils';
import { DraggableJsonField } from '../components/DraggableJsonField';

/**
 * Custom hook for consistent field rendering across JSON viewers
 * Provides a standardized way to render fields with blacklist filtering
 *
 * @returns Field renderer function with blacklist filtering
 */
export function useFieldRenderer() {
  const handleFieldRender = useCallback((field: JsonField): React.ReactNode => {
    // Filter out blacklisted fields
    if (isFieldBlacklisted(field.path)) {
      return null;
    }

    return <DraggableJsonField key={field.path} field={field} />;
  }, []);

  return handleFieldRender;
}

/**
 * Enhanced field renderer hook with additional filtering options
 *
 * @param options Configuration options for field rendering
 * @returns Configured field renderer function
 */
export function useAdvancedFieldRenderer(options?: {
  /** Additional custom filter function */
  customFilter?: (field: JsonField) => boolean;
  /** Whether to apply blacklist filtering */
  applyBlacklist?: boolean;
  /** Custom renderer component */
  customRenderer?: React.ComponentType<{ field: JsonField }>;
}) {
  const {
    customFilter,
    applyBlacklist = true,
    customRenderer: CustomRenderer = DraggableJsonField,
  } = options || {};

  const handleFieldRender = useCallback(
    (field: JsonField): React.ReactNode => {
      // Apply blacklist filtering if enabled
      if (applyBlacklist && isFieldBlacklisted(field.path)) {
        return null;
      }

      // Apply custom filter if provided
      if (customFilter && !customFilter(field)) {
        return null;
      }

      return <CustomRenderer key={field.path} field={field} />;
    },
    [customFilter, applyBlacklist, CustomRenderer]
  );

  return handleFieldRender;
}

/**
 * Field renderer hook specifically for screen-aware contexts
 * Handles screen-specific field path transformations
 *
 * @param currentScreenIndex Current screen index for path transformation
 * @returns Screen-aware field renderer function
 */
export function useScreenAwareFieldRenderer(currentScreenIndex: number) {
  const handleFieldRender = useCallback(
    (field: JsonField): React.ReactNode => {
      // Create screen-aware field path if needed
      const screenAwareField = {
        ...field,
        path: field.path.startsWith('questions[')
          ? field.path
          : `questions[${currentScreenIndex}].${field.path}`,
      };

      // Apply blacklist filtering
      if (isFieldBlacklisted(screenAwareField.path)) {
        return null;
      }

      return <DraggableJsonField key={screenAwareField.path} field={screenAwareField} />;
    },
    [currentScreenIndex]
  );

  return handleFieldRender;
}
