import React, { useState } from 'react';
import { BlockStack, Text, Badge, TextField, InlineStack, SidebarToggle } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
  STYLE_THEME_TAB,
  STYLE_COMPONENT_TAB,
  STYLE_CSS_TAB,
  STYLE_THEME_TAB_LABEL,
  STYLE_COMPONENT_TAB_LABEL,
  STYLE_CSS_TAB_LABEL,
} from '../../core/constants/editor-core.constants';
import {
  STYLE_SIDEBAR_TEST_ID,
  SIDEBAR_COLLAPSED_CLASS,
  SIDEBAR_EXPANDED_CLASS,
  SIDEBAR_TOGGLE_BUTTON_LABEL,
} from '../constants/layout.constants';
import type {
  JsonFieldAssignment,
  QuizContainer,
  FieldStyles,
} from '../../core/types/core-editor.types';
import sharedStyles from '../../core/styles/shared/BaseSidebar.module.scss';
import styles from '../../layout/styles/StyleSidebar.module.scss';
import { useFieldAssignment } from '../../core/contexts/FieldAssignmentContext';
import { TextFieldStyler } from '../../fields/text/styling/TextStyler';
import { ProgressBarStyler, ProgressPercentageStyler } from '../../fields/progress/styling';
import { ButtonStyler } from '../../fields/button/styling/ButtonStyler';
import { MediaStyler as LogoStyler } from '../../fields/media/styling/MediaStyler';
import { InputStyler } from '../../fields/input/styling/InputStyler';
import { ThemeStyler } from '../../theme/components/ThemeStyler';
import { LogoFieldEditor } from '../../fields/media/components/LogoFieldEditor';
import { QuestionStyler } from '../../fields/questions/styling/QuestionStyler';
import type { ThemeStyles } from '../../theme/types/theme.types';

/**
 * Props interface for the StyleSidebar component
 */
interface StyleSidebarProps {
  /** The currently selected container to edit, or null if none selected */
  selectedContainer: QuizContainer | null;
}

/**
 * Style editor sidebar component for container styling
 *
 * Provides a dedicated sidebar for editing visual styling properties of selected
 * containers within the editor. Features collapsible functionality, displays
 * style editing tools when a container is selected, and automatically enables
 * preview mode to show how styled fields will appear. Also allows editing of
 * field values assigned to the selected container.
 */
export function StyleSidebar({ selectedContainer }: StyleSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<string>(STYLE_THEME_TAB);

  /**
   * Handles the collapse/expand toggle for the sidebar
   */
  const handleToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Auto-switch to component tab when container is selected
  React.useEffect(() => {
    if (selectedContainer) {
      setActiveTab(STYLE_COMPONENT_TAB);
    }
  }, [selectedContainer]);

  const {
    getAssignedField,
    updateFieldValue,
    updateFieldStyles,
    getFieldStyles,
    updateProgressBarStyles,
    getProgressBarStyles,
    updateButtonStyles,
    getButtonStyles,
    updateLogoStyles,
    getLogoStyles,
    updateInputStyles,
    getInputStyles,
    themeStyles,
    updateThemeStyles,
    assignments,
  } = useFieldAssignment();

  // Get the field assigned to the selected container
  const assignedField = selectedContainer ? getAssignedField(selectedContainer.id) : null;

  // Get current field styles
  const fieldStyles = assignedField ? (getFieldStyles(assignedField.path) ?? null) : null;
  const progressBarStyles = assignedField
    ? (getProgressBarStyles(assignedField.path) ?? null)
    : null;
  const buttonStyles = assignedField ? (getButtonStyles(assignedField.path) ?? null) : null;
  const logoStyles = assignedField ? (getLogoStyles(assignedField.path) ?? null) : null;
  const inputStyles = assignedField ? (getInputStyles(assignedField.path) ?? null) : null;
  const questionStyles = assignedField
    ? ((getFieldStyles(assignedField.path) as FieldStyles)?.questionStyles ?? null)
    : null;

  // Field type detection helpers
  const isTextField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    return (
      path.includes('title') ||
      path.includes('subtitle') ||
      path.includes('message') ||
      path.includes('text') ||
      path.includes('description') ||
      path.includes('content') ||
      path.includes('label')
    );
  };

  const isProgressBarField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      (path.includes('progress') && path.includes('bar')) ||
      (path.includes('progress') && !path.includes('percentage') && !path.includes('percent')) ||
      path.includes('completion') ||
      path.includes('level') ||
      path.includes('score');

    const nameMatches =
      (displayName.includes('progress') && displayName.includes('bar')) ||
      (displayName.includes('progress') &&
        !displayName.includes('percentage') &&
        !displayName.includes('percent')) ||
      displayName.includes('completion') ||
      displayName.includes('level') ||
      displayName.includes('score');

    const isProgressValue =
      typeof field.value === 'number' &&
      field.value >= 0 &&
      field.value <= 100 &&
      !path.includes('percentage') &&
      !path.includes('percent');

    return pathMatches || nameMatches || isProgressValue;
  };

  const isProgressPercentageField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      path.includes('percentage') ||
      path.includes('percent') ||
      (path.includes('progress') && path.includes('percentage'));

    const nameMatches = displayName.includes('percentage') || displayName.includes('percent');

    return pathMatches || nameMatches;
  };

  const isButtonField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      path.includes('button') ||
      path.includes('btn') ||
      path.includes('continue') ||
      path.includes('submit') ||
      path.includes('next') ||
      path.includes('back') ||
      path.includes('previous') ||
      path.includes('action');

    const nameMatches =
      displayName.includes('button') ||
      displayName.includes('btn') ||
      displayName.includes('continue') ||
      displayName.includes('submit') ||
      displayName.includes('next') ||
      displayName.includes('back') ||
      displayName.includes('previous') ||
      displayName.includes('action');

    return pathMatches || nameMatches;
  };

  const isLogoField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      path.includes('logo') ||
      path.includes('image') ||
      path.includes('img') ||
      path.includes('photo') ||
      path.includes('picture') ||
      path.includes('media') ||
      path.includes('avatar') ||
      path.includes('banner');

    const nameMatches =
      displayName.includes('logo') ||
      displayName.includes('image') ||
      displayName.includes('img') ||
      displayName.includes('photo') ||
      displayName.includes('picture') ||
      displayName.includes('media') ||
      displayName.includes('avatar') ||
      displayName.includes('banner');

    const isImageValue =
      typeof field.value === 'string' &&
      (Boolean(field.value.match(/\.(jpg|jpeg|png|gif|svg|webp|bmp|ico)$/i)) ||
        field.value.startsWith('data:image/') ||
        field.value.includes('image') ||
        field.value.includes('logo'));

    return pathMatches || nameMatches || isImageValue;
  };

  const isInputField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      path.includes('input') ||
      path.includes('field') ||
      path.includes('form') ||
      path.includes('textbox') ||
      path.includes('textarea') ||
      path.includes('email') ||
      path.includes('password') ||
      path.includes('search') ||
      path.includes('number') ||
      path.includes('tel') ||
      path.includes('url');

    const nameMatches =
      displayName.includes('input') ||
      displayName.includes('field') ||
      displayName.includes('form') ||
      displayName.includes('textbox') ||
      displayName.includes('textarea') ||
      displayName.includes('email') ||
      displayName.includes('password') ||
      displayName.includes('search') ||
      displayName.includes('number') ||
      displayName.includes('tel') ||
      displayName.includes('url');

    return pathMatches || nameMatches;
  };

  const isQuestionField = (field: typeof assignedField): boolean => {
    if (!field) return false;
    const path = field.path.toLowerCase();
    const displayName = field.displayName?.toLowerCase() || '';

    const pathMatches =
      path.includes('question') ||
      path.includes('quiz') ||
      path.includes('survey') ||
      path.includes('q_') ||
      path.includes('ques_') ||
      path.includes('prompt') ||
      path.includes('ask');

    const nameMatches =
      displayName.includes('question') ||
      displayName.includes('quiz') ||
      displayName.includes('survey') ||
      displayName.includes('prompt') ||
      displayName.includes('ask') ||
      displayName.includes('type:') ||
      displayName.includes('text question') ||
      displayName.includes('input question') ||
      displayName.includes('number question') ||
      displayName.includes('email question') ||
      displayName.includes('phone question');

    // Also check if the displayName contains question type indicators for all input question types
    const hasQuestionTypeIndicator =
      displayName.includes('type: text') ||
      displayName.includes('type: email') ||
      displayName.includes('type: number') ||
      displayName.includes('type: phone') ||
      displayName.includes('type: tel') ||
      displayName.includes('type: textarea') ||
      displayName.includes('(type:');

    // Check if field represents an interactive question (not just display text)
    const isInteractiveQuestion =
      typeof field.value === 'object' &&
      field.value !== null &&
      ('question' in field.value || 'placeholder' in field.value || 'defaultValue' in field.value);

    return pathMatches || nameMatches || hasQuestionTypeIndicator || isInteractiveQuestion;
  };

  // Determine which styling components to show
  const showTextStyling = assignedField && isTextField(assignedField);
  const showProgressBarStyling = assignedField && isProgressBarField(assignedField);
  const showProgressPercentageStyling = assignedField && isProgressPercentageField(assignedField);
  const showButtonStyling = assignedField && isButtonField(assignedField);
  const showLogoStyling = assignedField && isLogoField(assignedField);
  const showInputStyling = assignedField && isInputField(assignedField);
  const showQuestionStyling = assignedField && isQuestionField(assignedField);

  /**
   * Handles field value updates when the user edits the field
   * Also synchronizes related progress bar and percentage fields
   */
  const handleFieldValueChange = (newValue: string) => {
    if (assignedField) {
      updateFieldValue(assignedField.path, newValue);

      // Synchronize related progress fields
      const isProgressBarField =
        assignedField.path.toLowerCase().includes('progress') &&
        !assignedField.path.toLowerCase().includes('percentage') &&
        !assignedField.path.toLowerCase().includes('percent');
      const isProgressPercentageField =
        assignedField.path.toLowerCase().includes('percentage') ||
        assignedField.path.toLowerCase().includes('percent');

      if (isProgressBarField || isProgressPercentageField) {
        const numericValue = parseFloat(newValue) || 0;

        // Find related progress fields and update them with the same value
        assignments.forEach((assignment: JsonFieldAssignment) => {
          const assignmentPath = assignment.fieldPath.toLowerCase();
          const isDifferentField = assignment.fieldPath !== assignedField.path;

          if (isDifferentField) {
            // If current field is a progress bar, update related percentage fields
            if (
              isProgressBarField &&
              (assignmentPath.includes('percentage') || assignmentPath.includes('percent'))
            ) {
              updateFieldValue(assignment.fieldPath, numericValue);
            }

            // If current field is a percentage, update related progress bar fields
            if (
              isProgressPercentageField &&
              assignmentPath.includes('progress') &&
              !assignmentPath.includes('percentage') &&
              !assignmentPath.includes('percent')
            ) {
              updateFieldValue(assignment.fieldPath, numericValue);
            }
          }
        });
      }
    }
  };

  const collapsedStateClass = isCollapsed ? SIDEBAR_COLLAPSED_CLASS : SIDEBAR_EXPANDED_CLASS;
  const sidebarClassName = `${sharedStyles.sidebar} ${sharedStyles.styleSidebar} ${sharedStyles[collapsedStateClass] || ''}`;

  const renderThemeTab = () => (
    <ThemeStyler
      themeStyles={themeStyles as ThemeStyles}
      onStyleChange={(property: string, value: string | number | boolean) =>
        updateThemeStyles({ [property]: value })
      }
    />
  );

  const renderComponentTab = () => (
    <BlockStack gap={GapSize.LARGE}>
      {/* Field Value Editor */}
      {selectedContainer && assignedField && (
        <div className={styles.fieldEditor}>
          <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
            Field Editor
          </Text>
          <BlockStack gap={GapSize.MEDIUM}>
            <div>
              <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                <strong>Container:</strong>{' '}
                {selectedContainer.type.charAt(0).toUpperCase() + selectedContainer.type.slice(1)}
              </Text>
              <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                <strong>Field:</strong> {assignedField.displayName}
              </Text>
              <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                <strong>Path:</strong> {assignedField.path}
              </Text>
              <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                <strong>Type:</strong> {showTextStyling && <Badge tone='success'>Text Field</Badge>}
                {showProgressBarStyling && <Badge tone='info'>Progress Bar</Badge>}
                {showProgressPercentageStyling && (
                  <Badge tone='read-only'>Progress Percentage</Badge>
                )}
                {showButtonStyling && <Badge tone='warning'>Button</Badge>}
                {showLogoStyling && <Badge tone='attention'>Logo/Image</Badge>}
                {showInputStyling && <Badge tone='new'>Input Field</Badge>}
                {showQuestionStyling && <Badge tone='info'>Question Field</Badge>}
                {!showTextStyling &&
                  !showProgressBarStyling &&
                  !showProgressPercentageStyling &&
                  !showButtonStyling &&
                  !showLogoStyling &&
                  !showInputStyling &&
                  !showQuestionStyling && <Badge tone='critical'>No Style Editor</Badge>}
              </Text>
              {(showProgressBarStyling || showProgressPercentageStyling) && (
                <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
                  <strong>🔗 Linked:</strong>{' '}
                  <Badge tone='enabled'>Progress fields share the same value</Badge>
                </Text>
              )}
            </div>
            {showLogoStyling ? (
              <LogoFieldEditor
                value={String(assignedField.value || '')}
                onChange={handleFieldValueChange}
                placeholder='Enter image URL or upload an image...'
                helpText='This value will be displayed in the preview and saved to your data.'
              />
            ) : (
              <TextField
                label=''
                type='text'
                autoComplete={AUTO_COMPLETE_OFF}
                value={String(assignedField.value || '')}
                onChange={handleFieldValueChange}
                placeholder='Enter field value...'
                helpText='This value will be displayed in the preview and saved to your data.'
              />
            )}
          </BlockStack>
        </div>
      )}

      {/* Styling Components - Each field type renders its own specialized styler */}
      {showTextStyling && assignedField && (
        <TextFieldStyler
          fieldStyles={fieldStyles}
          onStyleChange={(property, value) =>
            updateFieldStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showProgressBarStyling && assignedField && (
        <ProgressBarStyler
          progressBarStyles={progressBarStyles as Record<string, unknown> | null}
          onStyleChange={(property, value) =>
            updateProgressBarStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showButtonStyling && assignedField && (
        <ButtonStyler
          buttonStyles={buttonStyles as Record<string, unknown> | null}
          onStyleChange={(property, value) =>
            updateButtonStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showLogoStyling && assignedField && (
        <LogoStyler
          logoStyles={logoStyles as Record<string, unknown> | null}
          onStyleChange={(property: string, value: string | number | boolean) =>
            updateLogoStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showInputStyling && assignedField && (
        <InputStyler
          inputStyles={inputStyles as Record<string, unknown> | null}
          onStyleChange={(property, value) =>
            updateInputStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showProgressPercentageStyling && assignedField && (
        <ProgressPercentageStyler
          fieldStyles={fieldStyles}
          onStyleChange={(property, value) =>
            updateFieldStyles(assignedField.path, { [property]: value })
          }
        />
      )}

      {showQuestionStyling && assignedField && (
        <QuestionStyler
          questionStyles={questionStyles}
          onStyleChange={(section, property, value) => {
            const currentStyles = questionStyles || {};
            const sectionStyles = (currentStyles[section] as Record<string, unknown>) || {};
            const updatedStyles = {
              ...currentStyles,
              [section]: {
                ...sectionStyles,
                [property]: value,
              },
            };
            updateFieldStyles(assignedField.path, {
              questionStyles: updatedStyles,
            } as Partial<FieldStyles>);
          }}
        />
      )}

      {/* No Selection Message */}
      {!selectedContainer && (
        <div className={styles.noSelectionMessage}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            Select a container to edit its field values and styling properties.
          </Text>
        </div>
      )}

      {/* No Field Assigned Message */}
      {selectedContainer && !assignedField && (
        <div className={styles.noFieldMessage}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>Selected:</strong>{' '}
            {selectedContainer.type.charAt(0).toUpperCase() + selectedContainer.type.slice(1)}{' '}
            Container
          </Text>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            No field assigned to this container. Drag and drop a field from the JSON viewer to
            assign it.
          </Text>
        </div>
      )}
    </BlockStack>
  );

  // Utility function to convert CSS text to style object
  const cssTextToStyles = (cssText: string): Record<string, unknown> => {
    const styles: Record<string, unknown> = {};

    // Split by semicolon and process each declaration
    cssText.split(';').forEach(declaration => {
      const [property, value] = declaration.split(':').map(s => s.trim());
      if (property && value) {
        // Convert kebab-case to camelCase
        const jsProperty = property.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
        styles[jsProperty] = value;
      }
    });

    return styles;
  };

  // Generate complete CSS for the component showing actual applied styles
  const getCompleteComponentCss = (): string => {
    if (!assignedField) return '/* Select a component to view its CSS */';

    // Generate CSS selector based on field path
    const cssSelector = `.${assignedField.path.replace(/\./g, '-').toLowerCase()}`;

    // Get the actual computed styles that are being applied to the component
    const getComputedStyles = (): Record<string, unknown> => {
      const computedStyles: Record<string, unknown> = {};

      if (showButtonStyling && buttonStyles) {
        // Button styles with theme fallbacks (matching ButtonPreview.tsx logic)
        if (buttonStyles.backgroundColor !== undefined)
          computedStyles.backgroundColor = buttonStyles.backgroundColor;
        else if (themeStyles?.primaryColor)
          computedStyles.backgroundColor = themeStyles.primaryColor;

        if (buttonStyles.textColor !== undefined) computedStyles.color = buttonStyles.textColor;
        else if (themeStyles?.textColor) computedStyles.color = themeStyles.textColor;

        if (buttonStyles.borderColor !== undefined)
          computedStyles.borderColor = buttonStyles.borderColor;
        else if (themeStyles?.secondaryColor)
          computedStyles.borderColor = themeStyles.secondaryColor;

        if (buttonStyles.fontFamily !== undefined)
          computedStyles.fontFamily = buttonStyles.fontFamily;
        else if (themeStyles?.fontFamily) computedStyles.fontFamily = themeStyles.fontFamily;

        if (buttonStyles.fontSize !== undefined)
          computedStyles.fontSize = `${buttonStyles.fontSize}px`;
        if (buttonStyles.fontWeight !== undefined)
          computedStyles.fontWeight = buttonStyles.fontWeight;
        if (buttonStyles.fontStyle !== undefined) computedStyles.fontStyle = buttonStyles.fontStyle;
        if (buttonStyles.textAlign !== undefined) computedStyles.textAlign = buttonStyles.textAlign;
        if (buttonStyles.textTransform !== undefined)
          computedStyles.textTransform = buttonStyles.textTransform;
        if (buttonStyles.letterSpacing !== undefined)
          computedStyles.letterSpacing = `${buttonStyles.letterSpacing}px`;

        if (buttonStyles.borderRadius !== undefined)
          computedStyles.borderRadius = `${buttonStyles.borderRadius}px`;
        else if (themeStyles?.borderRadius) computedStyles.borderRadius = themeStyles.borderRadius;

        if (buttonStyles.borderWidth !== undefined)
          computedStyles.borderWidth = `${buttonStyles.borderWidth}px`;
        if (buttonStyles.borderStyle !== undefined)
          computedStyles.borderStyle = buttonStyles.borderStyle;

        if (buttonStyles.paddingTop !== undefined)
          computedStyles.paddingTop = `${buttonStyles.paddingTop}px`;
        if (buttonStyles.paddingRight !== undefined)
          computedStyles.paddingRight = `${buttonStyles.paddingRight}px`;
        if (buttonStyles.paddingBottom !== undefined)
          computedStyles.paddingBottom = `${buttonStyles.paddingBottom}px`;
        if (buttonStyles.paddingLeft !== undefined)
          computedStyles.paddingLeft = `${buttonStyles.paddingLeft}px`;

        if (buttonStyles.marginTop !== undefined)
          computedStyles.marginTop = `${buttonStyles.marginTop}px`;
        if (buttonStyles.marginRight !== undefined)
          computedStyles.marginRight = `${buttonStyles.marginRight}px`;
        if (buttonStyles.marginBottom !== undefined)
          computedStyles.marginBottom = `${buttonStyles.marginBottom}px`;
        if (buttonStyles.marginLeft !== undefined)
          computedStyles.marginLeft = `${buttonStyles.marginLeft}px`;

        if (buttonStyles.boxShadow !== undefined) computedStyles.boxShadow = buttonStyles.boxShadow;
        else if (themeStyles?.shadow) computedStyles.boxShadow = themeStyles.shadow;

        if (buttonStyles.textShadow !== undefined)
          computedStyles.textShadow = buttonStyles.textShadow;
        if (buttonStyles.opacity !== undefined) computedStyles.opacity = buttonStyles.opacity;
        if (buttonStyles.cursor !== undefined) computedStyles.cursor = buttonStyles.cursor;

        if (buttonStyles.width !== undefined) computedStyles.width = `${buttonStyles.width}px`;
        if (buttonStyles.height !== undefined) computedStyles.height = `${buttonStyles.height}px`;
        if (buttonStyles.minWidth !== undefined)
          computedStyles.minWidth = `${buttonStyles.minWidth}px`;
        if (buttonStyles.minHeight !== undefined)
          computedStyles.minHeight = `${buttonStyles.minHeight}px`;
        if (buttonStyles.maxWidth !== undefined)
          computedStyles.maxWidth = `${buttonStyles.maxWidth}px`;
        if (buttonStyles.maxHeight !== undefined)
          computedStyles.maxHeight = `${buttonStyles.maxHeight}px`;
      }

      if (showTextStyling && fieldStyles) {
        // Text field styles
        if (fieldStyles.color !== undefined) computedStyles.color = fieldStyles.color;
        if (fieldStyles.backgroundColor !== undefined)
          computedStyles.backgroundColor = fieldStyles.backgroundColor;
        if (fieldStyles.fontFamily !== undefined)
          computedStyles.fontFamily = fieldStyles.fontFamily;
        if (fieldStyles.fontSize !== undefined)
          computedStyles.fontSize = `${fieldStyles.fontSize}px`;
        if (fieldStyles.fontWeight !== undefined)
          computedStyles.fontWeight = fieldStyles.fontWeight;
        if (fieldStyles.fontStyle !== undefined) computedStyles.fontStyle = fieldStyles.fontStyle;
        if (fieldStyles.lineHeight !== undefined)
          computedStyles.lineHeight = fieldStyles.lineHeight;
        if (fieldStyles.letterSpacing !== undefined)
          computedStyles.letterSpacing = `${fieldStyles.letterSpacing}px`;
        if (fieldStyles.textAlign !== undefined) computedStyles.textAlign = fieldStyles.textAlign;
        if (fieldStyles.textTransform !== undefined)
          computedStyles.textTransform = fieldStyles.textTransform;
        if (fieldStyles.textDecoration !== undefined)
          computedStyles.textDecoration = fieldStyles.textDecoration;

        if (fieldStyles.paddingTop !== undefined)
          computedStyles.paddingTop = `${fieldStyles.paddingTop}px`;
        if (fieldStyles.paddingRight !== undefined)
          computedStyles.paddingRight = `${fieldStyles.paddingRight}px`;
        if (fieldStyles.paddingBottom !== undefined)
          computedStyles.paddingBottom = `${fieldStyles.paddingBottom}px`;
        if (fieldStyles.paddingLeft !== undefined)
          computedStyles.paddingLeft = `${fieldStyles.paddingLeft}px`;

        if (fieldStyles.borderRadius !== undefined)
          computedStyles.borderRadius = `${fieldStyles.borderRadius}px`;
        if (fieldStyles.borderColor !== undefined)
          computedStyles.borderColor = fieldStyles.borderColor;
        if (fieldStyles.borderWidth !== undefined)
          computedStyles.borderWidth = `${fieldStyles.borderWidth}px`;
        if (fieldStyles.borderStyle !== undefined)
          computedStyles.borderStyle = fieldStyles.borderStyle;

        if (fieldStyles.textShadow !== undefined)
          computedStyles.textShadow = fieldStyles.textShadow;
        if (fieldStyles.boxShadow !== undefined) computedStyles.boxShadow = fieldStyles.boxShadow;
        if (fieldStyles.opacity !== undefined) computedStyles.opacity = fieldStyles.opacity;
      }

      if (showProgressBarStyling && progressBarStyles) {
        // Progress bar styles
        if (progressBarStyles.primaryColor !== undefined)
          computedStyles.backgroundColor = progressBarStyles.primaryColor;
        if (progressBarStyles.secondaryColor !== undefined)
          computedStyles.borderColor = progressBarStyles.secondaryColor;
        if (progressBarStyles.backgroundColor !== undefined)
          computedStyles.backgroundColor = progressBarStyles.backgroundColor;
        if (progressBarStyles.height !== undefined)
          computedStyles.height = `${progressBarStyles.height}px`;
        if (progressBarStyles.borderRadius !== undefined)
          computedStyles.borderRadius = `${progressBarStyles.borderRadius}px`;
        if (progressBarStyles.borderWidth !== undefined)
          computedStyles.borderWidth = `${progressBarStyles.borderWidth}px`;
        if (progressBarStyles.borderColor !== undefined)
          computedStyles.borderColor = progressBarStyles.borderColor;
        if (progressBarStyles.boxShadow !== undefined)
          computedStyles.boxShadow = progressBarStyles.boxShadow;
        if (progressBarStyles.opacity !== undefined)
          computedStyles.opacity = progressBarStyles.opacity;

        // Label styles
        if (progressBarStyles.labelFontFamily !== undefined)
          computedStyles.fontFamily = progressBarStyles.labelFontFamily;
        if (progressBarStyles.labelFontSize !== undefined)
          computedStyles.fontSize = `${progressBarStyles.labelFontSize}px`;
        if (progressBarStyles.labelFontWeight !== undefined)
          computedStyles.fontWeight = progressBarStyles.labelFontWeight;
        if (progressBarStyles.labelColor !== undefined)
          computedStyles.color = progressBarStyles.labelColor;
      }

      if (showLogoStyling && logoStyles) {
        // Logo/Image styles
        if (logoStyles.width !== undefined) computedStyles.width = `${logoStyles.width}px`;
        if (logoStyles.height !== undefined) computedStyles.height = `${logoStyles.height}px`;
        if (logoStyles.minWidth !== undefined) computedStyles.minWidth = `${logoStyles.minWidth}px`;
        if (logoStyles.minHeight !== undefined)
          computedStyles.minHeight = `${logoStyles.minHeight}px`;
        if (logoStyles.maxWidth !== undefined) computedStyles.maxWidth = `${logoStyles.maxWidth}px`;
        if (logoStyles.maxHeight !== undefined)
          computedStyles.maxHeight = `${logoStyles.maxHeight}px`;

        if (logoStyles.objectFit !== undefined) computedStyles.objectFit = logoStyles.objectFit;
        if (logoStyles.objectPosition !== undefined)
          computedStyles.objectPosition = logoStyles.objectPosition;

        if (logoStyles.borderRadius !== undefined)
          computedStyles.borderRadius = `${logoStyles.borderRadius}px`;
        if (logoStyles.borderWidth !== undefined)
          computedStyles.borderWidth = `${logoStyles.borderWidth}px`;
        if (logoStyles.borderColor !== undefined)
          computedStyles.borderColor = logoStyles.borderColor;
        if (logoStyles.borderStyle !== undefined)
          computedStyles.borderStyle = logoStyles.borderStyle;

        if (logoStyles.opacity !== undefined) computedStyles.opacity = logoStyles.opacity;
        if (logoStyles.filter !== undefined) computedStyles.filter = logoStyles.filter;
        if (logoStyles.boxShadow !== undefined) computedStyles.boxShadow = logoStyles.boxShadow;
        if (logoStyles.transform !== undefined) computedStyles.transform = logoStyles.transform;

        if (logoStyles.backgroundColor !== undefined)
          computedStyles.backgroundColor = logoStyles.backgroundColor;
        if (logoStyles.cursor !== undefined) computedStyles.cursor = logoStyles.cursor;
      }

      if (showInputStyling && inputStyles) {
        // Input field styles
        if (inputStyles.backgroundColor !== undefined)
          computedStyles.backgroundColor = inputStyles.backgroundColor;
        if (inputStyles.textColor !== undefined) computedStyles.color = inputStyles.textColor;
        if (inputStyles.borderColor !== undefined)
          computedStyles.borderColor = inputStyles.borderColor;
        if (inputStyles.focusBorderColor !== undefined)
          computedStyles.borderColor = inputStyles.focusBorderColor;
        if (inputStyles.placeholderColor !== undefined)
          computedStyles.color = inputStyles.placeholderColor;

        if (inputStyles.fontFamily !== undefined)
          computedStyles.fontFamily = inputStyles.fontFamily;
        if (inputStyles.fontSize !== undefined)
          computedStyles.fontSize = `${inputStyles.fontSize}px`;
        if (inputStyles.fontWeight !== undefined)
          computedStyles.fontWeight = inputStyles.fontWeight;
        if (inputStyles.fontStyle !== undefined) computedStyles.fontStyle = inputStyles.fontStyle;
        if (inputStyles.textAlign !== undefined) computedStyles.textAlign = inputStyles.textAlign;
        if (inputStyles.letterSpacing !== undefined)
          computedStyles.letterSpacing = `${inputStyles.letterSpacing}px`;

        if (inputStyles.width !== undefined) computedStyles.width = `${inputStyles.width}px`;
        if (inputStyles.height !== undefined) computedStyles.height = `${inputStyles.height}px`;
        if (inputStyles.minWidth !== undefined)
          computedStyles.minWidth = `${inputStyles.minWidth}px`;
        if (inputStyles.minHeight !== undefined)
          computedStyles.minHeight = `${inputStyles.minHeight}px`;
        if (inputStyles.maxWidth !== undefined)
          computedStyles.maxWidth = `${inputStyles.maxWidth}px`;
        if (inputStyles.maxHeight !== undefined)
          computedStyles.maxHeight = `${inputStyles.maxHeight}px`;

        if (inputStyles.borderRadius !== undefined)
          computedStyles.borderRadius = `${inputStyles.borderRadius}px`;
        if (inputStyles.borderWidth !== undefined)
          computedStyles.borderWidth = `${inputStyles.borderWidth}px`;
        if (inputStyles.borderStyle !== undefined)
          computedStyles.borderStyle = inputStyles.borderStyle;

        if (inputStyles.paddingTop !== undefined)
          computedStyles.paddingTop = `${inputStyles.paddingTop}px`;
        if (inputStyles.paddingRight !== undefined)
          computedStyles.paddingRight = `${inputStyles.paddingRight}px`;
        if (inputStyles.paddingBottom !== undefined)
          computedStyles.paddingBottom = `${inputStyles.paddingBottom}px`;
        if (inputStyles.paddingLeft !== undefined)
          computedStyles.paddingLeft = `${inputStyles.paddingLeft}px`;

        if (inputStyles.boxShadow !== undefined) computedStyles.boxShadow = inputStyles.boxShadow;
        if (inputStyles.focusBoxShadow !== undefined)
          computedStyles.boxShadow = inputStyles.focusBoxShadow;
        if (inputStyles.opacity !== undefined) computedStyles.opacity = inputStyles.opacity;
      }

      return computedStyles;
    };

    const computedStyles = getComputedStyles();

    // Generate CSS
    let cssContent = `${cssSelector} {\n`;

    if (Object.keys(computedStyles).length === 0) {
      cssContent += '  /* No styles applied */\n';
    } else {
      Object.entries(computedStyles)
        .filter(([, value]) => value !== undefined && value !== null && value !== '')
        .forEach(([key, value]) => {
          const cssProperty = key.replace(/([A-Z])/g, '-$1').toLowerCase();
          cssContent += `  ${cssProperty}: ${value};\n`;
        });
    }

    cssContent += '}';

    return cssContent;
  };

  const [fullCssText, setFullCssText] = React.useState<string>('');

  // Update full CSS when field or styles change
  React.useEffect(() => {
    setFullCssText(getCompleteComponentCss());
  }, [
    assignedField,
    fieldStyles,
    progressBarStyles,
    buttonStyles,
    logoStyles,
    inputStyles,
    themeStyles,
  ]);

  const handleFullCssChange = (newCssText: string) => {
    setFullCssText(newCssText);

    if (!assignedField) return;

    // Parse CSS to extract styles (basic parsing)
    try {
      // Extract styles from within the selector block
      const selectorRegex = /\{([^}]+)\}/;
      const match = newCssText.match(selectorRegex);

      if (match && match[1]) {
        const stylesText = match[1];
        const newStyles = cssTextToStyles(stylesText);

        // Apply styles based on field type
        if (showTextStyling) {
          updateFieldStyles(assignedField.path, newStyles);
        }
        if (showProgressBarStyling) {
          updateProgressBarStyles(assignedField.path, newStyles);
        }
        if (showButtonStyling) {
          updateButtonStyles(assignedField.path, newStyles);
        }
        if (showLogoStyling) {
          updateLogoStyles(assignedField.path, newStyles);
        }
        if (showInputStyling) {
          updateInputStyles(assignedField.path, newStyles);
        }
      }
    } catch {
      // Silently handle CSS parsing errors
    }
  };

  const renderCssTab = () => (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <textarea
        value={fullCssText}
        onChange={e => handleFullCssChange(e.target.value)}
        style={{
          flex: 1,
          minHeight: '400px',
          padding: '16px',
          border: '1px solid #e1e5e9',
          borderRadius: '6px',
          fontFamily:
            '"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace',
          fontSize: '13px',
          lineHeight: '1.5',
          backgroundColor: '#fafbfc',
          color: '#202223',
          resize: 'none',
          outline: 'none',
          whiteSpace: 'pre',
          overflowWrap: 'normal',
          overflowX: 'auto',
          tabSize: 2,
        }}
        placeholder='/* CSS Editor - Select a component to view and edit its styles */'
        spellCheck={false}
      />
    </div>
  );

  return (
    <div className={sidebarClassName} data-testid={STYLE_SIDEBAR_TEST_ID}>
      <div className={sharedStyles.sidebarToggleWrapper}>
        <InlineStack align='space-between'>
          <SidebarToggle
            isCollapsed={isCollapsed}
            onToggle={handleToggleCollapse}
            accessibilityLabel={SIDEBAR_TOGGLE_BUTTON_LABEL}
          />
        </InlineStack>
      </div>

      {!isCollapsed && (
        <>
          <div className={sharedStyles.tabNavigation}>
            <button
              className={`${sharedStyles.tabButton} ${
                activeTab === STYLE_THEME_TAB ? sharedStyles.tabButtonActive : ''
              }`}
              onClick={() => setActiveTab(STYLE_THEME_TAB)}
            >
              {STYLE_THEME_TAB_LABEL}
            </button>
            <button
              className={`${sharedStyles.tabButton} ${
                activeTab === STYLE_COMPONENT_TAB ? sharedStyles.tabButtonActive : ''
              }`}
              onClick={() => setActiveTab(STYLE_COMPONENT_TAB)}
            >
              {STYLE_COMPONENT_TAB_LABEL}
            </button>
            <button
              className={`${sharedStyles.tabButton} ${
                activeTab === STYLE_CSS_TAB ? sharedStyles.tabButtonActive : ''
              }`}
              onClick={() => setActiveTab(STYLE_CSS_TAB)}
            >
              {STYLE_CSS_TAB_LABEL}
            </button>
          </div>

          <div className={sharedStyles.tabContent}>
            {activeTab === STYLE_THEME_TAB && renderThemeTab()}
            {activeTab === STYLE_COMPONENT_TAB && renderComponentTab()}
            {activeTab === STYLE_CSS_TAB && renderCssTab()}
          </div>
        </>
      )}
    </div>
  );
}
