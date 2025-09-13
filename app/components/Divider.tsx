/**
 * Divider wrapper component for Shopify Polaris Divider
 * Provides a consistent interface while wrapping the Polaris Divider component
 *
 * @example
 * <Divider />
 */

import type { DividerProps as PolarisDividerProps } from '@shopify/polaris';
import { Divider as PolarisDivider } from '@shopify/polaris';
import React from 'react';

export type DividerProps = PolarisDividerProps;

export const Divider: React.FC<DividerProps> = props => {
  return <PolarisDivider {...props} />;
};
