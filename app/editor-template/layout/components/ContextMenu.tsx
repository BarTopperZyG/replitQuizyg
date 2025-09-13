import React, { useCallback, useEffect, useRef } from 'react';
import { BlockStack, Button, Card } from '~/components';
import { GapSize } from '../../core/constants/editor-core.constants';
import { MouseEventName, KeyboardEventName } from '../../core/constants/dom-events.constants';
import { ActionKey } from '../../core/constants/keyboard-keys.constants';
import styles from '../../layout/styles/ContextMenu.module.scss';

interface ContextMenuProps {
  /** Whether the context menu is visible */
  isVisible: boolean;
  /** Position of the context menu relative to viewport */
  position: { x: number; y: number };
  /** Callback when user clicks delete option */
  onDelete: () => void;
  /** Callback when user clicks duplicate option */
  onDuplicate: () => void;
  /** Callback when menu should be closed */
  onClose: () => void;
}

/**
 * Context menu component for container actions
 *
 * Displays a popup menu with delete and duplicate options when a user
 * right-clicks on a container. The menu is positioned at the cursor location
 * and closes when clicking outside or selecting an option.
 */
export function ContextMenu({
  isVisible,
  position,
  onDelete,
  onDuplicate,
  onClose,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === ActionKey.ESCAPE) {
        onClose();
      }
    };

    if (isVisible) {
      document.addEventListener(MouseEventName.MOUSE_DOWN, handleClickOutside);
      document.addEventListener(KeyboardEventName.KEY_DOWN, handleEscapeKey);
    }

    return () => {
      document.removeEventListener(MouseEventName.MOUSE_DOWN, handleClickOutside);
      document.removeEventListener(KeyboardEventName.KEY_DOWN, handleEscapeKey);
    };
  }, [isVisible, onClose]);

  const handleDelete = useCallback(() => {
    onDelete();
    onClose();
  }, [onDelete, onClose]);

  const handleDuplicate = useCallback(() => {
    onDuplicate();
    onClose();
  }, [onDuplicate, onClose]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      className={styles.contextMenu}
      style={{
        position: 'fixed',
        left: position.x,
        top: position.y,
        zIndex: 9999,
      }}
    >
      <Card>
        <BlockStack gap={GapSize.SMALL}>
          <Button variant='secondary' size='medium' onClick={handleDuplicate} fullWidth>
            Duplicate Container
          </Button>
          <Button variant='primary' size='medium' tone='critical' onClick={handleDelete} fullWidth>
            Delete Container
          </Button>
        </BlockStack>
      </Card>
    </div>
  );
}
