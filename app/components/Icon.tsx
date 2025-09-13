/**
 * Icon wrapper component for Shopify Polaris Icons
 * Provides a consistent interface while wrapping the Polaris Icon component
 *
 * @example
 * <Icon source={SearchMinor} />
 * <Icon source={UploadMinor} color="primary" />
 */

import type { IconProps as PolarisIconProps, IconSource } from '@shopify/polaris';
import { Icon as PolarisIcon } from '@shopify/polaris';
import React from 'react';

export interface IconProps extends Omit<PolarisIconProps, 'source'> {
  /** The icon source from @shopify/polaris-icons or string for emoji fallback */
  source: React.ComponentType<React.SVGProps<SVGSVGElement>> | string;
}

// Icon name mapping for common outline icons
const getOutlineIcon = (iconName: string): React.ReactNode => {
  const iconMap: Record<string, React.ReactNode> = {
    search: (
      <svg
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      >
        <circle cx='11' cy='11' r='8' />
        <path d='M21 21l-4.35-4.35' />
      </svg>
    ),
    'file-text': (
      <svg
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      >
        <path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
        <polyline points='14,2 14,8 20,8' />
        <line x1='16' y1='13' x2='8' y2='13' />
        <line x1='16' y1='17' x2='8' y2='17' />
        <polyline points='10,9 9,9 8,9' />
      </svg>
    ),
    calendar: (
      <svg
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      >
        <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
        <line x1='16' y1='2' x2='16' y2='6' />
        <line x1='8' y1='2' x2='8' y2='6' />
        <line x1='3' y1='10' x2='21' y2='10' />
      </svg>
    ),
    tag: (
      <svg
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      >
        <path d='M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' />
        <line x1='7' y1='7' x2='7.01' y2='7' />
      </svg>
    ),
  };

  return iconMap[iconName] || iconName;
};

export const Icon: React.FC<IconProps> = ({ source, ...props }) => {
  // Handle string sources (for outline icons or emoji fallback)
  if (typeof source === 'string') {
    const outlineIcon = getOutlineIcon(source);

    // If it's a React element (SVG), render it
    if (React.isValidElement(outlineIcon)) {
      return <span className='polaris-icon-outline'>{outlineIcon}</span>;
    }

    // Otherwise render as text (emoji fallback)
    return (
      <span
        className='polaris-icon-fallback'
        style={{
          display: 'inline-block',
          lineHeight: 1,
          fontSize: '1rem',
        }}
      >
        {outlineIcon}
      </span>
    );
  }

  // Use Polaris Icon for SVG components
  return <PolarisIcon source={source as IconSource} {...props} />;
};
