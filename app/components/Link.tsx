/**
 * Link wrapper component for Shopify Polaris Link
 * Provides a consistent interface while wrapping the Polaris Link component
 *
 * @example
 * <Link url="https://example.com" target="_blank">
 *   External link
 * </Link>
 */

import type { LinkProps as PolarisLinkProps } from '@shopify/polaris';
import { Link as PolarisLink } from '@shopify/polaris';
import React from 'react';

export type LinkProps = PolarisLinkProps;

export const Link: React.FC<LinkProps> = props => {
  return <PolarisLink {...props} />;
};
