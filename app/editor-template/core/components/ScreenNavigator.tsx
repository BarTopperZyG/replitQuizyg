import React, { useCallback } from 'react';
import { Button, ButtonGroup, Icon, Tooltip } from '~/components';
import {
  copyLayoutToAllScreens,
  getScreenLayoutStatus,
  makeScreenCustom,
} from '../utils/screen-manager.utils';

/**
 * Props for the ScreenNavigator component
 */
interface ScreenNavigatorProps {
  /** Current quiz/template ID */
  quizId: string;
  /** Current active screen index */
  currentScreenIndex: number;
  /** Total number of screens */
  totalScreens: number;
  /** Callback when screen changes */
  onScreenChange: (screenIndex: number) => void;
  /** Callback when layout is copied to all screens */
  onLayoutCopied?: () => void;
  /** Callback when screen is made custom */
  onScreenMadeCustom?: () => void;
}

/**
 * Screen navigation component for multi-screen quiz editing
 *
 * Provides:
 * - Screen tabs for navigation
 * - Visual indicators for layout types (shared vs custom)
 * - Layout management buttons
 * - Screen status information
 */
export const ScreenNavigator: React.FC<ScreenNavigatorProps> = ({
  quizId,
  currentScreenIndex,
  totalScreens,
  onScreenChange,
  onLayoutCopied,
  onScreenMadeCustom,
}) => {
  /**
   * Handles screen tab click
   */
  const handleScreenClick = useCallback(
    (screenIndex: number) => {
      if (screenIndex !== currentScreenIndex) {
        onScreenChange(screenIndex);
      }
    },
    [currentScreenIndex, onScreenChange]
  );

  /**
   * Handles copying current screen layout to all other screens
   */
  const handleCopyToAll = useCallback(() => {
    const updatedCount = copyLayoutToAllScreens(quizId, currentScreenIndex);
    if (updatedCount > 0) {
      onLayoutCopied?.();
    }
  }, [quizId, currentScreenIndex, onLayoutCopied]);

  /**
   * Handles making current screen use custom layout
   */
  const handleMakeCustom = useCallback(() => {
    const success = makeScreenCustom(quizId, currentScreenIndex);
    if (success) {
      onScreenMadeCustom?.();
    }
  }, [quizId, currentScreenIndex, onScreenMadeCustom]);

  /**
   * Gets layout status for a screen
   */
  const getLayoutStatus = useCallback(
    (screenIndex: number) => {
      return getScreenLayoutStatus(quizId, screenIndex);
    },
    [quizId]
  );

  /**
   * Renders screen tab with status indicator
   */
  const renderScreenTab = useCallback(
    (screenIndex: number) => {
      const isActive = screenIndex === currentScreenIndex;
      const status = getLayoutStatus(screenIndex);

      const isCustom = status?.isCustom ?? true;
      const hasSharedScreens = (status?.sharedScreens.length ?? 0) > 0;

      // Visual indicators
      const icon = isCustom ? (hasSharedScreens ? '🎨👑' : '🎨') : '🔗';
      const tooltip = isCustom
        ? hasSharedScreens
          ? 'Custom layout (master for other screens)'
          : 'Custom layout'
        : `Shared layout from Screen ${(status?.masterScreen ?? 0) + 1}`;

      return (
        <Tooltip key={screenIndex} content={tooltip}>
          <Button
            variant={isActive ? 'primary' : 'secondary'}
            size='slim'
            onClick={() => handleScreenClick(screenIndex)}
          >
            {icon} Screen {screenIndex + 1}
          </Button>
        </Tooltip>
      );
    },
    [currentScreenIndex, getLayoutStatus, handleScreenClick]
  );

  /**
   * Renders layout management buttons
   */
  const renderLayoutButtons = useCallback(() => {
    const status = getLayoutStatus(currentScreenIndex);
    const isCustom = status?.isCustom ?? true;
    const hasSharedScreens = (status?.sharedScreens.length ?? 0) > 0;

    return (
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {isCustom && (
          <Tooltip content="Copy this screen's layout to all other screens">
            <Button variant='secondary' size='slim' onClick={handleCopyToAll}>
              <Icon source='duplicate' /> Copy to All
            </Button>
          </Tooltip>
        )}

        {!isCustom && (
          <Tooltip content='Break inheritance and make this screen use a custom layout'>
            <Button variant='secondary' size='slim' onClick={handleMakeCustom}>
              <Icon source='edit' /> Make Custom
            </Button>
          </Tooltip>
        )}

        {hasSharedScreens && (
          <Tooltip content={`${hasSharedScreens} screens use this layout`}>
            <span
              style={{
                fontSize: '12px',
                color: '#666',
                padding: '4px 8px',
                background: '#f0f0f0',
                borderRadius: '4px',
              }}
            >
              👑 Master ({status?.sharedScreens.length} shared)
            </span>
          </Tooltip>
        )}
      </div>
    );
  }, [currentScreenIndex, getLayoutStatus, handleCopyToAll, handleMakeCustom]);

  // Generate array of screen indices
  const screenIndices = Array.from({ length: totalScreens }, (_, i) => i);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '16px',
        borderBottom: '1px solid #e0e0e0',
        backgroundColor: '#fafafa',
      }}
    >
      {/* Screen Tabs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px', fontWeight: '500', color: '#666' }}>Screens:</span>
        <ButtonGroup segmented>{screenIndices.map(renderScreenTab)}</ButtonGroup>
      </div>

      {/* Layout Management */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ fontSize: '12px', color: '#666' }}>Layout:</span>
        {renderLayoutButtons()}
      </div>

      {/* Legend */}
      <div
        style={{
          fontSize: '11px',
          color: '#999',
          display: 'flex',
          gap: '16px',
        }}
      >
        <span>🎨 = Custom Layout</span>
        <span>🔗 = Shared Layout</span>
        <span>👑 = Master Screen</span>
      </div>
    </div>
  );
};

export default ScreenNavigator;
