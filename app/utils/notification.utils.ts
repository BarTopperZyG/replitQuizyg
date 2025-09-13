import { v4 as uuidv4 } from 'uuid';

// Notification type constants
const NOTIFICATION_TYPE_SUCCESS = 'success';
const NOTIFICATION_TYPE_INFO = 'info';
const NOTIFICATION_TYPE_WARNING = 'warning';
const NOTIFICATION_TYPE_CRITICAL = 'critical';

// Notification ID prefix
const NOTIFICATION_ID_PREFIX = 'notification_';

// Storage error constants
const STORAGE_ERROR_TITLE = 'Storage Error';
const STORAGE_ERROR_MESSAGE_PREFIX = 'Failed to ';

/**
 * Available notification types for different message severities
 * @typedef NotificationType
 */
export type NotificationType = 'success' | 'info' | 'warning' | 'critical';

/**
 * Complete notification object with all metadata
 * @interface Notification
 */
export interface Notification {
  /** Unique identifier for the notification */
  id: string;
  /** Severity/type of the notification */
  type: NotificationType;
  /** Main notification title */
  title: string;
  /** Optional detailed message */
  message?: string;
  /** Whether the notification can be dismissed by the user */
  dismissible?: boolean;
  /** Auto-dismiss duration in milliseconds (0 = no auto-dismiss) */
  duration?: number;
  /** Timestamp when the notification was created */
  createdAt: number;
}

// Notification duration constants (in milliseconds)
const DEFAULT_SUCCESS_DURATION = 5000; // 5 seconds
const DEFAULT_INFO_DURATION = 5000; // 5 seconds
const DEFAULT_WARNING_DURATION = 8000; // 8 seconds
const DEFAULT_ERROR_DURATION = 0; // Don't auto-dismiss errors
const STORAGE_ERROR_DURATION = 10000; // 10 seconds
const MIN_AUTO_DISMISS_DURATION = 0;

// Default notification settings
const DEFAULT_DISMISSIBLE = true;

// Global notification state
let notifications: Notification[] = [];
let listeners: Array<(notifications: Notification[]) => void> = [];

/**
 * Generates a unique notification identifier using UUID v4
 *
 * Creates a unique ID for each notification to enable individual
 * tracking, dismissal, and management within the global state.
 *
 * @returns {string} Unique notification ID with standard prefix
 *
 * @example
 * ```tsx
 * const id = generateNotificationId();
 * console.log(id); // "notification_a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 * ```
 */
const generateNotificationId = (): string => {
  return `${NOTIFICATION_ID_PREFIX}${uuidv4()}`;
};

/**
 * Broadcasts notification state changes to all registered listeners
 *
 * Iterates through all subscribed listeners and provides them with
 * a fresh copy of the current notification state. This enables
 * reactive UI updates when notifications are added or removed.
 *
 * @example
 * ```tsx
 * // Internal usage when notifications change
 * notifications.push(newNotification);
 * notifyListeners(); // All UI components update automatically
 * ```
 */
const notifyListeners = (): void => {
  listeners.forEach(listener => listener([...notifications]));
};

/**
 * Adds a new notification to the global state with auto-dismiss support
 *
 * Creates a complete notification object with generated ID and timestamp,
 * adds it to the global state, and optionally schedules auto-dismissal.
 * Notifications are prepended to maintain chronological order (newest first).
 *
 * @param {Omit<Notification, 'id' | 'createdAt'>} notification - Notification data without ID/timestamp
 * @returns {string} The generated notification ID for tracking
 *
 * @example
 * ```tsx
 * const id = addNotification({
 *   type: 'success',
 *   title: 'Operation Complete',
 *   message: 'The file was uploaded successfully',
 *   duration: 5000
 * });
 * ```
 */
const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>): string => {
  const id = generateNotificationId();
  const newNotification: Notification = {
    ...notification,
    id,
    createdAt: Date.now(),
    dismissible: notification.dismissible ?? DEFAULT_DISMISSIBLE,
  };

  notifications = [newNotification, ...notifications];
  notifyListeners();

  if (notification.duration && notification.duration > MIN_AUTO_DISMISS_DURATION) {
    setTimeout(() => {
      dismissNotification(id);
    }, notification.duration);
  }

  return id;
};

/**
 * Removes a specific notification from the global state
 *
 * Filters out the notification with the specified ID and updates
 * all listeners. This is used for both user-initiated dismissals
 * and automatic dismissals after timeout.
 *
 * @param {string} id - The unique ID of the notification to remove
 *
 * @example
 * ```tsx
 * const notificationId = showSuccess('Task complete');
 *
 * // Later, dismiss manually
 * setTimeout(() => {
 *   dismissNotification(notificationId);
 * }, 3000);
 * ```
 */
export const dismissNotification = (id: string): void => {
  notifications = notifications.filter(notification => notification.id !== id);
  notifyListeners();
};

/**
 * Removes all notifications from the global state
 *
 * Clears the entire notification queue and notifies all listeners.
 * Useful for implementing "dismiss all" functionality or resetting
 * the notification state during navigation or logout.
 *
 * @example
 * ```tsx
 * const handleClearAll = () => {
 *   clearAllNotifications();
 *   console.log('All notifications cleared');
 * };
 * ```
 */
export const clearAllNotifications = (): void => {
  notifications = [];
  notifyListeners();
};

/**
 * Registers a listener for notification state changes
 *
 * Allows components to react to notification updates by providing
 * a callback function. Returns an unsubscribe function to clean up
 * the listener when the component unmounts or no longer needs updates.
 *
 * @param {Function} listener - Callback function that receives current notifications
 * @returns {Function} Unsubscribe function to remove the listener
 *
 * @example
 * ```tsx
 * useEffect(() => {
 *   const unsubscribe = subscribeToNotifications((notifications) => {
 *     setNotifications(notifications);
 *   });
 *
 *   return unsubscribe; // Cleanup on component unmount
 * }, []);
 * ```
 */
export const subscribeToNotifications = (
  listener: (notifications: Notification[]) => void
): (() => void) => {
  listeners.push(listener);

  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
};

/**
 * Retrieves a copy of all current notifications
 *
 * Returns a fresh array copy of the current notification state.
 * This prevents external code from directly mutating the internal
 * state while providing access to current notifications.
 *
 * @returns {Notification[]} Array copy of current notifications
 *
 * @example
 * ```tsx
 * const currentNotifications = getNotifications();
 * console.log(`${currentNotifications.length} notifications pending`);
 *
 * currentNotifications.forEach(notification => {
 *   console.log(`${notification.type}: ${notification.title}`);
 * });
 * ```
 */
export const getNotifications = (): Notification[] => {
  return [...notifications];
};

/**
 * Displays a success notification with positive messaging
 *
 * Creates a green-styled success notification that auto-dismisses
 * after 5 seconds by default. Use for confirming completed actions
 * like successful saves, uploads, or operations.
 *
 * @param {string} title - Main success message
 * @param {string} message - Optional detailed description
 * @param {Partial<Notification>} options - Additional notification options
 * @returns {string} Notification ID for tracking or manual dismissal
 *
 * @example
 * ```tsx
 * // Simple success message
 * showSuccess('File uploaded successfully');
 *
 * // With details and custom duration
 * showSuccess(
 *   'Data saved',
 *   'Your changes have been saved to the server',
 *   { duration: 3000 }
 * );
 * ```
 */
export const showSuccess = (
  title: string,
  message?: string,
  options?: Partial<Notification>
): string => {
  return addNotification({
    type: NOTIFICATION_TYPE_SUCCESS,
    title,
    message,
    duration: options?.duration ?? DEFAULT_SUCCESS_DURATION,
    ...options,
  });
};

/**
 * Displays an informational notification with neutral messaging
 *
 * Creates a blue-styled info notification that auto-dismisses
 * after 5 seconds by default. Use for providing helpful information,
 * tips, or status updates to users.
 *
 * @param {string} title - Main information message
 * @param {string} message - Optional detailed description
 * @param {Partial<Notification>} options - Additional notification options
 * @returns {string} Notification ID for tracking or manual dismissal
 *
 * @example
 * ```tsx
 * // Simple info message
 * showInfo('New features available');
 *
 * // With details
 * showInfo(
 *   'Auto-save enabled',
 *   'Your changes are automatically saved every 30 seconds'
 * );
 * ```
 */
export const showInfo = (
  title: string,
  message?: string,
  options?: Partial<Notification>
): string => {
  return addNotification({
    type: NOTIFICATION_TYPE_INFO,
    title,
    message,
    duration: options?.duration ?? DEFAULT_INFO_DURATION,
    ...options,
  });
};

/**
 * Displays a warning notification for caution messages
 *
 * Creates a yellow-styled warning notification that auto-dismisses
 * after 8 seconds by default. Use for alerting users to potential
 * issues, validation problems, or important considerations.
 *
 * @param {string} title - Main warning message
 * @param {string} message - Optional detailed description
 * @param {Partial<Notification>} options - Additional notification options
 * @returns {string} Notification ID for tracking or manual dismissal
 *
 * @example
 * ```tsx
 * // Simple warning
 * showWarning('Unsaved changes detected');
 *
 * // With details
 * showWarning(
 *   'Large file detected',
 *   'This file is larger than 10MB and may take longer to process'
 * );
 * ```
 */
export const showWarning = (
  title: string,
  message?: string,
  options?: Partial<Notification>
): string => {
  return addNotification({
    type: NOTIFICATION_TYPE_WARNING,
    title,
    message,
    duration: options?.duration ?? DEFAULT_WARNING_DURATION,
    ...options,
  });
};

/**
 * Displays a critical error notification that requires attention
 *
 * Creates a red-styled error notification that does NOT auto-dismiss
 * by default, requiring user acknowledgment. Use for critical errors,
 * operation failures, or issues that need immediate attention.
 *
 * @param {string} title - Main error message
 * @param {string} message - Optional detailed description
 * @param {Partial<Notification>} options - Additional notification options
 * @returns {string} Notification ID for tracking or manual dismissal
 *
 * @example
 * ```tsx
 * // Simple error
 * showError('Failed to save file');
 *
 * // With technical details
 * showError(
 *   'Network error',
 *   'Unable to connect to the server. Please check your connection and try again.'
 * );
 * ```
 */
export const showError = (
  title: string,
  message?: string,
  options?: Partial<Notification>
): string => {
  return addNotification({
    type: NOTIFICATION_TYPE_CRITICAL,
    title,
    message,
    duration: options?.duration ?? DEFAULT_ERROR_DURATION,
    ...options,
  });
};

/**
 * Displays a specialized error notification for local storage failures
 *
 * Creates a formatted error message for storage-related operations
 * that fail. Automatically extracts error details and presents them
 * in a user-friendly format with a 10-second auto-dismiss duration.
 *
 * @param {string} operation - Description of the storage operation that failed
 * @param {unknown} error - The error object or message from the failed operation
 * @returns {string} Notification ID for tracking or manual dismissal
 *
 * @example
 * ```tsx
 * try {
 *   localStorage.setItem('data', JSON.stringify(largeData));
 * } catch (error) {
 *   showStorageError('save user preferences', error);
 *   // Shows: "Storage Error - Failed to save user preferences. [error message]"
 * }
 * ```
 */
export const showStorageError = (operation: string, error: unknown): string => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  return showError(
    STORAGE_ERROR_TITLE,
    `${STORAGE_ERROR_MESSAGE_PREFIX}${operation}. ${errorMessage}`,
    {
      duration: STORAGE_ERROR_DURATION,
    }
  );
};
