import { BlockStack, Select, Text, TextField } from '~/components';
import {
  AUTO_COMPLETE_OFF,
  GapSize,
  HtmlElement,
  TextVariant,
} from '../../../core/constants/editor-core.constants';
import styles from '../../../layout/styles/StyleSidebar.module.scss';
import {
  BorderStyler,
  SpacingStyler,
  StateStyler,
  TypographyStyler,
} from '../../shared/styling/components';
import type { QuestionFieldStyles, QuestionStylerProps } from '../types/question-styles.types';

const QUESTION_STYLER_CONSTANTS = {
  TITLE: 'Question Field Styling',
  LAYOUT_TITLE: 'Layout & Behavior',
  ERROR_MESSAGE_TITLE: 'Error Message',
  HELP_TEXT_TITLE: 'Help Text',
  DEFAULT_QUESTION_INPUT_SPACING: 8,
  DEFAULT_ERROR_COLOR: '#ef4444',
  DEFAULT_ERROR_FONT_SIZE: 14,
  DEFAULT_HELP_COLOR: '#6b7280',
  DEFAULT_HELP_FONT_SIZE: 12,
} as const;

/**
 * Refactored question styling component using atomic styling components
 *
 * Provides comprehensive styling controls for the 4 main question components:
 * 1. Question Text (title/label)
 * 2. Placeholder Text
 * 3. User Input Text (what the user types)
 * 4. Input Field Container
 * 5. Question Block Container
 */
export function QuestionStyler({ questionStyles, onStyleChange }: QuestionStylerProps) {
  // Helper to get style values with defaults
  const getStyleValue = <T,>(property: keyof QuestionFieldStyles, defaultValue: T): T => {
    return (questionStyles?.[property] as T) ?? defaultValue;
  };

  // Handlers for each section using the new structure
  const handleQuestionTextStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange('questionText', property, value);
  };

  const handlePlaceholderStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange('placeholder', property, value);
  };

  const handleUserInputStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange('userInput', property, value);
  };

  const handleInputFieldStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange('inputField', property, value);
  };

  const handleQuestionBlockStyleChange = (property: string, value: string | number | boolean) => {
    onStyleChange('questionBlock', property, value);
  };

  return (
    <div className={styles.styleSection}>
      <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
        <strong>{QUESTION_STYLER_CONSTANTS.TITLE}</strong>
      </Text>

      <BlockStack gap={GapSize.LARGE}>
        {/* 1. Question Text Styling */}
        <TypographyStyler
          title='Question Text'
          typographyStyles={questionStyles?.questionText || null}
          onStyleChange={handleQuestionTextStyleChange}
          showTextTransform={true}
          showTextDecoration={false}
          showTextShadow={false}
          showOpacity={true}
          showLetterSpacing={true}
        />

        <SpacingStyler
          title='Question Text Spacing'
          spacingStyles={questionStyles?.questionText || null}
          onStyleChange={handleQuestionTextStyleChange}
          showMargin={true}
          showPadding={true}
          showIndividualSides={true}
        />

        {/* Required Field Indicator (Question-specific) */}
        {questionStyles?.questionText && (
          <div className={styles.styleSection}>
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              <strong>Required Field Indicator</strong>
            </Text>
            <BlockStack gap={GapSize.SMALL}>
              <div className={styles.propertyRow}>
                <span className={styles.propertyLabel}>Required Symbol</span>
                <TextField
                  label=''
                  labelHidden
                  type='text'
                  value={String(questionStyles.questionText.requiredSymbol || '*')}
                  onChange={value => handleQuestionTextStyleChange('requiredSymbol', String(value))}
                  autoComplete={AUTO_COMPLETE_OFF}
                  placeholder='*'
                />
              </div>
              <div className={styles.propertyRow}>
                <span className={styles.propertyLabel}>Required Color</span>
                <TextField
                  label=''
                  labelHidden
                  type='text'
                  value={String(questionStyles.questionText.requiredColor || '#dc2626')}
                  onChange={value => handleQuestionTextStyleChange('requiredColor', String(value))}
                  autoComplete={AUTO_COMPLETE_OFF}
                  placeholder='#dc2626'
                />
              </div>
            </BlockStack>
          </div>
        )}

        {/* 2. Placeholder Text Styling */}
        <TypographyStyler
          title='Placeholder Text'
          typographyStyles={questionStyles?.placeholder || null}
          onStyleChange={handlePlaceholderStyleChange}
          showTextTransform={false}
          showTextDecoration={false}
          showTextShadow={false}
          showOpacity={true}
          showLetterSpacing={false}
        />

        {/* Placeholder Text Content */}
        {questionStyles?.placeholder && (
          <div className={styles.styleSection}>
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              <strong>Placeholder Content</strong>
            </Text>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Placeholder Text</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(questionStyles.placeholder.placeholderText || '')}
                onChange={value => handlePlaceholderStyleChange('placeholderText', String(value))}
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder='Enter placeholder text...'
              />
            </div>
          </div>
        )}

        {/* 3. User Input Text Styling */}
        <TypographyStyler
          title='User Input Text'
          typographyStyles={questionStyles?.userInput || null}
          onStyleChange={handleUserInputStyleChange}
          showTextTransform={false}
          showTextDecoration={false}
          showTextShadow={false}
          showOpacity={false}
          showLetterSpacing={true}
        />

        <StateStyler
          title='User Input States'
          stateStyles={questionStyles?.userInput || null}
          onStyleChange={handleUserInputStyleChange}
          showHover={false}
          showFocus={true}
          showActive={false}
          showBackgroundColor={false}
          showBorderColor={false}
          showTextColor={true}
          showShadow={false}
        />

        {/* User Input Selection & Caret (User Input specific) */}
        {questionStyles?.userInput && (
          <div className={styles.styleSection}>
            <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
              <strong>Input Selection & Caret</strong>
            </Text>
            <BlockStack gap={GapSize.SMALL}>
              <div className={styles.propertyRow}>
                <span className={styles.propertyLabel}>Caret Color</span>
                <TextField
                  label=''
                  labelHidden
                  type='text'
                  value={String(questionStyles.userInput.caretColor || '')}
                  onChange={value => handleUserInputStyleChange('caretColor', String(value))}
                  autoComplete={AUTO_COMPLETE_OFF}
                  placeholder='#007ace'
                />
              </div>
              <div className={styles.propertyRow}>
                <span className={styles.propertyLabel}>Selection Background</span>
                <TextField
                  label=''
                  labelHidden
                  type='text'
                  value={String(questionStyles.userInput.selectionBackgroundColor || '')}
                  onChange={value =>
                    handleUserInputStyleChange('selectionBackgroundColor', String(value))
                  }
                  autoComplete={AUTO_COMPLETE_OFF}
                  placeholder='#b3d4fc'
                />
              </div>
            </BlockStack>
          </div>
        )}

        {/* 4. Input Field Container Styling */}
        <BorderStyler
          title='Input Field Border'
          borderStyles={questionStyles?.inputField || null}
          onStyleChange={handleInputFieldStyleChange}
          showBorderColor={true}
          showBorderWidth={true}
          showBorderStyle={true}
          showBorderRadius={true}
        />

        <StateStyler
          title='Input Field States'
          stateStyles={questionStyles?.inputField || null}
          onStyleChange={handleInputFieldStyleChange}
          showHover={true}
          showFocus={true}
          showActive={false}
          showBackgroundColor={true}
          showBorderColor={true}
          showTextColor={false}
          showShadow={true}
        />

        <SpacingStyler
          title='Input Field Spacing'
          spacingStyles={questionStyles?.inputField || null}
          onStyleChange={handleInputFieldStyleChange}
          showMargin={true}
          showPadding={true}
          showIndividualSides={true}
        />

        {/* Input Field Dimensions */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>Input Field Dimensions</strong>
          </Text>
          <BlockStack gap={GapSize.SMALL}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Width</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(questionStyles?.inputField?.width || '')}
                onChange={value => handleInputFieldStyleChange('width', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
                min={0}
                max={1000}
              />
            </div>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Height</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(questionStyles?.inputField?.height || '')}
                onChange={value => handleInputFieldStyleChange('height', parseInt(value) || 0)}
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
                min={0}
                max={200}
              />
            </div>
          </BlockStack>
        </div>

        {/* 5. Question Block Container Styling */}
        <BorderStyler
          title='Question Block Border'
          borderStyles={questionStyles?.questionBlock || null}
          onStyleChange={handleQuestionBlockStyleChange}
          showBorderColor={true}
          showBorderWidth={true}
          showBorderStyle={true}
          showBorderRadius={true}
        />

        <StateStyler
          title='Question Block States'
          stateStyles={questionStyles?.questionBlock || null}
          onStyleChange={handleQuestionBlockStyleChange}
          showHover={false}
          showFocus={false}
          showActive={false}
          showBackgroundColor={true}
          showBorderColor={false}
          showTextColor={false}
          showShadow={true}
        />

        <SpacingStyler
          title='Question Block Spacing'
          spacingStyles={questionStyles?.questionBlock || null}
          onStyleChange={handleQuestionBlockStyleChange}
          showMargin={true}
          showPadding={true}
          showIndividualSides={true}
        />

        {/* Layout & Behavior */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_STYLER_CONSTANTS.LAYOUT_TITLE}</strong>
          </Text>
          <BlockStack gap={GapSize.SMALL}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Layout Direction</span>
              <Select
                label=''
                labelHidden
                options={[
                  { label: 'Vertical (Question above input)', value: 'vertical' },
                  { label: 'Horizontal (Question beside input)', value: 'horizontal' },
                ]}
                value={String(getStyleValue('layout', 'vertical'))}
                onChange={value => onStyleChange('layout', 'layout', String(value))}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Question to Input Gap</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(
                  getStyleValue(
                    'questionInputSpacing',
                    QUESTION_STYLER_CONSTANTS.DEFAULT_QUESTION_INPUT_SPACING
                  )
                )}
                onChange={value =>
                  onStyleChange(
                    'layout',
                    'questionInputSpacing',
                    parseInt(value) || QUESTION_STYLER_CONSTANTS.DEFAULT_QUESTION_INPUT_SPACING
                  )
                }
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
                min={0}
                max={50}
              />
            </div>
          </BlockStack>
        </div>

        {/* Error Message Styling */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_STYLER_CONSTANTS.ERROR_MESSAGE_TITLE}</strong>
          </Text>
          <BlockStack gap={GapSize.SMALL}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Error Color</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(
                  questionStyles?.errorMessage?.color ||
                    QUESTION_STYLER_CONSTANTS.DEFAULT_ERROR_COLOR
                )}
                onChange={value =>
                  onStyleChange('layout', 'errorMessage', {
                    ...questionStyles?.errorMessage,
                    color: String(value),
                  })
                }
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder={QUESTION_STYLER_CONSTANTS.DEFAULT_ERROR_COLOR}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Error Font Size</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(
                  questionStyles?.errorMessage?.fontSize ||
                    QUESTION_STYLER_CONSTANTS.DEFAULT_ERROR_FONT_SIZE
                )}
                onChange={value =>
                  onStyleChange('layout', 'errorMessage', {
                    ...questionStyles?.errorMessage,
                    fontSize: parseInt(value) || QUESTION_STYLER_CONSTANTS.DEFAULT_ERROR_FONT_SIZE,
                  })
                }
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
                min={8}
                max={24}
              />
            </div>
          </BlockStack>
        </div>

        {/* Help Text Styling */}
        <div className={styles.styleSection}>
          <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
            <strong>{QUESTION_STYLER_CONSTANTS.HELP_TEXT_TITLE}</strong>
          </Text>
          <BlockStack gap={GapSize.SMALL}>
            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Help Text Color</span>
              <TextField
                label=''
                labelHidden
                type='text'
                value={String(
                  questionStyles?.helpText?.color || QUESTION_STYLER_CONSTANTS.DEFAULT_HELP_COLOR
                )}
                onChange={value =>
                  onStyleChange('layout', 'helpText', {
                    ...questionStyles?.helpText,
                    color: String(value),
                  })
                }
                autoComplete={AUTO_COMPLETE_OFF}
                placeholder={QUESTION_STYLER_CONSTANTS.DEFAULT_HELP_COLOR}
              />
            </div>

            <div className={styles.propertyRow}>
              <span className={styles.propertyLabel}>Help Text Font Size</span>
              <TextField
                label=''
                labelHidden
                type='number'
                value={String(
                  questionStyles?.helpText?.fontSize ||
                    QUESTION_STYLER_CONSTANTS.DEFAULT_HELP_FONT_SIZE
                )}
                onChange={value =>
                  onStyleChange('layout', 'helpText', {
                    ...questionStyles?.helpText,
                    fontSize: parseInt(value) || QUESTION_STYLER_CONSTANTS.DEFAULT_HELP_FONT_SIZE,
                  })
                }
                autoComplete={AUTO_COMPLETE_OFF}
                suffix='px'
                min={8}
                max={20}
              />
            </div>
          </BlockStack>
        </div>
      </BlockStack>
    </div>
  );
}
