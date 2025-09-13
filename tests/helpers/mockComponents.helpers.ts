/**
 * Helper functions for creating mock React components in tests
 * Reduces code duplication and centralizes component creation logic
 */

import React from 'react';
import {
  COMPONENT_KEYS,
  DEFAULT_VALUES,
  HTML_ELEMENTS,
  MOCK_RETURN_VALUES,
  POLARIS_CSS_CLASSES,
  STYLE_PROPERTIES,
  TEST_DATA_ATTRIBUTES,
  TEST_IDS,
} from '../constants/testSetup.constants';

/**
 * Creates a basic mock component with className and props
 */
export const createBasicMockComponent = (
  element: string,
  className: string,
  additionalProps: Record<string, any> = {}
) => {
  return ({ children, ...props }: any) =>
    React.createElement(
      element,
      {
        className,
        ...additionalProps,
        ...props,
      },
      children
    );
};

/**
 * Creates a mock button component with proper prop filtering
 */
export const createMockButton = () => {
  return ({ children, onClick, variant, loading, accessibilityLabel, ...props }: any) => {
    const { disabled, ...domProps } = props;
    return React.createElement(
      HTML_ELEMENTS.BUTTON,
      {
        onClick,
        className: `${POLARIS_CSS_CLASSES.BUTTON} ${variant || DEFAULT_VALUES.BUTTON_VARIANT}`,
        disabled: loading || disabled,
        'aria-label': accessibilityLabel,
        ...domProps,
      },
      children
    );
  };
};

/**
 * Creates a mock banner component with dismiss functionality
 */
export const createMockBanner = () => {
  return ({ children, tone, title, onDismiss, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: `${POLARIS_CSS_CLASSES.BANNER} ${tone || DEFAULT_VALUES.BANNER_TONE}`,
        [TEST_DATA_ATTRIBUTES.TESTID]: TEST_IDS.BANNER,
        [TEST_DATA_ATTRIBUTES.TONE]: tone || DEFAULT_VALUES.BANNER_TONE,
        ...props,
      },
      [
        title &&
          React.createElement(
            HTML_ELEMENTS.H3,
            { key: COMPONENT_KEYS.TITLE, className: POLARIS_CSS_CLASSES.BANNER_TITLE },
            title
          ),
        children,
        onDismiss &&
          React.createElement(
            HTML_ELEMENTS.BUTTON,
            {
              key: COMPONENT_KEYS.DISMISS,
              onClick: onDismiss,
              className: POLARIS_CSS_CLASSES.BANNER_DISMISS,
              [TEST_DATA_ATTRIBUTES.TESTID]: TEST_IDS.BANNER_DISMISS,
            },
            MOCK_RETURN_VALUES.DISMISS_SYMBOL
          ),
      ].filter(Boolean)
    );
};

/**
 * Creates a mock text component with variant and element support
 */
export const createMockText = () => {
  return ({ children, variant, as, tone, ...props }: any) => {
    const Element = as || DEFAULT_VALUES.TEXT_ELEMENT;
    return React.createElement(
      Element,
      {
        className: `${POLARIS_CSS_CLASSES.TEXT} ${variant || DEFAULT_VALUES.TEXT_VARIANT} ${
          tone ? `tone-${tone}` : MOCK_RETURN_VALUES.EMPTY_STRING
        }`,
        ...props,
      },
      children
    );
  };
};

/**
 * Creates a mock page component with title and subtitle support
 */
export const createMockPage = () => {
  return ({ children, title, subtitle, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.PAGE,
        ...props,
      },
      [
        title &&
          React.createElement(
            HTML_ELEMENTS.H1,
            { key: COMPONENT_KEYS.TITLE, className: POLARIS_CSS_CLASSES.PAGE_TITLE },
            title
          ),
        subtitle &&
          React.createElement(
            HTML_ELEMENTS.P,
            { key: COMPONENT_KEYS.SUBTITLE, className: POLARIS_CSS_CLASSES.PAGE_SUBTITLE },
            subtitle
          ),
        children,
      ].filter(Boolean)
    );
};

/**
 * Creates a mock text field component with label support
 */
export const createMockTextField = () => {
  return ({ label, value, onChange, type, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.TEXT_FIELD,
      },
      [
        label &&
          React.createElement(
            HTML_ELEMENTS.LABEL,
            {
              key: COMPONENT_KEYS.LABEL,
              className: POLARIS_CSS_CLASSES.TEXT_FIELD_LABEL,
            },
            label
          ),
        React.createElement(HTML_ELEMENTS.INPUT, {
          key: COMPONENT_KEYS.INPUT,
          type: type || DEFAULT_VALUES.INPUT_TYPE,
          value: value || MOCK_RETURN_VALUES.EMPTY_VALUE,
          onChange: (e: any) => onChange && onChange(e.target.value),
          className: POLARIS_CSS_CLASSES.TEXT_FIELD_INPUT,
          ...props,
        }),
      ].filter(Boolean)
    );
};

/**
 * Creates a mock select component
 */
export const createMockSelect = () => {
  return ({ children, value, onChange, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.SELECT,
      {
        value: value || MOCK_RETURN_VALUES.EMPTY_VALUE,
        onChange: (e: any) => onChange && onChange(e.target.value),
        className: POLARIS_CSS_CLASSES.SELECT,
        ...props,
      },
      children
    );
};

/**
 * Creates a mock layout component with section support
 */
export const createMockLayout = () => {
  const Layout = ({ children, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.LAYOUT,
        ...props,
      },
      children
    );

  Layout.Section = ({ children, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.LAYOUT_SECTION,
        ...props,
      },
      children
    );

  return Layout;
};

/**
 * Creates common stack components (InlineStack and BlockStack)
 */
export const createMockStackComponents = () => ({
  InlineStack: ({ children, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.INLINE_STACK,
        style: STYLE_PROPERTIES.FLEX_ROW_GAP,
        ...props,
      },
      children
    ),

  BlockStack: ({ children, ...props }: any) =>
    React.createElement(
      HTML_ELEMENTS.DIV,
      {
        className: POLARIS_CSS_CLASSES.BLOCK_STACK,
        style: STYLE_PROPERTIES.FLEX_COLUMN_GAP,
        ...props,
      },
      children
    ),
});
