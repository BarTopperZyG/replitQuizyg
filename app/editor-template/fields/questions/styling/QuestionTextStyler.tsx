import { useState } from 'react';
import { BlockStack, Text, TextField, Select, ColorPicker, Checkbox } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { QuestionTextStyles } from '../types/question-styles.types';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  FONT_FAMILY_OPTIONS,
  FONT_WEIGHT_OPTIONS,
  TEXT_ALIGN_OPTIONS,
  TEXT_TRANSFORM_OPTIONS,
} from '../../shared/styling/shared-styling-constants';
import { hexToHsb, hsbObjectToHex, HSBColor } from '../../../core/utils/color-utils';

const QUESTION_TEXT_STYLER_CONSTANTS = {
  DEFAULT_COLOR: '#000000',
  DEFAULT_REQUIRED_COLOR: '#dc2626',
  DEFAULT_REQUIRED_SYMBOL: '*',
  SECTION_TITLE: 'Question Text',
  TYPOGRAPHY_TITLE: 'Typography',
  APPEARANCE_TITLE: 'Appearance',
  SPACING_TITLE: 'Spacing',
  REQUIRED_TITLE: 'Required Field',
} as const;

interface QuestionTextStylerProps {
  questionTextStyles: QuestionTextStyles | null;
  onStyleChange: (property: keyof QuestionTextStyles, value: string | number | boolean) => void;
}

/**
 * Question text styling component
 *
 * Provides comprehensive styling controls for question text/labels including typography,
 * appearance, spacing, and required field indicators.
 */
export function QuestionTextStyler({ questionTextStyles, onStyleChange }: QuestionTextStylerProps) {
  // Helper to get style values with defaults
  const getStyleValue = (
    property: keyof QuestionTextStyles,
    defaultValue: string | number | boolean = ''
  ) => {
    return questionTextStyles?.[property] ?? defaultValue;
  };

  // Color state management for ColorPicker
  const [textColor, setTextColor] = useState<HSBColor>(
    hexToHsb(String(getStyleValue('color', QUESTION_TEXT_STYLER_CONSTANTS.DEFAULT_COLOR)))
  );
  const [requiredColor, setRequiredColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue('requiredColor', QUESTION_TEXT_STYLER_CONSTANTS.DEFAULT_REQUIRED_COLOR))
    )
  );

  // Color change handlers
  const handleTextColorChange = (color: HSBColor) => {
    setTextColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('color', hexValue);
  };

  const handleRequiredColorChange = (color: HSBColor) => {
    setRequiredColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('requiredColor', hexValue);
  };

  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{QUESTION_TEXT_STYLER_CONSTANTS.SECTION_TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Typography Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_TEXT_STYLER_CONSTANTS.TYPOGRAPHY_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Font Family</span>
              <Select
                label=''
                labelHidden
                options={FONT_FAMILY_OPTIONS}
                value={String(getStyleValue('fontFamily', ''))}
                onChange={value => onStyleChange('fontFamily', String(value))}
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
                onChange={value => onStyleChange('fontWeight', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Font Style</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Normal', value: 'normal' },
                  { label: 'Italic', value: 'italic' },
                ]}
                value={String(getStyleValue('fontStyle', 'normal'))}
                onChange={value => onStyleChange('fontStyle', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Line Height</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('lineHeight', 1.5))}
                onChange={value => onStyleChange('lineHeight', parseFloat(String(value)) || 1.5)}
                autoComplete={AUTO_COMPLETE_OFF}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Letter Spacing</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('letterSpacing', 0))}
                onChange={value => onStyleChange('letterSpacing', parseFloat(String(value)) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_TEXT_STYLER_CONSTANTS.APPEARANCE_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleTextColorChange} color={textColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Align</span>
              <Select
                label=''
                labelHidden
                options={TEXT_ALIGN_OPTIONS}
                value={String(getStyleValue('textAlign', 'left'))}
                onChange={value => onStyleChange('textAlign', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Transform</span>
              <Select
                label=''
                labelHidden
                options={TEXT_TRANSFORM_OPTIONS}
                value={String(getStyleValue('textTransform', 'none'))}
                onChange={value => onStyleChange('textTransform', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Text Decoration</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'None', value: 'none' },
                  { label: 'Underline', value: 'underline' },
                  { label: 'Line Through', value: 'line-through' },
                  { label: 'Overline', value: 'overline' },
                ]}
                value={String(getStyleValue('textDecoration', 'none'))}
                onChange={value => onStyleChange('textDecoration', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Opacity</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('opacity', 1))}
                onChange={value =>
                  onStyleChange('opacity', Math.min(1, Math.max(0, parseFloat(String(value)) || 1)))
                }
                autoComplete={AUTO_COMPLETE_OFF}
                min='0'
                max='1'
              />
            </div>
          </div>
        </div>

        {/* Required Field Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_TEXT_STYLER_CONSTANTS.REQUIRED_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Show Required Indicator</span>
              <Checkbox
                label=''
                labelHidden
                checked={Boolean(getStyleValue('required', false))}
                onChange={checked => onStyleChange('required', checked)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Required Symbol</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(
                  getStyleValue(
                    'requiredSymbol',
                    QUESTION_TEXT_STYLER_CONSTANTS.DEFAULT_REQUIRED_SYMBOL
                  )
                )}
                onChange={value => onStyleChange('requiredSymbol', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                maxLength={5}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Required Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleRequiredColorChange} color={requiredColor} />
              </div>
            </div>
          </div>
        </div>

        {/* Spacing Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_TEXT_STYLER_CONSTANTS.SPACING_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Margin Top</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('marginTop', 0))}
                onChange={value => onStyleChange('marginTop', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Margin Bottom</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('marginBottom', 0))}
                onChange={value => onStyleChange('marginBottom', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Top</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingTop', 0))}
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
                value={String(getStyleValue('paddingBottom', 0))}
                onChange={value => onStyleChange('paddingBottom', parseInt(value) || 0)}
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
