/**
 * List wrapper component for Shopify Polaris List
 * Provides a consistent interface while wrapping the Polaris List component
 *
 * @example
 * <List>
 *   <List.Item>Item 1</List.Item>
 *   <List.Item>Item 2</List.Item>
 * </List>
 */
import type { ListProps as PolarisListProps } from '@shopify/polaris';
import { List as PolarisList } from '@shopify/polaris';
import React from 'react';

export type ListProps = PolarisListProps;

export const List: React.FC<ListProps> & {
  Item: typeof PolarisList.Item;
} = props => {
  return <PolarisList {...props} />;
};

// Expose the Item sub-component
List.Item = PolarisList.Item;
