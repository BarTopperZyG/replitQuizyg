import { Spinner } from '@shopify/polaris';
import React from 'react';

export interface LoadingSpinnerProps {
  /** The size of the spinner */
  size?: 'small' | 'large';
  /** Custom message to display below the spinner */
  message?: string;
  /** Whether to center the spinner in its container */
  centered?: boolean;
  /** Additional CSS classes for styling */
  className?: string;
  /** Current stage number (0-based) for progress indication */
  currentStage?: number;
  /** Total number of stages for progress indication */
  totalStages?: number;
  /** Whether to show progress dots */
  showProgress?: boolean;
}

/**
 * Reusable loading spinner component with optional message
 *
 * Provides a consistent loading experience across the application with
 * customizable size, message, and positioning options.
 *
 * @component
 * @param {LoadingSpinnerProps} props - The component props
 * @returns {JSX.Element} Loading spinner with optional message
 *
 * @example
 * ```tsx
 * // Basic loading spinner
 * <LoadingSpinner />
 *
 * // Large spinner with message
 * <LoadingSpinner size="large" message="Loading dashboard..." />
 *
 * // Centered spinner with custom styling
 * <LoadingSpinner
 *   centered
 *   message="Preparing editor..."
 *   className="custom-loading"
 * />
 * ```
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'large',
  message,
  centered = true,
  className = '',
  currentStage = 0,
  totalStages = 0,
  showProgress = false,
}) => {
  const containerClasses = [
    'loading-spinner-container',
    centered ? 'loading-spinner-centered' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const progressPercentage = totalStages > 0 ? ((currentStage + 1) / totalStages) * 100 : 0;

  return (
    <div className={containerClasses}>
      <Spinner size={size} />
      {message && <div className='loading-spinner-message'>{message}</div>}
      {showProgress && totalStages > 0 && (
        <div className='loading-spinner-progress'>
          <div className='loading-spinner-progress-bar'>
            <div
              className='loading-spinner-progress-fill'
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className='loading-spinner-progress-text'>
            {currentStage + 1} of {totalStages}
          </div>
        </div>
      )}
    </div>
  );
};
