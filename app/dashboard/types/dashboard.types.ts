/**
 * Props for the Dashboard component
 * @interface DashboardProps
 */
export interface DashboardProps {
  /** Optional CSS class name for custom styling */
  className?: string;
}

/**
 * Uploaded file data structure
 * @interface UploadedFile
 */
export interface UploadedFile {
  /** Original filename */
  name: string;
  /** File size in bytes */
  size: number;
  /** MIME type of the file */
  type: string;
  /** File content as parsed JSON object */
  content: unknown;
  /** Last modification timestamp */
  lastModified: number;
}

/**
 * State for file upload operations
 * @interface FileUploadState
 */
export interface FileUploadState {
  /** Currently uploaded file or null */
  file: UploadedFile | null;
  /** Whether an upload is in progress */
  isUploading: boolean;
  /** Current error message if any */
  error: string | null;
}

/**
 * Props for the FileUploader component
 * @interface FileUploaderProps
 */
export interface FileUploaderProps {
  /** Callback function when files are selected or dropped */
  onFileUpload: (files: FileList) => void;
  /** Error handling callback */
  onError: (error: string) => void;
  /** Loading state indicator */
  isLoading?: boolean;
  /** Optional CSS class name */
  className?: string;
}

/**
 * Props for the JsonPreview component
 * @interface JsonPreviewProps
 */
export interface JsonPreviewProps {
  /** The uploaded file to preview */
  file: UploadedFile | null;
  /** Callback to clear the current file */
  onClear: () => void;
  /** Optional CSS class name */
  className?: string;
}

/**
 * File upload error types enumeration
 * @enum FileUploadError
 */
export enum FileUploadError {
  /** File exceeds maximum allowed size */
  FILE_TOO_LARGE = 'FILE_TOO_LARGE',
  /** File contains invalid JSON content */
  INVALID_JSON = 'INVALID_JSON',
  /** General upload failure */
  UPLOAD_FAILED = 'UPLOAD_FAILED',
  /** No file was selected for upload */
  NO_FILE_SELECTED = 'NO_FILE_SELECTED',
}

/**
 * Result of JSON parsing operation
 * @interface ParsedJsonData
 */
export interface ParsedJsonData {
  /** Whether the JSON parsing was successful */
  isValid: boolean;
  /** Parsed JSON data if successful */
  data?: unknown;
  /** Error message if parsing failed */
  error?: string;
}

/**
 * Result of file validation
 * @interface FileValidationResult
 */
export interface FileValidationResult {
  /** Whether the file passes validation */
  isValid: boolean;
  /** Error type if validation failed */
  error?: FileUploadError;
}

/**
 * Result of complete file processing operation
 * @interface FileProcessingResult
 */
export interface FileProcessingResult {
  /** Whether the processing was successful */
  success: boolean;
  /** Processed file data if successful */
  uploadedFile?: UploadedFile;
  /** Error message if processing failed */
  error?: string;
}

/**
 * Props for the AddTemplateModal component
 * @interface AddTemplateModalProps
 */
export interface AddTemplateModalProps {
  /** Callback function when creating a new template */
  onCreateTemplate: (title: string, brand: string, isMultiPage: boolean) => void;
  /** Callback function when closing the modal */
  onClose: () => void;
}
