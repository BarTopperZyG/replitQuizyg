/**
 * Text wrapper component for Shopify Polaris Text
 * Provides a consistent interface while wrapping the Polaris Text component
 *
 * @example
 * <Text variant="headingMd" as="h2">
 *   Heading text
 * </Text>
 */

import type { TextProps as PolarisTextProps } from '@shopify/polaris';
import { Text as PolarisText } from '@shopify/polaris';
import React from 'react';

export type TextProps = PolarisTextProps;

export const Text: React.FC<TextProps> = props => {
  return <PolarisText {...props} />;
};
