/**
 * Page wrapper component for Shopify Polaris Page
 * Provides a consistent interface while wrapping the Polaris Page component
 *
 * @example
 * <Page title="Dashboard" subtitle="Manage your data">
 *   <Layout>
 *     <Layout.Section>
 *       <Card>Content</Card>
 *     </Layout.Section>
 *   </Layout>
 * </Page>
 */

import type { PageProps as PolarisPageProps } from '@shopify/polaris';
import { Page as PolarisPage } from '@shopify/polaris';
import React from 'react';

export type PageProps = PolarisPageProps;

export const Page: React.FC<PageProps> = props => {
  return <PolarisPage {...props} />;
};
