import React from 'react';
import { Card, SidebarToggle, InlineStack } from '../';
import {
  SIDEBAR_COLLAPSED_CLASS,
  SIDEBAR_EXPANDED_CLASS,
  SIDEBAR_TOGGLE_WRAPPER_CLASS,
  SIDEBAR_TOGGLE_BUTTON_LABEL,
  SIDEBAR_CONTENT_WRAPPER_CLASS,
} from '../../editor-template/constants/layout.constants';

/**
 * Props for the BaseSidebar component
 * @interface BaseSidebarProps
 */
interface BaseSidebarProps {
  /** The content to display inside the sidebar */
  children: React.ReactNode;
  /** Optional additional CSS class name */
  className?: string;
  /** Test identifier for the sidebar element */
  testId: string;
  /** Base CSS class name from the styles object */
  cssClass: string;
  /** CSS modules styles object */
  styles: Record<string, string>;
  /** Whether the sidebar is currently collapsed */
  isCollapsed?: boolean;
  /** Callback function when the collapse toggle is clicked */
  onToggleCollapse?: () => void;
  /** Optional title element to display in the sidebar header */
  title?: React.ReactNode;
}

/**
 * Base sidebar component providing common sidebar functionality
 *
 * Provides a consistent structure for all sidebar components with:
 * - Collapsible functionality with toggle button
 * - Optional title header
 * - CSS modules support with dynamic class application
 * - Polaris Card wrapper for consistent styling
 *
 * @component
 * @param {BaseSidebarProps} props - The component props
 * @returns {JSX.Element} A sidebar container with optional collapse functionality
 *
 * @example
 * ```tsx
 * <BaseSidebar
 *   testId="my-sidebar"
 *   cssClass="mySidebar"
 *   styles={styles}
 *   isCollapsed={isCollapsed}
 *   onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
 *   title={<h2>Sidebar Title</h2>}
 * >
 *   <div>Sidebar content goes here</div>
 * </BaseSidebar>
 * ```
 */
export function BaseSidebar({
  children,
  className,
  testId,
  cssClass,
  styles,
  isCollapsed = false,
  onToggleCollapse,
  title,
}: BaseSidebarProps) {
  const collapsedStateClass = isCollapsed ? SIDEBAR_COLLAPSED_CLASS : SIDEBAR_EXPANDED_CLASS;
  const sidebarClassName = `${styles[cssClass]} ${styles[collapsedStateClass] || ''} ${className || ''}`;

  return (
    <div className={sidebarClassName} data-testid={testId}>
      <Card>
        {/* Sidebar Header with Toggle */}
        {(title || onToggleCollapse) && (
          <div className={styles[SIDEBAR_TOGGLE_WRAPPER_CLASS]}>
            <InlineStack align='space-between'>
              {title && !isCollapsed && <div>{title}</div>}
              {onToggleCollapse && (
                <SidebarToggle
                  isCollapsed={isCollapsed}
                  onToggle={onToggleCollapse}
                  accessibilityLabel={SIDEBAR_TOGGLE_BUTTON_LABEL}
                />
              )}
            </InlineStack>
          </div>
        )}

        {/* Sidebar Content */}
        {!isCollapsed && <div className={styles[SIDEBAR_CONTENT_WRAPPER_CLASS]}>{children}</div>}
      </Card>
    </div>
  );
}
