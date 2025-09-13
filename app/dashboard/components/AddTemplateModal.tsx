import React, { useCallback, useState } from 'react';
import { Button, Card, Switch, Text, TextField } from '../../components';
import {
  AUTOCOMPLETE_OFF,
  BRAND_LABEL,
  BRAND_PLACEHOLDER,
  CANCEL_BUTTON_TEXT,
  CONSOLE_ERROR_CREATE_QUIZ,
  DEFAULT_BRAND_VALUE,
  DEFAULT_SWITCH_LABEL,
  FORM_FIELD_CSS_CLASS,
  HTML_ELEMENT_P,
  HTML_ELEMENT_SPAN,
  KEYBOARD_EVENT_ESCAPE,
  MODAL_ACTIONS_CSS_CLASS,
  MODAL_ARIA_LABELLEDBY,
  MODAL_CONTENT_CSS_CLASS,
  MODAL_FORM_CSS_CLASS,
  MODAL_OVERLAY_CSS_CLASS,
  MODAL_ROLE_DIALOG,
  MODAL_TITLE_CREATE_QUIZ,
  MODAL_TITLE_CSS_CLASS,
  MULTI_SCREEN_LABEL,
  QUIZ_TITLE_LABEL,
  QUIZ_TITLE_PLACEHOLDER,
  QUIZ_TYPE_LABEL,
  QUIZ_TYPE_SELECTOR_CSS_CLASS,
  SINGLE_SCREEN_LABEL,
  SWITCH_CONTAINER_CSS_CLASS,
  TEXT_FONT_WEIGHT_MEDIUM,
  TEXT_TONE_SUBDUED,
  TEXT_VARIANT_BODY_MD,
  TEXT_VARIANT_BODY_SM,
} from '../constants/dashboard.constants';
import type { AddTemplateModalProps } from '../types/dashboard.types';
import {
  getQuizTypeDescription,
  getSubmitButtonText,
  validateTemplateForm,
} from '../utils/dashboard.utils';

/**
 * Modal component for creating new quiz templates
 *
 * Provides a comprehensive form interface featuring:
 * - Title input field for quiz naming
 * - Brand selection for quiz branding
 * - Quiz type toggle (single-screen vs multi-screen)
 * - Form validation and submission handling
 * - Keyboard navigation support (Escape to close)
 * - Accessibility compliance with ARIA labels
 * - Loading states during template creation
 *
 * The modal integrates with the template creation workflow and provides
 * clear visual feedback for all user interactions. It supports both
 * single-screen and multi-screen quiz creation modes.
 *
 * Terminology:
 * - Quiz: Full product with screen group + functionality
 * - Screen Group: Array of screens in order with navigation rules
 * - Screen: Rendered question + design + template
 *
 * @component
 * @param {AddTemplateModalProps} props - The component props
 * @returns {JSX.Element} A modal form for creating new quiz templates
 *
 * @example
 * ```tsx
 * <AddTemplateModal
 *   onCreateTemplate={(title, brand, isMultiPage) => createTemplate(title, brand, isMultiPage)}
 *   onClose={() => setShowModal(false)}
 * />
 * ```
 */
export const AddTemplateModal: React.FC<AddTemplateModalProps> = ({
  onCreateTemplate,
  onClose,
}) => {
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState(DEFAULT_BRAND_VALUE);
  const [isMultiPage, setIsMultiPage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles quiz creation with validation and error handling
   */
  const handleCreateQuiz = useCallback(async () => {
    if (!title.trim()) return;

    setIsSubmitting(true);

    try {
      onCreateTemplate(title.trim(), brand.trim(), isMultiPage);
    } catch (error) {
      console.error(CONSOLE_ERROR_CREATE_QUIZ, error);
    } finally {
      setIsSubmitting(false);
    }
  }, [title, brand, isMultiPage, onCreateTemplate]);

  /**
   * Handles keyboard navigation for modal
   */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === KEYBOARD_EVENT_ESCAPE) {
        onClose();
      }
    },
    [onClose]
  );

  /**
   * Handles backdrop click to close modal
   */
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        onClose();
      }
    },
    [onClose]
  );

  /**
   * Determines if the form can be submitted using validation utility
   */
  const isFormValid = validateTemplateForm(title, brand, isSubmitting);

  return (
    <div
      className={MODAL_OVERLAY_CSS_CLASS}
      onClick={handleOverlayClick}
      onKeyDown={handleKeyDown}
      role={MODAL_ROLE_DIALOG}
      aria-modal='true'
      aria-labelledby={MODAL_ARIA_LABELLEDBY}
    >
      <Card>
        <div className={MODAL_CONTENT_CSS_CLASS}>
          <h2 id={MODAL_ARIA_LABELLEDBY} className={MODAL_TITLE_CSS_CLASS}>
            {MODAL_TITLE_CREATE_QUIZ}
          </h2>

          <div className={MODAL_FORM_CSS_CLASS}>
            <div className={FORM_FIELD_CSS_CLASS}>
              <TextField
                label={QUIZ_TITLE_LABEL}
                value={title}
                onChange={setTitle}
                placeholder={QUIZ_TITLE_PLACEHOLDER}
                autoComplete={AUTOCOMPLETE_OFF}
                autoFocus
              />
            </div>

            <div className={FORM_FIELD_CSS_CLASS}>
              <TextField
                label={BRAND_LABEL}
                value={brand}
                onChange={setBrand}
                placeholder={BRAND_PLACEHOLDER}
                autoComplete={AUTOCOMPLETE_OFF}
              />
            </div>

            <div className={FORM_FIELD_CSS_CLASS}>
              <div className={QUIZ_TYPE_SELECTOR_CSS_CLASS}>
                <Text
                  variant={TEXT_VARIANT_BODY_MD}
                  as={HTML_ELEMENT_P}
                  fontWeight={TEXT_FONT_WEIGHT_MEDIUM}
                >
                  {QUIZ_TYPE_LABEL}
                </Text>
                <div className={SWITCH_CONTAINER_CSS_CLASS}>
                  <Text variant={TEXT_VARIANT_BODY_SM} as={HTML_ELEMENT_SPAN}>
                    {SINGLE_SCREEN_LABEL}
                  </Text>
                  <Switch
                    label={DEFAULT_SWITCH_LABEL}
                    checked={isMultiPage}
                    onChange={setIsMultiPage}
                  />
                  <Text variant={TEXT_VARIANT_BODY_SM} as={HTML_ELEMENT_SPAN}>
                    {MULTI_SCREEN_LABEL}
                  </Text>
                </div>
                <Text variant={TEXT_VARIANT_BODY_SM} as={HTML_ELEMENT_P} tone={TEXT_TONE_SUBDUED}>
                  {getQuizTypeDescription(isMultiPage)}
                </Text>
              </div>
            </div>

            <div className={MODAL_ACTIONS_CSS_CLASS}>
              <Button onClick={onClose} disabled={isSubmitting}>
                {CANCEL_BUTTON_TEXT}
              </Button>
              <Button disabled={!isFormValid} onClick={handleCreateQuiz} variant='primary'>
                {getSubmitButtonText(isSubmitting)}
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
