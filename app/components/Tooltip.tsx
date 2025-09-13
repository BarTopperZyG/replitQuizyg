/**
 * Tooltip wrapper component for Shopify Polaris Tooltip
 * Provides a consistent interface while wrapping the Polaris Tooltip component
 *
 * @example
 * <Tooltip content="This is a tooltip">
 *   <Button>Hover me</Button>
 * </Tooltip>
 */

import type { TooltipProps as PolarisTooltipProps } from '@shopify/polaris';
import { Tooltip as PolarisTooltip } from '@shopify/polaris';
import React from 'react';

export type TooltipProps = PolarisTooltipProps;

export const Tooltip: React.FC<TooltipProps> = props => {
  return <PolarisTooltip {...props} />;
};
