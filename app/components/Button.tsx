/**
 * Button wrapper component for Shopify Polaris Button
 * Provides a consistent interface while wrapping the Polaris Button component
 *
 * @example
 * <Button variant="primary" onClick={handleClick}>
 *   Click me
 * </Button>
 */

import type { ButtonProps as PolarisButtonProps } from '@shopify/polaris';
import { Button as PolarisButton } from '@shopify/polaris';
import React from 'react';

export type ButtonProps = PolarisButtonProps;

export const Button: React.FC<ButtonProps> = props => {
  return <PolarisButton {...props} />;
};
