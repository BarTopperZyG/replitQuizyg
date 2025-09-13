/**
 * Switch wrapper component for Shopify Polaris
 * Provides a toggle switch interface using a custom switch implementation
 *
 * @example
 * <Switch
 *   label="Enable notifications"
 *   checked={isEnabled}
 *   onChange={setIsEnabled}
 * />
 */

import React, { useId } from 'react';
import { InlineStack, Text } from '@shopify/polaris';

export interface SwitchProps {
  /** Label text for the switch */
  label: string;
  /** Whether the switch is in the 'on' position */
  checked?: boolean;
  /** Callback when the switch state changes */
  onChange?: (checked: boolean) => void;
  /** Optional help text to display below the switch */
  helpText?: string;
  /** Whether the switch is disabled */
  disabled?: boolean;
  /** Optional ID for the switch */
  id?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  label,
  checked = false,
  onChange,
  helpText,
  disabled = false,
  id,
}) => {
  const generatedId = useId();

  const handleToggle = () => {
    if (!disabled) {
      onChange?.(!checked);
    }
  };

  const switchId = id || generatedId;

  const switchStyles: React.CSSProperties = {
    position: 'relative',
    width: '44px',
    height: '24px',
    backgroundColor: checked ? '#008060' : '#DFE3E8',
    borderRadius: '12px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background-color 0.2s ease',
    border: 'none',
    outline: 'none',
  };

  const knobStyles: React.CSSProperties = {
    position: 'absolute',
    top: '2px',
    left: checked ? '22px' : '2px',
    width: '20px',
    height: '20px',
    backgroundColor: '#ffffff',
    borderRadius: '50%',
    transition: 'left 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
  };

  return (
    <div>
      <InlineStack gap='400' blockAlign='center'>
        <button
          id={switchId}
          type='button'
          role='switch'
          aria-checked={checked}
          aria-labelledby={`${switchId}-label`}
          style={switchStyles}
          onClick={handleToggle}
          disabled={disabled}
        >
          <div style={knobStyles} />
        </button>
        <div>
          <label htmlFor={switchId} id={`${switchId}-label`} style={{ cursor: 'pointer' }}>
            <Text as='span'>{label}</Text>
          </label>
          {helpText && (
            <div style={{ marginTop: '4px' }}>
              <Text as='span' tone='subdued' variant='bodyMd'>
                {helpText}
              </Text>
            </div>
          )}
        </div>
      </InlineStack>
    </div>
  );
};
