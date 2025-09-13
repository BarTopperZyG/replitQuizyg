/**
 * TextField wrapper component for Shopify Polaris TextField
 * Provides a consistent interface while wrapping the Polaris TextField component
 *
 * @example
 * <TextField
 *   label="Email"
 *   type="email"
 *   value={email}
 *   onChange={setEmail}
 *   error={errors.email}
 * />
 */

import type { TextFieldProps as PolarisTextFieldProps } from '@shopify/polaris';
import { TextField as PolarisTextField } from '@shopify/polaris';
import React from 'react';

export type TextFieldProps = PolarisTextFieldProps;

export const TextField: React.FC<TextFieldProps> = props => {
  return <PolarisTextField {...props} />;
};
