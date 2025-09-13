import { useState } from 'react';
import { BlockStack, ColorPicker, Select, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import type { HSBColor } from '../../../core/utils/color-utils';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import { BORDER_STYLE_OPTIONS } from '../../shared/styling/shared-styling-constants';
import {
  CSS_PROPERTIES,
  CSS_UNITS,
  DEFAULT_DIMENSIONS,
  DEFAULT_STYLES,
  FORM_CONFIG,
  INPUT_TYPES,
  UI_LABELS,
} from '../constants/input-styler.constants';
import {
  createColorChangeHandler,
  createNumberInputHandler,
  getInitialColorStates,
  getStyleValue,
} from '../utils/input-styler.utils';

interface InputStylerProps {
  inputStyles: Record<string, unknown> | null;
  onStyleChange: (styleProperty: string, value: string | number | boolean) => void;
}

/**
 * Input field styling component with color, dimension, and typography options.
 *
 * Provides styling controls for input fields including colors,
 * dimensions, and typography options.
 */
export function InputStyler({ inputStyles, onStyleChange }: InputStylerProps) {
  const initialColors = getInitialColorStates(inputStyles);

  const [backgroundColor, setBackgroundColor] = useState<HSBColor>(initialColors.backgroundColor);
  const [textColor, setTextColor] = useState<HSBColor>(initialColors.textColor);
  const [borderColor, setBorderColor] = useState<HSBColor>(initialColors.borderColor);

  const handleBackgroundColorChange = createColorChangeHandler(
    setBackgroundColor,
    onStyleChange,
    CSS_PROPERTIES.BACKGROUND_COLOR
  );

  const handleTextColorChange = createColorChangeHandler(
    setTextColor,
    onStyleChange,
    CSS_PROPERTIES.TEXT_COLOR
  );

  const handleBorderColorChange = createColorChangeHandler(
    setBorderColor,
    onStyleChange,
    CSS_PROPERTIES.BORDER_COLOR
  );

  return (
    <div className={styles.styleEditor}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{UI_LABELS.SECTION_TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Colors Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.COLORS_SECTION}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BACKGROUND_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBackgroundColorChange} color={backgroundColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.TEXT_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleTextColorChange} color={textColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_WIDTH}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(
                    inputStyles,
                    CSS_PROPERTIES.BORDER_WIDTH,
                    DEFAULT_DIMENSIONS.BORDER_WIDTH
                  )
                )}
                onChange={createNumberInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.BORDER_WIDTH,
                  FORM_CONFIG.FALLBACK_ZERO
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_STYLE}</span>
              <Select
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                options={BORDER_STYLE_OPTIONS}
                value={String(
                  getStyleValue(
                    inputStyles,
                    CSS_PROPERTIES.BORDER_STYLE,
                    DEFAULT_STYLES.BORDER_STYLE
                  )
                )}
                onChange={value => onStyleChange(CSS_PROPERTIES.BORDER_STYLE, value)}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBorderColorChange} color={borderColor} />
              </div>
            </div>
          </div>
        </div>

        {/* Dimensions Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.DIMENSIONS_SECTION}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.HEIGHT}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(inputStyles, CSS_PROPERTIES.HEIGHT, DEFAULT_DIMENSIONS.HEIGHT)
                )}
                onChange={createNumberInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.HEIGHT,
                  DEFAULT_DIMENSIONS.HEIGHT
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_RADIUS}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(
                    inputStyles,
                    CSS_PROPERTIES.BORDER_RADIUS,
                    DEFAULT_DIMENSIONS.BORDER_RADIUS
                  )
                )}
                onChange={createNumberInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.BORDER_RADIUS,
                  DEFAULT_DIMENSIONS.BORDER_RADIUS
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FONT_SIZE}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(inputStyles, CSS_PROPERTIES.FONT_SIZE, DEFAULT_DIMENSIONS.FONT_SIZE)
                )}
                onChange={createNumberInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.FONT_SIZE,
                  DEFAULT_DIMENSIONS.FONT_SIZE
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>
          </div>
        </div>
      </BlockStack>
    </div>
  );
}
