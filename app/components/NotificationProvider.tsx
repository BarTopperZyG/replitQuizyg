/**
 * NotificationProvider component that displays global notifications using Shopify Polaris Banner
 * This component should be placed at the root level of the app to display notifications globally
 */

import React, { useEffect, useState } from 'react';
import {
  dismissNotification,
  getNotifications,
  subscribeToNotifications,
  type Notification,
} from '../utils/notification.utils';
import { Banner } from './Banner';

// Notification container styling constants
const NOTIFICATION_CONTAINER_Z_INDEX = 1000;
const NOTIFICATION_MARGIN_BOTTOM = '8px';

interface NotificationProviderProps {
  children: React.ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>(getNotifications());

  useEffect(() => {
    const unsubscribe = subscribeToNotifications(setNotifications);
    return unsubscribe;
  }, []);

  const handleDismiss = (notificationId: string) => {
    dismissNotification(notificationId);
  };

  const mapNotificationTypeToBannerTone = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'success';
      case 'info':
        return 'info';
      case 'warning':
        return 'warning';
      case 'critical':
        return 'critical';
      default:
        return 'info';
    }
  };

  return (
    <>
      {/* Notification banners */}
      <div style={{ position: 'relative', zIndex: NOTIFICATION_CONTAINER_Z_INDEX }}>
        {notifications.map(notification => (
          <div key={notification.id} style={{ marginBottom: NOTIFICATION_MARGIN_BOTTOM }}>
            <Banner
              title={notification.title}
              tone={mapNotificationTypeToBannerTone(notification.type)}
              onDismiss={
                notification.dismissible ? () => handleDismiss(notification.id) : undefined
              }
            >
              {notification.message && <p>{notification.message}</p>}
            </Banner>
          </div>
        ))}
      </div>

      {/* App content */}
      {children}
    </>
  );
};
