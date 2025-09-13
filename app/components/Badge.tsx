/**
 * Badge wrapper component for Shopify Polaris Badge
 * Provides a consistent interface while wrapping the Polaris Badge component
 *
 * @example
 * <Badge tone="success">Active</Badge>
 */

import type { BadgeProps as PolarisBadgeProps } from '@shopify/polaris';
import { Badge as PolarisBadge } from '@shopify/polaris';
import React from 'react';

export type BadgeProps = PolarisBadgeProps;

export const Badge: React.FC<BadgeProps> = props => {
  return <PolarisBadge {...props} />;
};
