/**
 * Checkbox wrapper component for Shopify Polaris Checkbox
 * Provides a consistent interface while wrapping the Polaris Checkbox component
 *
 * @example
 * <Checkbox
 *   label="Accept terms and conditions"
 *   checked={accepted}
 *   onChange={setAccepted}
 * />
 */

import type { CheckboxProps as PolarisCheckboxProps } from '@shopify/polaris';
import { Checkbox as PolarisCheckbox } from '@shopify/polaris';
import React from 'react';

export type CheckboxProps = PolarisCheckboxProps;

export const Checkbox: React.FC<CheckboxProps> = props => {
  return <PolarisCheckbox {...props} />;
};
