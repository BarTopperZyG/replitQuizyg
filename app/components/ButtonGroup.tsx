/**
 * ButtonGroup wrapper component for Shopify Polaris ButtonGroup
 * Provides a consistent interface while wrapping the Polaris ButtonGroup component
 *
 * @example
 * <ButtonGroup segmented>
 *   <Button>Button 1</Button>
 *   <Button>Button 2</Button>
 * </ButtonGroup>
 */

import type { ButtonGroupProps as PolarisButtonGroupProps } from '@shopify/polaris';
import { ButtonGroup as PolarisButtonGroup } from '@shopify/polaris';
import React from 'react';

export type ButtonGroupProps = PolarisButtonGroupProps;

export const ButtonGroup: React.FC<ButtonGroupProps> = props => {
  return <PolarisButtonGroup {...props} />;
};
