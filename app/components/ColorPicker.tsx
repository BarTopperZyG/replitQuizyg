/**
 * Enhanced ColorPicker wrapper with EyeDropper tool
 * Provides Polaris ColorPicker with an eyedropper tool for picking colors from screen
 *
 * @example
 * <ColorPicker
 *   onChange={(color) => setSelectedColor(color)}
 *   color={{ hue: 120, saturation: 0.7, brightness: 0.8 }}
 *   enableEyeDropper={true}
 * />
 */

import type { ColorPickerProps as PolarisColorPickerProps } from '@shopify/polaris';
import { Button, InlineStack, ColorPicker as PolarisColorPicker } from '@shopify/polaris';
import React, { useCallback, useState } from 'react';
import { hexToHsb } from '../editor-template/core/utils/color-utils';

// Declare EyeDropper API types
declare global {
  interface Window {
    EyeDropper?: {
      new (): EyeDropper;
    };
  }
}

interface EyeDropper {
  open(): Promise<{ sRGBHex: string }>;
}

export interface ColorPickerProps extends PolarisColorPickerProps {
  /** Whether to show the eyedropper tool */
  enableEyeDropper?: boolean;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  enableEyeDropper = true,
  onChange,
  ...props
}) => {
  const [isPickingColor, setIsPickingColor] = useState(false);

  /**
   * Handle eyedropper color selection
   */
  const handleEyeDropper = useCallback(async () => {
    if (!window.EyeDropper || !onChange) {
      alert('EyeDropper API is not supported in this browser. Please use Chrome 95+ or Edge 95+');
      return;
    }

    try {
      setIsPickingColor(true);
      const eyeDropper = new window.EyeDropper();
      const result = await eyeDropper.open();

      // Convert hex to HSB format for Polaris ColorPicker
      const hsbColor = hexToHsb(result.sRGBHex);
      onChange({ ...hsbColor, alpha: 1 });
    } catch (error) {
      // User cancelled the eyedropper or an error occurred
      console.debug('EyeDropper cancelled or failed:', error);
    } finally {
      setIsPickingColor(false);
    }
  }, [onChange]);

  /**
   * Check if EyeDropper API is supported
   */
  const isEyeDropperSupported = typeof window !== 'undefined' && 'EyeDropper' in window;

  if (!enableEyeDropper || !isEyeDropperSupported) {
    return <PolarisColorPicker onChange={onChange} {...props} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <PolarisColorPicker onChange={onChange} {...props} />

      <InlineStack gap='200' align='start'>
        <Button
          variant='plain'
          size='micro'
          onClick={handleEyeDropper}
          disabled={isPickingColor}
          icon={
            <svg
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
            >
              <path d='m2 22 1-1h3l9-9' />
              <path d='M3 21v-3l9-9' />
              <path d='m15 6 3.5-3.5a2.12 2.12 0 0 1 3 3L18 9l-3-3' />
            </svg>
          }
          accessibilityLabel={isPickingColor ? 'Picking color...' : 'Pick color from screen'}
        >
          {isPickingColor ? 'Picking...' : 'Pick Color'}
        </Button>
      </InlineStack>
    </div>
  );
};
