import React, { useState } from 'react';
import { BlockStack, TextField, Text, Select, Switch, ColorPicker } from '~/components';
import { HtmlElement, TextVariant, GapSize } from '../../core/constants/editor-core.constants';
import { AUTO_COMPLETE_OFF } from '../../core/constants/editor-core.constants';
import styles from '../../layout/styles/StyleSidebar.module.scss';
import sharedStyles from '../../core/styles/shared/BaseSidebar.module.scss';
import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_OPTIONS,
  FONT_SIZE_OPTIONS_PERCENT,
  FONT_WEIGHT_OPTIONS,
  BORDER_RADIUS_OPTIONS,
  BORDER_RADIUS_OPTIONS_PERCENT,
  SPACING_OPTIONS,
  SPACING_OPTIONS_PERCENT,
  SHADOW_OPTIONS,
  DEFAULT_THEME_VALUES,
} from '../constants/styling-constants';
import { hexToHsb, hsbObjectToHex, HSBColor } from '../../core/utils/color-utils';

import type { ThemeStyles } from '../types/theme.types';

/**
 * Props for the ThemeStyler component
 */
interface ThemeStylerProps {
  /** Current theme styles or null if none set */
  themeStyles: ThemeStyles | null;
  /** Callback when a theme style property changes */
  onStyleChange: (property: string, value: string | number | boolean) => void;
}

/**
 * Theme styler component for global theme settings
 *
 * Provides controls for setting default theme values that can be used
 * across all components in the editor. Individual components can still
 * override these theme defaults with their own custom styling.
 *
 * Features:
 * - Color scheme configuration (primary, secondary, text, background)
 * - Typography settings (font family, size, weight)
 * - Layout settings (border radius, spacing, shadow)
 * - Unit toggle between pixels and percentages
 * - Color presets for quick selection
 *
 * @component
 * @param {ThemeStylerProps} props - Component props
 * @returns {JSX.Element} Theme styling interface
 */
export function ThemeStyler({ themeStyles, onStyleChange }: ThemeStylerProps) {
  // Get current unit preference, default to 'px'
  const currentUnit = (themeStyles?.unit as 'px' | '%') || 'px';

  // Color state management for ColorPickers
  const [primaryColor, setPrimaryColor] = useState<HSBColor>(
    hexToHsb(themeStyles?.primaryColor || DEFAULT_THEME_VALUES.primaryColor)
  );
  const [secondaryColor, setSecondaryColor] = useState<HSBColor>(
    hexToHsb(themeStyles?.secondaryColor || DEFAULT_THEME_VALUES.secondaryColor)
  );
  const [textColor, setTextColor] = useState<HSBColor>(
    hexToHsb(themeStyles?.textColor || DEFAULT_THEME_VALUES.textColor)
  );
  const [backgroundColor, setBackgroundColor] = useState<HSBColor>(
    hexToHsb(themeStyles?.backgroundColor || DEFAULT_THEME_VALUES.backgroundColor)
  );

  // Update HSB states when themeStyles changes
  React.useEffect(() => {
    setPrimaryColor(hexToHsb(themeStyles?.primaryColor || DEFAULT_THEME_VALUES.primaryColor));
    setSecondaryColor(hexToHsb(themeStyles?.secondaryColor || DEFAULT_THEME_VALUES.secondaryColor));
    setTextColor(hexToHsb(themeStyles?.textColor || DEFAULT_THEME_VALUES.textColor));
    setBackgroundColor(
      hexToHsb(themeStyles?.backgroundColor || DEFAULT_THEME_VALUES.backgroundColor)
    );
  }, [themeStyles]);

  // Color change handlers
  const handlePrimaryColorChange = (color: HSBColor) => {
    setPrimaryColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('primaryColor', hexValue);
  };

  const handleSecondaryColorChange = (color: HSBColor) => {
    setSecondaryColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('secondaryColor', hexValue);
  };

  const handleTextColorChange = (color: HSBColor) => {
    setTextColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('textColor', hexValue);
  };

  const handleBackgroundColorChange = (color: HSBColor) => {
    setBackgroundColor(color);
    const hexValue = hsbObjectToHex(color);
    onStyleChange('backgroundColor', hexValue);
  };

  // Convert a value between units
  const convertValue = (value: string, fromUnit: 'px' | '%', toUnit: 'px' | '%'): string => {
    if (fromUnit === toUnit) return value;

    const numericValue = parseFloat(value);
    if (isNaN(numericValue)) return value;

    if (fromUnit === 'px' && toUnit === '%') {
      // Convert px to % (approximate conversion)
      return `${Math.round(numericValue * 0.1)}%`;
    } else if (fromUnit === '%' && toUnit === 'px') {
      // Convert % to px (approximate conversion)
      return `${Math.round(numericValue * 10)}px`;
    }

    return value;
  };

  // Handle unit toggle
  const handleUnitToggle = (newUnit: 'px' | '%') => {
    // Convert existing values to new unit
    if (themeStyles) {
      const convertedStyles: Partial<ThemeStyles> = { unit: newUnit };

      if (themeStyles.fontSize) {
        convertedStyles.fontSize = convertValue(themeStyles.fontSize, currentUnit, newUnit);
      }
      if (themeStyles.borderRadius) {
        convertedStyles.borderRadius = convertValue(themeStyles.borderRadius, currentUnit, newUnit);
      }
      if (themeStyles.spacing) {
        convertedStyles.spacing = convertValue(themeStyles.spacing, currentUnit, newUnit);
      }

      // Update all converted values
      Object.entries(convertedStyles).forEach(([property, value]) => {
        if (value !== undefined) {
          onStyleChange(property, value);
        }
      });
    } else {
      // Just set the unit if no styles exist yet
      onStyleChange('unit', newUnit);
    }
  };

  // Get appropriate options based on current unit
  const getFontSizeOptions = () =>
    currentUnit === '%' ? FONT_SIZE_OPTIONS_PERCENT : FONT_SIZE_OPTIONS;
  const getBorderRadiusOptions = () =>
    currentUnit === '%' ? BORDER_RADIUS_OPTIONS_PERCENT : BORDER_RADIUS_OPTIONS;
  const getSpacingOptions = () => (currentUnit === '%' ? SPACING_OPTIONS_PERCENT : SPACING_OPTIONS);

  return (
    <BlockStack gap={GapSize.LARGE}>
      {/* Theme Settings Header */}
      <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
        Theme Settings
      </Text>

      {/* Unit Toggle */}
      <div className={sharedStyles.propertyRow}>
        <span className={sharedStyles.propertyLabel}>Unit Type</span>
        <Switch
          label={`Use ${currentUnit === 'px' ? 'Pixels (px)' : 'Percentages (%)'} for theme measurements`}
          checked={currentUnit === '%'}
          onChange={checked => handleUnitToggle(checked ? '%' : 'px')}
          helpText='Toggle between pixel and percentage units for font size, border radius, and spacing'
        />
      </div>

      {/* Color Settings */}
      <BlockStack gap={GapSize.MEDIUM}>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          <strong>Color Scheme</strong>
        </Text>

        {/* Primary Color */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Primary Color</span>
          <div className={styles.colorPickerPolaris}>
            <ColorPicker onChange={handlePrimaryColorChange} color={primaryColor} />
          </div>
        </div>

        {/* Secondary Color */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Secondary Color</span>
          <div className={styles.colorPickerPolaris}>
            <ColorPicker onChange={handleSecondaryColorChange} color={secondaryColor} />
          </div>
        </div>

        {/* Text Color */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Text Color</span>
          <div className={styles.colorPickerPolaris}>
            <ColorPicker onChange={handleTextColorChange} color={textColor} />
          </div>
        </div>

        {/* Background Color */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Background Color</span>
          <div className={styles.colorPickerPolaris}>
            <ColorPicker onChange={handleBackgroundColorChange} color={backgroundColor} />
          </div>
        </div>
      </BlockStack>

      {/* Typography Settings */}
      <BlockStack gap={GapSize.MEDIUM}>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          <strong>Typography</strong>
        </Text>

        {/* Font Family */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Font Family</span>
          <Select
            label=''
            options={FONT_FAMILY_OPTIONS}
            value={themeStyles?.fontFamily || DEFAULT_THEME_VALUES.fontFamily}
            onChange={value => onStyleChange('fontFamily', value)}
          />
        </div>

        {/* Font Size */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Font Size</span>
          <Select
            label=''
            options={getFontSizeOptions()}
            value={themeStyles?.fontSize || DEFAULT_THEME_VALUES.fontSize}
            onChange={value => onStyleChange('fontSize', value)}
          />
        </div>

        {/* Font Weight */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Font Weight</span>
          <Select
            label=''
            options={FONT_WEIGHT_OPTIONS}
            value={themeStyles?.fontWeight || DEFAULT_THEME_VALUES.fontWeight}
            onChange={value => onStyleChange('fontWeight', value)}
          />
        </div>
      </BlockStack>

      {/* Layout Settings */}
      <BlockStack gap={GapSize.MEDIUM}>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          <strong>Layout & Effects</strong>
        </Text>

        {/* Border Radius */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Border Radius</span>
          <Select
            label=''
            options={getBorderRadiusOptions()}
            value={themeStyles?.borderRadius || DEFAULT_THEME_VALUES.borderRadius}
            onChange={value => onStyleChange('borderRadius', value)}
          />
        </div>

        {/* Default Spacing */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Default Spacing</span>
          <Select
            label=''
            options={getSpacingOptions()}
            value={themeStyles?.spacing || DEFAULT_THEME_VALUES.spacing}
            onChange={value => onStyleChange('spacing', value)}
          />
        </div>

        {/* Shadow */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Shadow</span>
          <Select
            label=''
            options={SHADOW_OPTIONS}
            value={themeStyles?.shadow || DEFAULT_THEME_VALUES.shadow}
            onChange={value => onStyleChange('shadow', value)}
          />
        </div>
      </BlockStack>

      {/* Custom Values */}
      <BlockStack gap={GapSize.MEDIUM}>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          <strong>Custom Values</strong>
        </Text>

        {/* Custom Font Size */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Custom Font Size</span>
          <TextField
            label=''
            type='text'
            autoComplete={AUTO_COMPLETE_OFF}
            value={themeStyles?.fontSize || ''}
            onChange={value => onStyleChange('fontSize', value)}
            placeholder={`e.g., 18${currentUnit}`}
            helpText={`Enter value with ${currentUnit === 'px' ? 'px' : '%'} unit`}
          />
        </div>

        {/* Custom Border Radius */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Custom Border Radius</span>
          <TextField
            label=''
            type='text'
            autoComplete={AUTO_COMPLETE_OFF}
            value={themeStyles?.borderRadius || ''}
            onChange={value => onStyleChange('borderRadius', value)}
            placeholder={`e.g., 12${currentUnit}`}
            helpText={`Enter value with ${currentUnit === 'px' ? 'px' : '%'} unit`}
          />
        </div>

        {/* Custom Spacing */}
        <div className={sharedStyles.propertyRow}>
          <span className={sharedStyles.propertyLabel}>Custom Spacing</span>
          <TextField
            label=''
            type='text'
            autoComplete={AUTO_COMPLETE_OFF}
            value={themeStyles?.spacing || ''}
            onChange={value => onStyleChange('spacing', value)}
            placeholder={`e.g., 20${currentUnit}`}
            helpText={`Enter value with ${currentUnit === 'px' ? 'px' : '%'} unit`}
          />
        </div>
      </BlockStack>

      {/* Help Text */}
      <Text variant={TextVariant.BODY_MD} tone='subdued' as={HtmlElement.PARAGRAPH}>
        These theme settings provide default values for all components. Individual components can
        still override these settings with their own custom styling.
      </Text>
    </BlockStack>
  );
}
