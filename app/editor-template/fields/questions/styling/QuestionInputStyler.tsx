import { useState } from 'react';
import { BlockStack, Text, TextField, Select, ColorPicker } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { QuestionInputStyles } from '../types/question-styles.types';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  FONT_FAMILY_OPTIONS,
  FONT_WEIGHT_OPTIONS,
  TEXT_ALIGN_OPTIONS,
  BORDER_STYLE_OPTIONS,
} from '../../shared/styling/shared-styling-constants';
import { hexToHsb, hsbObjectToHex, HSBColor } from '../../../core/utils/color-utils';

const QUESTION_INPUT_STYLER_CONSTANTS = {
  DEFAULT_BACKGROUND_COLOR: '#ffffff',
  DEFAULT_TEXT_COLOR: '#000000',
  DEFAULT_BORDER_COLOR: '#cccccc',
  DEFAULT_PLACEHOLDER_COLOR: '#999999',
  DEFAULT_FOCUS_BORDER_COLOR: '#0066cc',
  DEFAULT_VALID_BORDER_COLOR: '#22c55e',
  DEFAULT_INVALID_BORDER_COLOR: '#ef4444',
  SECTION_TITLE: 'Input Field',
  COLORS_TITLE: 'Colors',
  FOCUS_STATES_TITLE: 'Focus States',
  VALIDATION_STATES_TITLE: 'Validation States',
  TYPOGRAPHY_TITLE: 'Typography',
  DIMENSIONS_TITLE: 'Dimensions',
  BORDER_TITLE: 'Border & Shape',
  SPACING_TITLE: 'Spacing',
} as const;

interface QuestionInputStylerProps {
  questionInputStyles: QuestionInputStyles | null;
  onStyleChange: (property: keyof QuestionInputStyles, value: string | number | boolean) => void;
}

/**
 * Question input styling component
 *
 * Provides comprehensive styling controls for question input fields including colors,
 * focus states, validation states, typography, dimensions, and spacing.
 */
export function QuestionInputStyler({
  questionInputStyles,
  onStyleChange,
}: QuestionInputStylerProps) {
  // Helper to get style values with defaults
  const getStyleValue = (
    property: keyof QuestionInputStyles,
    defaultValue: string | number | boolean = ''
  ) => {
    return questionInputStyles?.[property] ?? defaultValue;
  };

  // Color state management for ColorPicker
  const [backgroundColor, setBackgroundColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue('backgroundColor', QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_BACKGROUND_COLOR)
      )
    )
  );
  const [textColor, setTextColor] = useState<HSBColor>(
    hexToHsb(String(getStyleValue('textColor', QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_TEXT_COLOR)))
  );
  const [borderColor, setBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue('borderColor', QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_BORDER_COLOR))
    )
  );
  const [placeholderColor, setPlaceholderColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue('placeholderColor', QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_PLACEHOLDER_COLOR)
      )
    )
  );
  const [focusBorderColor, setFocusBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue(
          'focusBorderColor',
          QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_FOCUS_BORDER_COLOR
        )
      )
    )
  );
  const [validBorderColor, setValidBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue(
          'validBorderColor',
          QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_VALID_BORDER_COLOR
        )
      )
    )
  );
  const [invalidBorderColor, setInvalidBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue(
          'invalidBorderColor',
          QUESTION_INPUT_STYLER_CONSTANTS.DEFAULT_INVALID_BORDER_COLOR
        )
      )
    )
  );

  // Color change handlers
  const handleBackgroundColorChange = (color: HSBColor) => {
    setBackgroundColor(color);
    onStyleChange('backgroundColor', hsbObjectToHex(color));
  };

  const handleTextColorChange = (color: HSBColor) => {
    setTextColor(color);
    onStyleChange('textColor', hsbObjectToHex(color));
  };

  const handleBorderColorChange = (color: HSBColor) => {
    setBorderColor(color);
    onStyleChange('borderColor', hsbObjectToHex(color));
  };

  const handlePlaceholderColorChange = (color: HSBColor) => {
    setPlaceholderColor(color);
    onStyleChange('placeholderColor', hsbObjectToHex(color));
  };

  const handleFocusBorderColorChange = (color: HSBColor) => {
    setFocusBorderColor(color);
    onStyleChange('focusBorderColor', hsbObjectToHex(color));
  };

  const handleValidBorderColorChange = (color: HSBColor) => {
    setValidBorderColor(color);
    onStyleChange('validBorderColor', hsbObjectToHex(color));
  };

  const handleInvalidBorderColorChange = (color: HSBColor) => {
    setInvalidBorderColor(color);
    onStyleChange('invalidBorderColor', hsbObjectToHex(color));
  };

  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{QUESTION_INPUT_STYLER_CONSTANTS.SECTION_TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Colors Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.COLORS_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Background Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBackgroundColorChange} color={backgroundColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleTextColorChange} color={textColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBorderColorChange} color={borderColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Placeholder Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handlePlaceholderColorChange} color={placeholderColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Placeholder Style</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Normal', value: 'normal' },
                  { label: 'Italic', value: 'italic' },
                ]}
                value={String(getStyleValue('placeholderFontStyle', 'normal'))}
                onChange={value => onStyleChange('placeholderFontStyle', value)}
              />
            </div>
          </div>
        </div>

        {/* Focus States Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.FOCUS_STATES_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Focus Border Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleFocusBorderColorChange} color={focusBorderColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Focus Box Shadow</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(getStyleValue('focusBoxShadow', ''))}
                onChange={value => onStyleChange('focusBoxShadow', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='0 0 0 3px rgba(0, 102, 204, 0.1)'
              />
            </div>
          </div>
        </div>

        {/* Validation States Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.VALIDATION_STATES_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Valid Border Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleValidBorderColorChange} color={validBorderColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Invalid Border Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleInvalidBorderColorChange} color={invalidBorderColor} />
              </div>
            </div>
          </div>
        </div>

        {/* Typography Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.TYPOGRAPHY_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Font Family</span>
              <Select
                label=''
                labelHidden
                options={FONT_FAMILY_OPTIONS}
                value={String(getStyleValue('fontFamily', ''))}
                onChange={value => onStyleChange('fontFamily', value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Font Size</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('fontSize', 16))}
                onChange={value => onStyleChange('fontSize', parseInt(value) || 16)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Font Weight</span>
              <Select
                label=''
                labelHidden
                options={FONT_WEIGHT_OPTIONS}
                value={String(getStyleValue('fontWeight', 'normal'))}
                onChange={value => onStyleChange('fontWeight', value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Align</span>
              <Select
                label=''
                labelHidden
                options={TEXT_ALIGN_OPTIONS}
                value={String(getStyleValue('textAlign', 'left'))}
                onChange={value => onStyleChange('textAlign', value)}
              />
            </div>
          </div>
        </div>

        {/* Dimensions Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.DIMENSIONS_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('width', ''))}
                onChange={value => onStyleChange('width', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Height</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('height', ''))}
                onChange={value => onStyleChange('height', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Min Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('minWidth', ''))}
                onChange={value => onStyleChange('minWidth', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Max Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('maxWidth', ''))}
                onChange={value => onStyleChange('maxWidth', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>

        {/* Border & Shape Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.BORDER_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('borderWidth', 1))}
                onChange={value => onStyleChange('borderWidth', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Style</span>
              <Select
                label=''
                labelHidden
                options={BORDER_STYLE_OPTIONS}
                value={String(getStyleValue('borderStyle', 'solid'))}
                onChange={value => onStyleChange('borderStyle', value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Radius</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('borderRadius', 4))}
                onChange={value => onStyleChange('borderRadius', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>

        {/* Spacing Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_INPUT_STYLER_CONSTANTS.SPACING_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Top</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingTop', 8))}
                onChange={value => onStyleChange('paddingTop', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Bottom</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingBottom', 8))}
                onChange={value => onStyleChange('paddingBottom', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Left</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingLeft', 12))}
                onChange={value => onStyleChange('paddingLeft', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Right</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingRight', 12))}
                onChange={value => onStyleChange('paddingRight', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>
      </BlockStack>
    </div>
  );
}
