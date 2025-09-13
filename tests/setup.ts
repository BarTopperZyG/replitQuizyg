/**
 * Test setup file for Vitest
 * Configures testing environment and global test utilities
 */

import '@testing-library/jest-dom';
import React from 'react';
import { vi } from 'vitest';
import {
  MOCK_FUNCTION_NAMES,
  HTML_ELEMENTS,
  POLARIS_CSS_CLASSES,
  DEFAULT_VALUES,
  MOCK_RETURN_VALUES,
} from './constants/testSetup.constants';
import {
  createBasicMockComponent,
  createMockBanner,
  createMockButton,
  createMockLayout,
  createMockPage,
  createMockSelect,
  createMockStackComponents,
  createMockText,
  createMockTextField,
} from './helpers/mockComponents.helpers';

// Mock ResizeObserver for tests
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  [MOCK_FUNCTION_NAMES.OBSERVE]: vi.fn(),
  [MOCK_FUNCTION_NAMES.UNOBSERVE]: vi.fn(),
  [MOCK_FUNCTION_NAMES.DISCONNECT]: vi.fn(),
}));

// Mock all Shopify Polaris components to avoid AppProvider dependency
vi.mock('@shopify/polaris', () => {
  const stackComponents = createMockStackComponents();

  return {
    // Mock AppProvider as a simple wrapper
    AppProvider: ({ children }: { children: React.ReactNode }) => children,

    // Mock Button component
    Button: ({ children, variant, onClick, loading, accessibilityLabel, ...props }: any) =>
      React.createElement(
        HTML_ELEMENTS.BUTTON,
        {
          className: `${POLARIS_CSS_CLASSES.BUTTON} ${POLARIS_CSS_CLASSES.BUTTON}--${variant || DEFAULT_VALUES.BUTTON_VARIANT}`,
          onClick,
          disabled: loading,
          'aria-label': accessibilityLabel,
          ...props,
        },
        children
      ),

    // Mock Card component
    Card: createBasicMockComponent(HTML_ELEMENTS.DIV, POLARIS_CSS_CLASSES.CARD),

    // Mock Page component
    Page: createMockPage(),

    // Mock Header component
    Header: createBasicMockComponent(HTML_ELEMENTS.HEADER, POLARIS_CSS_CLASSES.HEADER),

    // Mock Badge component
    Badge: ({ children, tone, ...props }: any) =>
      createBasicMockComponent(
        HTML_ELEMENTS.SPAN,
        `${POLARIS_CSS_CLASSES.BADGE} ${tone || DEFAULT_VALUES.BADGE_TONE}`
      )({ children, ...props }),

    // Mock Banner component
    Banner: createMockBanner(),

    // Mock Text component
    Text: createMockText(),

    // Mock Box component
    Box: createBasicMockComponent(HTML_ELEMENTS.DIV, POLARIS_CSS_CLASSES.BOX),

    // Mock Layout component with Section support
    Layout: createMockLayout(),

    // Mock TextField component
    TextField: createMockTextField(),

    // Mock Stack components
    InlineStack: stackComponents.InlineStack,
    BlockStack: stackComponents.BlockStack,

    // Mock List component
    List: createBasicMockComponent(HTML_ELEMENTS.UL, POLARIS_CSS_CLASSES.LIST),

    // Mock FormLayout component
    FormLayout: createBasicMockComponent(HTML_ELEMENTS.FORM, POLARIS_CSS_CLASSES.FORM_LAYOUT),

    // Mock Link component
    Link: ({ children, url, ...props }: any) =>
      createBasicMockComponent(HTML_ELEMENTS.A, POLARIS_CSS_CLASSES.LINK, { href: url })({
        children,
        ...props,
      }),

    // Mock ShadowBevel component
    ShadowBevel: createBasicMockComponent(HTML_ELEMENTS.DIV, POLARIS_CSS_CLASSES.SHADOW_BEVEL),

    // Mock useI18n hook to avoid internationalization errors
    useI18n: () => ({
      translate: (key: string, options?: any) => key,
      locale: MOCK_RETURN_VALUES.I18N_LOCALE,
    }),
  };
});

// Mock the wrapper components - reuse the same components from Polaris mock
vi.mock('../app/components', () => {
  const stackComponents = createMockStackComponents();

  return {
    Select: createMockSelect(),
    TextField: createMockTextField(),
    Divider: createBasicMockComponent(HTML_ELEMENTS.HR, POLARIS_CSS_CLASSES.DIVIDER),
    Badge: ({ children, tone, ...props }: any) =>
      createBasicMockComponent(
        HTML_ELEMENTS.SPAN,
        `${POLARIS_CSS_CLASSES.BADGE} ${tone || DEFAULT_VALUES.BADGE_TONE}`
      )({ children, ...props }),
    Button: createMockButton(),
    Banner: createMockBanner(),
    Layout: createMockLayout(),
    Page: createMockPage(),
    Card: createBasicMockComponent(HTML_ELEMENTS.DIV, POLARIS_CSS_CLASSES.CARD),
    Text: createMockText(),
    BlockStack: stackComponents.BlockStack,
    InlineStack: stackComponents.InlineStack,

    // Sidebar components
    SidebarToggle: ({
      isCollapsed,
      onToggle,
      accessibilityLabel,
      ...props
    }: {
      isCollapsed: boolean;
      onToggle: () => void;
      accessibilityLabel?: string;
    } & Record<string, any>) => {
      const symbol = isCollapsed
        ? MOCK_RETURN_VALUES.EXPAND_SYMBOL
        : MOCK_RETURN_VALUES.COLLAPSE_SYMBOL;
      const defaultLabel = isCollapsed
        ? MOCK_RETURN_VALUES.EXPAND_LABEL
        : MOCK_RETURN_VALUES.COLLAPSE_LABEL;
      return React.createElement(
        HTML_ELEMENTS.BUTTON,
        {
          className: `${POLARIS_CSS_CLASSES.BUTTON} ${POLARIS_CSS_CLASSES.SIDEBAR_TOGGLE}`,
          onClick: onToggle,
          'aria-label': accessibilityLabel || defaultLabel,
          ...props,
        },
        symbol
      );
    },
  };
});
