/**
 * Banner wrapper component for Shopify Polaris Banner
 * Provides a consistent interface while wrapping the Polaris Banner component
 *
 * @example
 * <Banner tone="success" title="Success">
 *   Operation completed successfully
 * </Banner>
 */

import type { BannerProps as PolarisBannerProps } from '@shopify/polaris';
import { Banner as PolarisBanner } from '@shopify/polaris';
import React from 'react';

export type BannerProps = PolarisBannerProps;

export const Banner: React.FC<BannerProps> = props => {
  return <PolarisBanner {...props} />;
};
