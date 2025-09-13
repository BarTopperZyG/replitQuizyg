/**
 * Select wrapper component for Shopify Polaris Select
 * Provides a consistent interface while wrapping the Polaris Select component
 *
 * @example
 * <Select
 *   label="Country"
 *   options={[
 *     { label: 'Canada', value: 'CA' },
 *     { label: 'United States', value: 'US' }
 *   ]}
 *   value={selectedCountry}
 *   onChange={setSelectedCountry}
 * />
 */

import type { SelectProps as PolarisSelectProps } from '@shopify/polaris';
import { Select as PolarisSelect } from '@shopify/polaris';
import React from 'react';

export type SelectProps = PolarisSelectProps;

export const Select: React.FC<SelectProps> = props => {
  return <PolarisSelect {...props} />;
};
