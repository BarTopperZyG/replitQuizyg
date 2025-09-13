/**
 * FormLayout wrapper component for Shopify Polaris FormLayout
 * Provides a consistent interface while wrapping the Polaris FormLayout component
 *
 * @example
 * <FormLayout>
 *   <FormLayout.Group>
 *     <FormLayout.Item>
 *       <TextField label="Name" value={name} onChange={setName} />
 *     </FormLayout.Item>
 *   </FormLayout.Group>
 * </FormLayout>
 */
import type { FormLayoutProps as PolarisFormLayoutProps } from '@shopify/polaris';
import { FormLayout as PolarisFormLayout } from '@shopify/polaris';
import React from 'react';

export type FormLayoutProps = PolarisFormLayoutProps;

export const FormLayout: React.FC<FormLayoutProps> = props => {
  return <PolarisFormLayout {...props} />;
};
