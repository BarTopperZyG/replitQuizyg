import { useState } from 'react';
import { BlockStack, ColorPicker, Select, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { TextFieldStyles } from '../../../core/types/core-editor.types';
import { hexToHsb, HSBColor } from '../../../core/utils/color-utils';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  FONT_FAMILY_OPTIONS,
  FONT_WEIGHT_OPTIONS,
  TEXT_ALIGN_OPTIONS,
} from '../../shared/styling/shared-styling-constants';
import {
  CSS_PROPERTIES,
  CSS_UNITS,
  DEFAULT_COLORS,
  DEFAULT_DIMENSIONS,
  FORM_CONFIG,
  INPUT_CONSTRAINTS,
  INPUT_TYPES,
  UI_LABELS,
} from '../constants/progress.constants';
import {
  createTextFieldColorChangeHandler,
  createTextFieldFloatInputHandler,
  createTextFieldIntInputHandler,
  getTextFieldStyleValue,
} from '../utils/progress.utils';

interface ProgressPercentageStylerProps {
  fieldStyles: TextFieldStyles | null;
  onStyleChange: (styleProperty: keyof TextFieldStyles, value: string | number) => void;
}

/**
 * Progress percentage styling component
 *
 * Provides styling controls for progress percentage text fields including
 * colors, typography, and effects options. Features color pickers, font controls,
 * and dimension adjustments for complete text field customization.
 *
 * @component
 * @param {ProgressPercentageStylerProps} props - Component props
 * @returns {JSX.Element} Progress percentage styling interface with form controls
 *
 * @example
 * ```tsx
 * // Basic usage with text field styles
 * const textStyles = {
 *   color: '#000000',
 *   backgroundColor: '#ffffff',
 *   fontSize: 16,
 *   fontWeight: '600'
 * };
 *
 * <ProgressPercentageStyler
 *   fieldStyles={textStyles}
 *   onStyleChange={(property, value) => updateStyles(property, value)}
 * />
 *
 * // The component provides:
 * // - Color customization for text and background
 * // - Typography controls (family, size, weight, alignment)
 * // - Effects controls (border radius, opacity)
 * // - Real-time style updates via callback
 * ```
 */
export function ProgressPercentageStyler({
  fieldStyles,
  onStyleChange,
}: ProgressPercentageStylerProps) {
  // Color state management for ColorPicker
  const [textColor, setTextColor] = useState<HSBColor>(
    hexToHsb(
      String(getTextFieldStyleValue(fieldStyles, CSS_PROPERTIES.COLOR, DEFAULT_COLORS.BLACK))
    )
  );
  const [backgroundColor, setBackgroundColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getTextFieldStyleValue(fieldStyles, CSS_PROPERTIES.BACKGROUND_COLOR, DEFAULT_COLORS.WHITE)
      )
    )
  );

  // Color change handlers
  const handleTextColorChange = createTextFieldColorChangeHandler(
    setTextColor,
    onStyleChange,
    CSS_PROPERTIES.COLOR
  );
  const handleBackgroundColorChange = createTextFieldColorChangeHandler(
    setBackgroundColor,
    onStyleChange,
    CSS_PROPERTIES.BACKGROUND_COLOR
  );

  return (
    <div className={styles.styleEditor}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{UI_LABELS.PROGRESS_PERCENTAGE_STYLING}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Colors Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.COLORS}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.TEXT_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleTextColorChange} color={textColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BACKGROUND_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBackgroundColorChange} color={backgroundColor} />
              </div>
            </div>
          </div>
        </div>

        {/* Typography Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.TYPOGRAPHY}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FONT_FAMILY}</span>
              <Select
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                options={FONT_FAMILY_OPTIONS}
                value={String(
                  getTextFieldStyleValue(
                    fieldStyles,
                    CSS_PROPERTIES.FONT_FAMILY,
                    FORM_CONFIG.DEFAULT_FONT_FAMILY
                  )
                )}
                onChange={value => onStyleChange(CSS_PROPERTIES.FONT_FAMILY, value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FONT_SIZE}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(getTextFieldStyleValue(fieldStyles, CSS_PROPERTIES.FONT_SIZE, 16))}
                onChange={createTextFieldIntInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.FONT_SIZE,
                  16
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FONT_WEIGHT}</span>
              <Select
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                options={FONT_WEIGHT_OPTIONS}
                value={String(
                  getTextFieldStyleValue(
                    fieldStyles,
                    CSS_PROPERTIES.FONT_WEIGHT,
                    FORM_CONFIG.DEFAULT_FONT_WEIGHT
                  )
                )}
                onChange={value => onStyleChange(CSS_PROPERTIES.FONT_WEIGHT, value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.TEXT_ALIGN}</span>
              <Select
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                options={TEXT_ALIGN_OPTIONS}
                value={String(
                  getTextFieldStyleValue(fieldStyles, CSS_PROPERTIES.TEXT_ALIGN, 'center')
                )}
                onChange={value => onStyleChange(CSS_PROPERTIES.TEXT_ALIGN, value)}
              />
            </div>
          </div>
        </div>

        {/* Effects Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.EFFECTS}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_RADIUS}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(getTextFieldStyleValue(fieldStyles, CSS_PROPERTIES.BORDER_RADIUS, 4))}
                onChange={createTextFieldIntInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.BORDER_RADIUS,
                  4
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.OPACITY}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getTextFieldStyleValue(
                    fieldStyles,
                    CSS_PROPERTIES.OPACITY,
                    DEFAULT_DIMENSIONS.OPACITY
                  )
                )}
                onChange={createTextFieldFloatInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.OPACITY,
                  DEFAULT_DIMENSIONS.OPACITY
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                min={INPUT_CONSTRAINTS.OPACITY_MIN}
                max={INPUT_CONSTRAINTS.OPACITY_MAX}
                step={DEFAULT_DIMENSIONS.OPACITY_STEP}
              />
            </div>
          </div>
        </div>
      </BlockStack>
    </div>
  );
}
