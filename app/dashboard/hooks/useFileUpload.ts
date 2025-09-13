import { useCallback, useState } from 'react';
import {
  clearUploadedJsonFromStorage,
  saveUploadedJsonToStorage,
} from '../../utils/localStorage.utils';
import { GENERIC_UPLOAD_FAILED_MESSAGE } from '../constants/dashboard.constants';
import type { FileUploadState } from '../types/dashboard.types';
import { processFile } from '../utils/dashboard.utils';

/**
 * Custom hook for managing file upload state and operations
 *
 * Provides comprehensive file upload management including:
 * - Upload state tracking (loading, error, success states)
 * - File processing with validation and error handling
 * - Local storage integration for persistence
 * - Automatic cleanup and error clearing
 * - Promise-based upload with async/await support
 *
 * The hook handles the complete upload lifecycle from file selection
 * through processing, validation, storage, and state management.
 *
 * @hook
 * @returns {Object} File upload state and control functions
 * @returns {UploadedFile | null} returns.file - Currently uploaded file or null
 * @returns {boolean} returns.isUploading - Whether an upload is in progress
 * @returns {string | null} returns.error - Current error message or null
 * @returns {Function} returns.uploadFile - Async function to upload a file
 * @returns {Function} returns.clearFile - Function to clear current file and storage
 * @returns {Function} returns.clearError - Function to clear current error state
 *
 * @example
 * ```tsx
 * function UploadComponent() {
 *   const {
 *     file,
 *     isUploading,
 *     error,
 *     uploadFile,
 *     clearFile,
 *     clearError
 *   } = useFileUpload();
 *
 *   const handleUpload = async (selectedFile: File) => {
 *     try {
 *       await uploadFile(selectedFile);
 *       console.debug('Upload successful!');
 *     } catch (err) {
 *       console.error('Upload failed:', err);
 *     }
 *   };
 *
 *   return (
 *     <div>
 *       {file && <div>Uploaded: {file.name}</div>}
 *       {error && <div>Error: {error}</div>}
 *       {isUploading && <div>Uploading...</div>}
 *     </div>
 *   );
 * }
 * ```
 */
export const useFileUpload = () => {
  const [state, setState] = useState<FileUploadState>({
    file: null,
    isUploading: false,
    error: null,
  });

  /**
   * Uploads a file with validation and processing
   * @param {File} file - The file to upload
   * @returns {Promise<void>} Promise that resolves when upload is complete
   */
  const uploadFile = useCallback(async (file: File): Promise<void> => {
    setState(prev => ({ ...prev, isUploading: true, error: null }));

    const result = await processFile(file);

    if (result.success && result.uploadedFile) {
      saveUploadedJsonToStorage(result.uploadedFile);

      setState({
        file: result.uploadedFile,
        isUploading: false,
        error: null,
      });
    } else {
      setState(prev => ({
        ...prev,
        isUploading: false,
        error: result.error || GENERIC_UPLOAD_FAILED_MESSAGE,
      }));
    }
  }, []);

  /**
   * Clears the current file and resets state
   */
  const clearFile = useCallback(() => {
    clearUploadedJsonFromStorage();

    setState({
      file: null,
      isUploading: false,
      error: null,
    });
  }, []);

  /**
   * Clears the current error state
   */
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    uploadFile,
    clearFile,
    clearError,
  };
};
