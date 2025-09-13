import { BlockStack, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  CSS_UNITS,
  FORM_CONFIG,
  INPUT_CONFIG,
  INPUT_TYPES,
  UI_LABELS,
} from '../constants/media-styler.constants';
import {
  createBorderRadiusChangeHandler,
  createHeightChangeHandler,
  createOpacityChangeHandler,
  createWidthChangeHandler,
  getBorderRadiusValue,
  getHeightValue,
  getOpacityValue,
  getWidthValue,
} from '../utils/media-styler.utils';

interface MediaStylerProps {
  logoStyles: Record<string, unknown> | null;
  onStyleChange: (styleProperty: string, value: string | number | boolean) => void;
}

/**
 * Media styling component
 *
 * Provides styling controls for media elements including dimensions
 * and basic appearance properties. Offers user-friendly controls for
 * adjusting width, height, border radius, and opacity of media elements.
 *
 * @component
 * @param {MediaStylerProps} props - Component props
 * @returns {JSX.Element} Media styling interface with form controls
 *
 * @example
 * ```tsx
 * // Basic usage with logo styles
 * const logoStyles = { width: 150, height: 100, opacity: 0.8 };
 *
 * <MediaStyler
 *   logoStyles={logoStyles}
 *   onStyleChange={(property, value) => updateStyles(property, value)}
 * />
 *
 * // The component provides:
 * // - Width and height controls with pixel units
 * // - Border radius for rounded corners
 * // - Opacity slider with 0.1 step increments
 * // - Real-time style updates via callback
 * ```
 */
export function MediaStyler({ logoStyles, onStyleChange }: MediaStylerProps) {
  return (
    <div className={styles.styleEditor}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{UI_LABELS.SECTION_TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.SMALL}>
        {/* Dimensions Section */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{UI_LABELS.DIMENSIONS_SECTION}</strong>
          </Text>
          <div className={styles.propertyGrid}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.WIDTH}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={getWidthValue(logoStyles)}
                onChange={createWidthChangeHandler(onStyleChange)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix={CSS_UNITS.PIXELS}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>{UI_LABELS.HEIGHT}</span>
              <TextField
                label={FORM_CONFIG.EMPTY_LABEL}
                labelHidden
                type={INPUT_TYPES.NUMBER}
                value={getHeightValue(logoStyles)}
                onChange={createHeightChangeHandler(onStyleChange)}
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
                value={getBorderRadiusValue(logoStyles)}
                onChange={createBorderRadiusChangeHandler(onStyleChange)}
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
                value={getOpacityValue(logoStyles)}
                onChange={createOpacityChangeHandler(onStyleChange)}
                autoComplete={AUTO_COMPLETE_OFF}
                min={INPUT_CONFIG.OPACITY_MIN}
                max={INPUT_CONFIG.OPACITY_MAX}
                step={INPUT_CONFIG.OPACITY_STEP}
              />
            </div>
          </div>
        </div>
      </BlockStack>
    </div>
  );
}
