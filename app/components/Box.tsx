/**
 * Box wrapper component for Shopify Polaris Box
 * Provides a consistent interface while wrapping the Polaris Box component
 *
 * @example
 * <Box>
 *   <Text>Box content</Text>
 * </Box>
 */
import type { BoxProps as PolarisBoxProps } from '@shopify/polaris';
import { Box as PolarisBox } from '@shopify/polaris';
import React from 'react';

export type BoxProps = PolarisBoxProps;

export const Box: React.FC<BoxProps> = props => {
  return <PolarisBox {...props} />;
};
