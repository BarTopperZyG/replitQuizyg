/**
 * InlineStack wrapper component for Shopify Polaris InlineStack
 * Provides a consistent interface while wrapping the Polaris InlineStack component
 *
 * @example
 * <InlineStack gap='400'>
 *   <Text variant='headingMd' as='h4'>
 *     Title
 *   </Text>
 * </InlineStack>
 */
import type { InlineStackProps as PolarisInlineStackProps } from '@shopify/polaris';
import { InlineStack as PolarisInlineStack } from '@shopify/polaris';
import React from 'react';

export type InlineStackProps = PolarisInlineStackProps;

export const InlineStack: React.FC<InlineStackProps> = props => {
  return <PolarisInlineStack {...props} />;
};
