/**
 * Layout wrapper component for Shopify Polaris Layout
 * Provides a consistent interface while wrapping the Polaris Layout component
 *
 * @example
 * <Layout>
 *   <Layout.Section>
 *     <Text>Layout content</Text>
 *   </Layout.Section>
 * </Layout>
 */
import type { LayoutProps as PolarisLayoutProps } from '@shopify/polaris';
import { Layout as PolarisLayout } from '@shopify/polaris';
import React from 'react';

export type LayoutProps = PolarisLayoutProps;

const LayoutComponent: React.FC<LayoutProps> = props => {
  return <PolarisLayout {...props} />;
};

// Create the Layout component with Section sub-component
export const Layout = Object.assign(LayoutComponent, {
  Section: PolarisLayout.Section,
});
