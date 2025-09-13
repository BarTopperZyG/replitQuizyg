import { BlockStack, Text } from '~/components';
import { GapSize, HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import type { TextFieldStyles } from '../../../core/types/core-editor.types';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  BorderStyler,
  SpacingStyler,
  StateStyler,
  TypographyStyler,
} from '../../shared/styling/components';

interface TextFieldStylerProps {
  fieldStyles: TextFieldStyles | null;
  onStyleChange: (styleProperty: keyof TextFieldStyles, value: string | number | boolean) => void;
}

/**
 * Refactored text field styling component using atomic styling components
 *
 * Provides comprehensive styling controls for text fields by composing
 * reusable atomic styling components. Eliminates code duplication while
 * maintaining full styling capability.
 */
export function TextFieldStyler({ fieldStyles, onStyleChange }: TextFieldStylerProps) {
  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>Text Field Styling</strong>
      </Text>

      <BlockStack gap={GapSize.LARGE}>
        {/* Typography Controls */}
        <TypographyStyler
          title='Text Typography'
          typographyStyles={fieldStyles || null}
          onStyleChange={onStyleChange}
          showTextTransform={true}
          showTextDecoration={true}
          showTextShadow={true}
          showOpacity={true}
          showLetterSpacing={true}
        />

        {/* Background & Border Controls */}
        <BorderStyler
          title='Text Border'
          borderStyles={fieldStyles || null}
          onStyleChange={onStyleChange}
          showBorderColor={true}
          showBorderWidth={true}
          showBorderStyle={true}
          showBorderRadius={true}
        />

        {/* State Controls */}
        <StateStyler
          title='Text States'
          stateStyles={fieldStyles || null}
          onStyleChange={onStyleChange}
          showHover={false} // Text fields typically don't need hover states
          showFocus={false} // Text fields typically don't need focus states
          showActive={false}
          showBackgroundColor={true}
          showBorderColor={false} // Already covered in BorderStyler
          showTextColor={false} // Already covered in TypographyStyler
          showShadow={true}
        />

        {/* Spacing Controls */}
        <SpacingStyler
          title='Text Spacing'
          spacingStyles={fieldStyles || null}
          onStyleChange={onStyleChange}
          showMargin={false} // Text fields typically use padding, not margin
          showPadding={true}
          showIndividualSides={true}
        />
      </BlockStack>
    </div>
  );
}
