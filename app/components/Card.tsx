/**
 * Card wrapper component for Shopify Polaris Card
 * Provides a consistent interface while wrapping the Polaris Card component
 *
 * @example
 * <Card>
 *   <Text>Card content</Text>
 * </Card>
 */

import type { CardProps as PolarisCardProps } from '@shopify/polaris';
import { Card as PolarisCard } from '@shopify/polaris';
import React from 'react';

export type CardProps = PolarisCardProps;

export const Card: React.FC<CardProps> = props => {
  return <PolarisCard {...props} />;
};
