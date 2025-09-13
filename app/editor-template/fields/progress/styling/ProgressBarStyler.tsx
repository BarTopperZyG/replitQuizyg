import { useState } from 'react';
import { BlockStack, Button, ColorPicker, Select, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import { hexToHsb, HSBColor } from '../../../core/utils/color-utils';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  FONT_FAMILY_OPTIONS,
  FONT_WEIGHT_OPTIONS,
} from '../../shared/styling/shared-styling-constants';
import {
  BUTTON_CONFIG,
  CSS_PROPERTIES,
  CSS_UNITS,
  DEFAULT_COLORS,
  DEFAULT_DIMENSIONS,
  FONT_STYLE_OPTIONS,
  FORM_CONFIG,
  HELP_TEXT,
  INPUT_CONSTRAINTS,
  INPUT_TYPES,
  PLACEHOLDERS,
  POSITION_OPTIONS,
  UI_LABELS,
} from '../constants/progress.constants';
import { ProgressBarSidebarStyles } from '../types/progress-field.types';
import {
  createColorChangeHandler,
  createFloatInputHandler,
  createIntInputHandler,
  createToggleHandler,
  getStyleValue,
  getToggleText,
  getToggleVariant,
} from '../utils/progress.utils';

interface ProgressBarStylerProps {
  progressBarStyles: Partial<ProgressBarSidebarStyles> | null;
  onStyleChange: (
    styleProperty: keyof ProgressBarSidebarStyles,
    value: string | number | boolean
  ) => void;
}

/**
 * Progress bar styling component
 *
 * Provides comprehensive styling controls for progress bars including filling/default colors,
 * border color, dimensions (with consistent border radius), effects, and percentage display options.
 * Features color pickers, toggle controls, and responsive form inputs for complete customization.
 *
 * @component
 * @param {ProgressBarStylerProps} props - Component props
 * @returns {JSX.Element} Progress bar styling interface with comprehensive controls
 *
 * @example
 * ```tsx
 * // Basic usage with progress bar styles
 * const progressStyles = {
 *   primaryColor: '#4F46E5',
 *   backgroundColor: '#E6E8EC',
 *   height: 20,
 *   borderRadius: 8
 * };
 *
 * <ProgressBarStyler
 *   progressBarStyles={progressStyles}
 *   onStyleChange={(property, value) => updateStyles(property, value)}
 * />
 *
 * // The component provides:
 * // - Color customization with live preview
 * // - Dimension controls with pixel units
 * // - Toggle switches for effects (gradient, animation)
 * // - Typography controls for percentage text
 * // - Position controls for percentage placement
 * ```
 */
export function ProgressBarStyler({ progressBarStyles, onStyleChange }: ProgressBarStylerProps) {
  // Color state management for ColorPicker
  const [fillingColor, setFillingColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue(progressBarStyles, CSS_PROPERTIES.PRIMARY_COLOR, DEFAULT_COLORS.PRIMARY))
    )
  );
  const [defaultColor, setDefaultColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue(progressBarStyles, CSS_PROPERTIES.BACKGROUND_COLOR, DEFAULT_COLORS.BACKGROUND)
      )
    )
  );
  const [borderColor, setBorderColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue(progressBarStyles, CSS_PROPERTIES.BORDER_COLOR, DEFAULT_COLORS.BORDER))
    )
  );
  const [percentageColor, setPercentageColor] = useState<HSBColor>(
    hexToHsb(
      String(
        getStyleValue(progressBarStyles, CSS_PROPERTIES.PERCENTAGE_COLOR, DEFAULT_COLORS.WHITE)
      )
    )
  );
  const [labelColor, setLabelColor] = useState<HSBColor>(
    hexToHsb(
      String(getStyleValue(progressBarStyles, CSS_PROPERTIES.LABEL_COLOR, DEFAULT_COLORS.TEXT))
    )
  );

  // Color change handlers
  const handleFillingColorChange = createColorChangeHandler(
    setFillingColor,
    onStyleChange,
    CSS_PROPERTIES.PRIMARY_COLOR
  );
  const handleDefaultColorChange = createColorChangeHandler(
    setDefaultColor,
    onStyleChange,
    CSS_PROPERTIES.BACKGROUND_COLOR
  );
  const handleBorderColorChange = createColorChangeHandler(
    setBorderColor,
    onStyleChange,
    CSS_PROPERTIES.BORDER_COLOR
  );
  const handlePercentageColorChange = createColorChangeHandler(
    setPercentageColor,
    onStyleChange,
    CSS_PROPERTIES.PERCENTAGE_COLOR
  );
  const handleLabelColorChange = createColorChangeHandler(
    setLabelColor,
    onStyleChange,
    CSS_PROPERTIES.LABEL_COLOR
  );

  return (
    <div className={styles.styleEditor}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{UI_LABELS.PROGRESS_BAR_STYLING}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Appearance Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.APPEARANCE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            {/* Colors */}
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FILLING_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleFillingColorChange} color={fillingColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.DEFAULT_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleDefaultColorChange} color={defaultColor} />
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleBorderColorChange} color={borderColor} />
              </div>
            </div>
          </div>
        </div>

        {/* Size & Shape Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.SIZE_SHAPE}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.HEIGHT}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(progressBarStyles, CSS_PROPERTIES.HEIGHT, DEFAULT_DIMENSIONS.HEIGHT)
                )}
                onChange={createIntInputHandler(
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
                min={INPUT_CONSTRAINTS.BORDER_RADIUS_MIN}
                value={String(
                  getStyleValue(
                    progressBarStyles,
                    CSS_PROPERTIES.BORDER_RADIUS,
                    DEFAULT_DIMENSIONS.BORDER_RADIUS
                  )
                )}
                onChange={createIntInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.BORDER_RADIUS,
                  DEFAULT_DIMENSIONS.BORDER_RADIUS
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
                helpText={HELP_TEXT.BORDER_RADIUS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.BORDER_WIDTH}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                min={INPUT_CONSTRAINTS.BORDER_WIDTH_MIN}
                value={String(
                  getStyleValue(
                    progressBarStyles,
                    CSS_PROPERTIES.BORDER_WIDTH,
                    DEFAULT_DIMENSIONS.BORDER_WIDTH
                  )
                )}
                onChange={createIntInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.BORDER_WIDTH,
                  DEFAULT_DIMENSIONS.BORDER_WIDTH
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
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
              <span className={styles.propertyLabel}>{UI_LABELS.GRADIENT}</span>
              <div className={styles.toggleCompact}>
                <Button
                  onClick={createToggleHandler(
                    onStyleChange,
                    CSS_PROPERTIES.GRADIENT,
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.GRADIENT, false)
                  )}
                  variant={getToggleVariant(
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.GRADIENT, false)
                  )}
                  size={BUTTON_CONFIG.SIZE_MEDIUM}
                >
                  {getToggleText(getStyleValue(progressBarStyles, CSS_PROPERTIES.GRADIENT, false))}
                </Button>
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.ANIMATION}</span>
              <div className={styles.toggleCompact}>
                <Button
                  onClick={createToggleHandler(
                    onStyleChange,
                    CSS_PROPERTIES.ANIMATED,
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.ANIMATED, false)
                  )}
                  variant={getToggleVariant(
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.ANIMATED, false)
                  )}
                  size={BUTTON_CONFIG.SIZE_MEDIUM}
                >
                  {getToggleText(getStyleValue(progressBarStyles, CSS_PROPERTIES.ANIMATED, false))}
                </Button>
              </div>
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.ANIMATION_SPEED}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                step={INPUT_CONSTRAINTS.ANIMATION_SPEED_STEP}
                value={String(
                  getStyleValue(
                    progressBarStyles,
                    CSS_PROPERTIES.ANIMATION_SPEED,
                    DEFAULT_DIMENSIONS.ANIMATION_SPEED
                  )
                )}
                onChange={createFloatInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.ANIMATION_SPEED,
                  DEFAULT_DIMENSIONS.ANIMATION_SPEED
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.SECONDS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.OPACITY}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                min={INPUT_CONSTRAINTS.OPACITY_MIN}
                max={INPUT_CONSTRAINTS.OPACITY_MAX}
                step={DEFAULT_DIMENSIONS.OPACITY_STEP}
                value={String(
                  getStyleValue(
                    progressBarStyles,
                    CSS_PROPERTIES.OPACITY,
                    DEFAULT_DIMENSIONS.OPACITY
                  )
                )}
                onChange={createFloatInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.OPACITY,
                  DEFAULT_DIMENSIONS.OPACITY
                )}
                autoComplete={AUTO_COMPLETE_OFF}
              />
            </div>
          </div>
        </div>

        {/* Text Display Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.TEXT_DISPLAY}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.SHOW_PERCENTAGE}</span>
              <div className={styles.toggleCompact}>
                <Button
                  onClick={createToggleHandler(
                    onStyleChange,
                    CSS_PROPERTIES.SHOW_PERCENTAGE,
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.SHOW_PERCENTAGE, true)
                  )}
                  variant={getToggleVariant(
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.SHOW_PERCENTAGE, true)
                  )}
                  size={BUTTON_CONFIG.SIZE_MEDIUM}
                >
                  {getToggleText(
                    getStyleValue(progressBarStyles, CSS_PROPERTIES.SHOW_PERCENTAGE, true)
                  )}
                </Button>
              </div>
            </div>

            {/* Show percentage controls only when enabled */}
            {getStyleValue(progressBarStyles, CSS_PROPERTIES.SHOW_PERCENTAGE, true) && (
              <>
                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.POSITION}</span>
                  <Select
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    options={POSITION_OPTIONS as unknown as (typeof POSITION_OPTIONS)[number][]}
                    value={String(
                      getStyleValue(progressBarStyles, CSS_PROPERTIES.PERCENTAGE_POSITION, 'center')
                    )}
                    onChange={value => onStyleChange(CSS_PROPERTIES.PERCENTAGE_POSITION, value)}
                  />
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.COLOR}</span>
                  <div className={styles.colorPickerPolaris}>
                    <ColorPicker onChange={handlePercentageColorChange} color={percentageColor} />
                  </div>
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.FONT_SIZE}</span>
                  <TextField
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    type={INPUT_TYPES.NUMBER}
                    value={String(
                      getStyleValue(
                        progressBarStyles,
                        CSS_PROPERTIES.PERCENTAGE_FONT_SIZE,
                        DEFAULT_DIMENSIONS.PERCENTAGE_FONT_SIZE
                      )
                    )}
                    onChange={createIntInputHandler(
                      onStyleChange,
                      CSS_PROPERTIES.PERCENTAGE_FONT_SIZE,
                      DEFAULT_DIMENSIONS.PERCENTAGE_FONT_SIZE
                    )}
                    autoComplete={AUTO_COMPLETE_OFF}
                    suffix={CSS_UNITS.PIXELS}
                  />
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.FONT_FAMILY}</span>
                  <Select
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    options={
                      FONT_FAMILY_OPTIONS as unknown as (typeof FONT_FAMILY_OPTIONS)[number][]
                    }
                    value={String(
                      getStyleValue(
                        progressBarStyles,
                        CSS_PROPERTIES.PERCENTAGE_FONT_FAMILY,
                        FORM_CONFIG.DEFAULT_FONT_FAMILY
                      )
                    )}
                    onChange={value => onStyleChange(CSS_PROPERTIES.PERCENTAGE_FONT_FAMILY, value)}
                  />
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.FONT_WEIGHT}</span>
                  <Select
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    options={FONT_WEIGHT_OPTIONS}
                    value={String(
                      getStyleValue(
                        progressBarStyles,
                        CSS_PROPERTIES.PERCENTAGE_FONT_WEIGHT,
                        FORM_CONFIG.DEFAULT_FONT_WEIGHT
                      )
                    )}
                    onChange={value => onStyleChange(CSS_PROPERTIES.PERCENTAGE_FONT_WEIGHT, value)}
                  />
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.FONT_STYLE}</span>
                  <Select
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    options={FONT_STYLE_OPTIONS as unknown as (typeof FONT_STYLE_OPTIONS)[number][]}
                    value={String(
                      getStyleValue(
                        progressBarStyles,
                        CSS_PROPERTIES.PERCENTAGE_FONT_STYLE,
                        'normal'
                      )
                    )}
                    onChange={value => onStyleChange(CSS_PROPERTIES.PERCENTAGE_FONT_STYLE, value)}
                  />
                </div>

                <div className={styles.propertyRow}>
                  <span className={styles.propertyLabel}>{UI_LABELS.TEXT_SHADOW}</span>
                  <TextField
                    label={FORM_CONFIG.EMPTY_LABEL}
                    labelHidden
                    type={INPUT_TYPES.TEXT}
                    value={String(
                      getStyleValue(progressBarStyles, CSS_PROPERTIES.PERCENTAGE_TEXT_SHADOW, '')
                    )}
                    onChange={value => onStyleChange(CSS_PROPERTIES.PERCENTAGE_TEXT_SHADOW, value)}
                    autoComplete={AUTO_COMPLETE_OFF}
                    placeholder={PLACEHOLDERS.TEXT_SHADOW}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Label Styling Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.LABEL_STYLING}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.FONT_SIZE}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={String(
                  getStyleValue(
                    progressBarStyles,
                    CSS_PROPERTIES.LABEL_FONT_SIZE,
                    DEFAULT_DIMENSIONS.LABEL_FONT_SIZE
                  )
                )}
                onChange={createIntInputHandler(
                  onStyleChange,
                  CSS_PROPERTIES.LABEL_FONT_SIZE,
                  DEFAULT_DIMENSIONS.LABEL_FONT_SIZE
                )}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.COLOR}</span>
              <div className={styles.colorPickerPolaris}>
                <ColorPicker onChange={handleLabelColorChange} color={labelColor} />
              </div>
            </div>
          </div>
        </div>
      </BlockStack>
    </div>
  );
}
