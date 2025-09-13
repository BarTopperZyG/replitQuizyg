/**
 * BlockStack wrapper component for Shopify Polaris BlockStack
 * Provides a consistent interface while wrapping the Polaris BlockStack component
 *
 * @example
 * <BlockStack gap='400' align='center'>
 *   <Text variant='headingMd' as='h4'>
 *     Title
 *   </Text>
 * </BlockStack>
 */

import type { BlockStackProps as PolarisBlockStackProps } from '@shopify/polaris';
import { BlockStack as PolarisBlockStack } from '@shopify/polaris';
import React from 'react';

export type BlockStackProps = PolarisBlockStackProps;

export const BlockStack: React.FC<BlockStackProps> = props => {
  return <PolarisBlockStack {...props} />;
};
