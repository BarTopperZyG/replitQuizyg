import React from 'react';
import { Button } from './Button';

/**
 * Props for the SidebarToggle component
 * @interface SidebarToggleProps
 */
interface SidebarToggleProps {
  /** Whether the sidebar is currently collapsed */
  isCollapsed: boolean;
  /** Callback function triggered when the toggle button is clicked */
  onToggle: () => void;
  /** Optional custom accessibility label for the button */
  accessibilityLabel?: string;
}

const COLLAPSE_SYMBOL = '◀';
const EXPAND_SYMBOL = '▶';
const DEFAULT_COLLAPSE_LABEL = 'Collapse sidebar';
const DEFAULT_EXPAND_LABEL = 'Expand sidebar';

/**
 * Sidebar toggle button component that provides collapse/expand functionality
 *
 * Uses directional arrow symbols (◀/▶) to indicate current state and action.
 * Integrates with Polaris Button component for consistent styling.
 *
 * @component
 * @param {SidebarToggleProps} props - The component props
 * @returns {JSX.Element} A Polaris Button configured as a sidebar toggle
 *
 * @example
 * ```tsx
 * <SidebarToggle
 *   isCollapsed={sidebarCollapsed}
 *   onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
 *   accessibilityLabel="Toggle navigation sidebar"
 * />
 * ```
 */
export function SidebarToggle({ isCollapsed, onToggle, accessibilityLabel }: SidebarToggleProps) {
  const defaultLabel = isCollapsed ? DEFAULT_EXPAND_LABEL : DEFAULT_COLLAPSE_LABEL;
  const label = accessibilityLabel || defaultLabel;
  const symbol = isCollapsed ? EXPAND_SYMBOL : COLLAPSE_SYMBOL;

  const VARIANT_PLAIN = 'plain';
  const SIZE_SLIM = 'slim';

  return (
    <Button variant={VARIANT_PLAIN} size={SIZE_SLIM} onClick={onToggle} accessibilityLabel={label}>
      {symbol}
    </Button>
  );
}
