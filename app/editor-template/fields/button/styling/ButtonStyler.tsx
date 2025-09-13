import { BlockStack, Text } from '~/components';
import { GapSize, HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  BorderStyler,
  SpacingStyler,
  StateStyler,
  TypographyStyler,
} from '../../shared/styling/components';

interface ButtonStylerProps {
  buttonStyles: Record<string, unknown> | null;
  onStyleChange: (styleProperty: string, value: string | number | boolean) => void;
}

/**
 * Refactored button styling component using atomic styling components
 *
 * Provides comprehensive styling controls for buttons by composing
 * reusable atomic styling components. Eliminates code duplication while
 * maintaining full styling capability including hover/active states.
 */
export function ButtonStyler({ buttonStyles, onStyleChange }: ButtonStylerProps) {
  // Wrapper for onStyleChange
  const handleStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange(property, value);
  };

  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>Button Styling</strong>
      </Text>

      <BlockStack gap={GapSize.LARGE}>
        {/* Button Text Typography */}
        <TypographyStyler
          title='Button Text'
          typographyStyles={buttonStyles || null}
          onStyleChange={handleStyleChange}
          showTextTransform={true}
          showTextDecoration={false} // Buttons rarely need text decoration
          showTextShadow={true}
          showOpacity={true}
          showLetterSpacing={true}
        />

        {/* Button Border & Shape */}
        <BorderStyler
          title='Button Border'
          borderStyles={buttonStyles || null}
          onStyleChange={handleStyleChange}
          showBorderColor={true}
          showBorderWidth={true}
          showBorderStyle={true}
          showBorderRadius={true}
        />

        {/* Button Interactive States */}
        <StateStyler
          title='Button States'
          stateStyles={buttonStyles || null}
          onStyleChange={handleStyleChange}
          showHover={true} // Buttons need hover states
          showFocus={true} // Buttons need focus states
          showActive={true} // Buttons need active states
          showBackgroundColor={true}
          showBorderColor={true}
          showTextColor={true}
          showShadow={true}
        />

        {/* Button Spacing */}
        <SpacingStyler
          title='Button Spacing'
          spacingStyles={buttonStyles || null}
          onStyleChange={handleStyleChange}
          showMargin={true}
          showPadding={true}
          showIndividualSides={true}
        />
      </BlockStack>
    </div>
  );
}
