import { useState } from 'react';
import { BlockStack, Text, TextField, Select, ColorPicker } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { QuestionBlockStyles } from '../types/question-styles.types';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import { BORDER_STYLE_OPTIONS } from '../../shared/styling/shared-styling-constants';
import { hexToHsb, hsbObjectToHex, HSBColor } from '../../../core/utils/color-utils';

const QUESTION_BLOCK_STYLER_CONSTANTS = {
  DEFAULT_BACKGROUND_COLOR: '#ffffff',
  DEFAULT_BORDER_COLOR: '#e5e5e5',
  SECTION_TITLE: 'Question Block',
  LAYOUT_TITLE: 'Layout & Dimensions',
  BACKGROUND_TITLE: 'Background & Border',
  SPACING_TITLE: 'Spacing',
  FLEXBOX_TITLE: 'Flexbox Layout',
  EFFECTS_TITLE: 'Effects',
  RESPONSIVE_TITLE: 'Responsive',
} as const;

interface QuestionBlockStylerProps {
  questionBlockStyles: QuestionBlockStyles | null;
  onStyleChange: (property: keyof QuestionBlockStyles, value: string | number | boolean) => void;
}

/**
 * Question block styling component
 *
 * Provides comprehensive styling controls for question block containers including layout,
 * dimensions, background, borders, spacing, flexbox properties, effects, and responsive settings.
 */
export function QuestionBlockStyler({
  questionBlockStyles,
  onStyleChange,
}: QuestionBlockStylerProps) {
  // Helper to get style values with defaults
  const getStyleValue = (
    property: keyof QuestionBlockStyles,
    defaultValue: string | number | boolean = ''
  ) => {
    return questionBlockStyles?.[property] ?? defaultValue;
  };

  // Color state management for ColorPicker
  const [backgroundColor, setBackgroundColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue('backgroundColor', QUESTION_BLOCK_STYLER_CONSTANTS.DEFAULT_BACKGROUND_COLOR)
      )
    )
  );
  const [borderColor, setBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue('borderColor', QUESTION_BLOCK_STYLER_CONSTANTS.DEFAULT_BORDER_COLOR))
    )
  );

  // Color change handlers
  const handleBackgroundColorChange = (color: HSBColor) => {
    setBackgroundColor(color);
    onStyleChange('backgroundColor', hsbObjectToHex(color));
  };

  const handleBorderColorChange = (color: HSBColor) => {
    setBorderColor(color);
    onStyleChange('borderColor', hsbObjectToHex(color));
  };

  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.SECTION_TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Layout & Dimensions Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.LAYOUT_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Display</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Block', value: 'block' },
                  { label: 'Flex', value: 'flex' },
                  { label: 'Inline Block', value: 'inline-block' },
                ]}
                value={String(getStyleValue('display', 'block'))}
                onChange={value => onStyleChange('display', String(value))}
              />
            </div>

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

        {/* Background & Border Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.BACKGROUND_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Background Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBackgroundColorChange} color={backgroundColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Background Image</span>
              <TextField
                label=''
                labelHidden
                type='url'
                value={String(getStyleValue('backgroundImage', ''))}
                onChange={value => onStyleChange('backgroundImage', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='https://example.com/image.jpg'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Background Size</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Auto', value: 'auto' },
                  { label: 'Cover', value: 'cover' },
                  { label: 'Contain', value: 'contain' },
                ]}
                value={String(getStyleValue('backgroundSize', 'auto'))}
                onChange={value => onStyleChange('backgroundSize', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Color</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBorderColorChange} color={borderColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('borderWidth', 0))}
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
                onChange={value => onStyleChange('borderStyle', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Border Radius</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('borderRadius', 0))}
                onChange={value => onStyleChange('borderRadius', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>

        {/* Flexbox Layout Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.FLEXBOX_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Flex Direction</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Row', value: 'row' },
                  { label: 'Column', value: 'column' },
                ]}
                value={String(getStyleValue('flexDirection', 'column'))}
                onChange={value => onStyleChange('flexDirection', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Align Items</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Flex Start', value: 'flex-start' },
                  { label: 'Center', value: 'center' },
                  { label: 'Flex End', value: 'flex-end' },
                  { label: 'Stretch', value: 'stretch' },
                ]}
                value={String(getStyleValue('alignItems', 'flex-start'))}
                onChange={value => onStyleChange('alignItems', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Justify Content</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Flex Start', value: 'flex-start' },
                  { label: 'Center', value: 'center' },
                  { label: 'Flex End', value: 'flex-end' },
                  { label: 'Space Between', value: 'space-between' },
                ]}
                value={String(getStyleValue('justifyContent', 'flex-start'))}
                onChange={value => onStyleChange('justifyContent', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Gap</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('gap', 8))}
                onChange={value => onStyleChange('gap', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>
          </div>
        </div>

        {/* Spacing Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.SPACING_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Padding Top</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('paddingTop', 16))}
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
                value={String(getStyleValue('paddingBottom', 16))}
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
                value={String(getStyleValue('paddingLeft', 16))}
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
                value={String(getStyleValue('paddingRight', 16))}
                onChange={value => onStyleChange('paddingRight', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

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
          </div>
        </div>

        {/* Effects Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.EFFECTS_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Box Shadow</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(getStyleValue('boxShadow', ''))}
                onChange={value => onStyleChange('boxShadow', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='0 2px 4px rgba(0, 0, 0, 0.1)'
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

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Transform</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(getStyleValue('transform', ''))}
                onChange={value => onStyleChange('transform', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='scale(1) rotate(0deg)'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Transition</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(getStyleValue('transition', ''))}
                onChange={value => onStyleChange('transition', value)}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='all 0.3s ease'
              />
            </div>
          </div>
        </div>

        {/* Responsive Section */}
        <div className={styles.styleSubsection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_BLOCK_STYLER_CONSTANTS.RESPONSIVE_TITLE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Mobile Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('mobileWidth', ''))}
                onChange={value => onStyleChange('mobileWidth', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Tablet Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('tabletWidth', ''))}
                onChange={value => onStyleChange('tabletWidth', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Desktop Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(getStyleValue('desktopWidth', ''))}
                onChange={value => onStyleChange('desktopWidth', parseInt(value) || 0)}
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
