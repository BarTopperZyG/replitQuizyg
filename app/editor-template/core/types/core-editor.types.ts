import {
  BaseBorderStyles,
  BaseSpacingStyles,
  BaseStateStyles,
  BaseTypographyStyles,
} from '~/editor-template/fields/shared/types/base-styles.types';
import type { QuestionFieldStyles } from '../../fields/questions/types/question-styles.types';
import {
  RESIZE_HANDLE_EAST,
  RESIZE_HANDLE_NORTH,
  RESIZE_HANDLE_NORTHEAST,
  RESIZE_HANDLE_NORTHWEST,
  RESIZE_HANDLE_SOUTH,
  RESIZE_HANDLE_SOUTHEAST,
  RESIZE_HANDLE_SOUTHWEST,
  RESIZE_HANDLE_WEST,
} from '../../layout/constants/container.constants';

export const QUIZ_CONTAINER_QUESTION = 'question';
export const QUIZ_CONTAINER_ANSWER = 'answer';
export const QUIZ_CONTAINER_RESULT = 'result';
export const QUIZ_CONTAINER_NAVIGATION = 'navigation';
export const QUIZ_CONTAINER_PROGRESS = 'progress';

/**
 * Quiz container type enumeration
 * @enum QuizContainerType
 */
export enum QuizContainerType {
  /** Question display container */
  QUESTION = QUIZ_CONTAINER_QUESTION,
  /** Answer input/selection container */
  ANSWER = QUIZ_CONTAINER_ANSWER,
  /** Result/score display container */
  RESULT = QUIZ_CONTAINER_RESULT,
  /** Navigation controls container */
  NAVIGATION = QUIZ_CONTAINER_NAVIGATION,
  /** Progress indicator container */
  PROGRESS = QUIZ_CONTAINER_PROGRESS,
}

/**
 * Resize handle direction type for container resizing
 * @typedef ResizeHandle
 */
export type ResizeHandle =
  | typeof RESIZE_HANDLE_NORTHWEST
  | typeof RESIZE_HANDLE_NORTHEAST
  | typeof RESIZE_HANDLE_SOUTHWEST
  | typeof RESIZE_HANDLE_SOUTHEAST
  | typeof RESIZE_HANDLE_NORTH
  | typeof RESIZE_HANDLE_SOUTH
  | typeof RESIZE_HANDLE_EAST
  | typeof RESIZE_HANDLE_WEST;

/**
 * Container position coordinates and layering
 * @interface Position
 */
export interface Position {
  /** Horizontal position in pixels */
  x: number;
  /** Vertical position in pixels */
  y: number;
  /** Optional stacking order (higher values appear on top) */
  zIndex?: number;
}

/**
 * Container dimensions with optional units
 * @interface Size
 */
export interface Size {
  /** Container width */
  width: number;
  /** Container height */
  height: number;
  /** Unit for width measurement (px, %, em, etc.) */
  widthUnit?: string;
  /** Unit for height measurement (px, %, em, etc.) */
  heightUnit?: string;
}

/**
 * Complete quiz container definition
 * @interface QuizContainer
 */
export interface QuizContainer {
  /** Unique container identifier */
  id: string;
  /** Container type classification */
  type: QuizContainerType;
  /** Container position and layering */
  position: Position;
  /** Container dimensions */
  size: Size;
  /** Additional container-specific properties */
  properties: Record<string, unknown>;
  /** Type of field assigned to this container (for lookup in fieldAssignments array) */
  assignedFieldType?: string;
  /** JSON field assigned to this container with styling */
  assignedField?: ContainerField;
}

/**
 * Complete editor state including all containers and selections
 * @interface EditorState
 */
export interface EditorState {
  /** All containers in the editor */
  containers: QuizContainer[];
  /** Currently selected container ID */
  selectedContainerId: string | null;
  /** Whether a drag operation is in progress */
  isDragging: boolean;
  /** Current template identifier if any */
  currentTemplateId: string | null;
}

/**
 * Props for the main editor component
 * @interface EditorProps
 */
export interface EditorProps {
  /** Optional quiz identifier for loading existing quiz */
  quizId?: string;
  /** Callback when containers are saved */
  onSave?: (containers: QuizContainer[]) => void;
}

/**
 * Option for select dropdown components
 * @interface SelectOption
 */
export interface SelectOption {
  /** Display text for the option */
  label: string;
  /** Value associated with the option */
  value: string;
}

/**
 * Extended position properties with units
 * @interface PositionProperties
 */
export interface PositionProperties {
  /** Horizontal position value */
  x: number;
  /** Vertical position value */
  y: number;
  /** Stacking order value */
  zIndex: number;
  /** Unit for horizontal position */
  xUnit: string;
  /** Unit for vertical position */
  yUnit: string;
}

/**
 * Extended size properties with units
 * @interface SizeProperties
 */
export interface SizeProperties {
  /** Width value */
  width: number;
  /** Height value */
  height: number;
  /** Unit for width measurement */
  widthUnit: string;
  /** Unit for height measurement */
  heightUnit: string;
}

/**
 * Text field styling properties
 * Now extends base interfaces to eliminate duplication
 * @interface TextFieldStyles
 */
export interface TextFieldStyles
  extends BaseTypographyStyles,
    BaseSpacingStyles,
    BaseBorderStyles,
    BaseStateStyles {
  // All typography, spacing, border, and state properties are inherited
  // Add text-specific properties here if needed in the future
}

/**
 * Progress bar styling properties
 * @interface ProgressBarStyles
 */
export interface ProgressBarStyles
  extends BaseTypographyStyles,
    BaseSpacingStyles,
    BaseBorderStyles,
    BaseStateStyles {
  // Progress bar colors
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;

  // Label styling
  labelFontFamily?: string;
  labelFontSize?: number;
  labelFontWeight?: number | string;
  labelColor?: string;
  labelPosition?: 'top' | 'bottom' | 'inside' | 'none';

  // Progress bar appearance
  height?: number;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;

  // Animation and effects
  animated?: boolean;
  animationSpeed?: number; // in seconds
  showPercentage?: boolean;
  percentageFontSize?: number;
  percentageColor?: string;
  percentagePosition?: 'center' | 'right' | 'left';
  percentageFontFamily?: string;
  percentageFontWeight?: number | string;
  percentageFontStyle?: 'normal' | 'italic';
  percentageTextShadow?: string;

  // Visual effects
  boxShadow?: string;
  gradient?: boolean;
  gradientDirection?: 'horizontal' | 'vertical' | 'diagonal';
  opacity?: number;

  // Container styling
  containerBackgroundColor?: string;
  containerPadding?: number;
  containerBorderRadius?: number;
}

/**
 * Common cursor type for interactive elements
 */
export type CursorType = 'pointer' | 'default' | 'not-allowed' | 'zoom-in' | 'zoom-out';

/**
 * Common border style type for all elements
 */
export type BorderStyleType = 'solid' | 'dashed' | 'dotted' | 'none';

/**
 * Common text align type for all text elements
 */
export type TextAlignType = 'left' | 'center' | 'right' | 'justify';

/**
 * Button styling properties
 * @interface ButtonStyles
 */
export interface ButtonStyles
  extends BaseTypographyStyles,
    BaseSpacingStyles,
    BaseBorderStyles,
    BaseStateStyles {
  // Colors
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  hoverBackgroundColor?: string;
  hoverTextColor?: string;
  hoverBorderColor?: string;

  // Typography
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontStyle?: 'normal' | 'italic';
  textAlign?: TextAlignType;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  letterSpacing?: number;

  // Dimensions
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;

  // Border & Shape
  borderRadius?: number;
  borderWidth?: number;
  borderStyle?: BorderStyleType;

  // Spacing
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;

  // Effects
  boxShadow?: string;
  textShadow?: string;
  opacity?: number;
  cursor?: CursorType;

  // Interaction
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
}

/**
 * Logo/Image styling properties
 * @interface LogoStyles
 */
export interface LogoStyles {
  // Dimensions
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;

  // Positioning
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  objectPosition?: string;

  // Border & Shape
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: BorderStyleType;

  // Effects
  opacity?: number;
  filter?: string;
  boxShadow?: string;
  transform?: string;

  // Background
  backgroundColor?: string;

  // Spacing
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;

  // Interaction
  cursor?: CursorType;

  // Alt text styling
  altTextColor?: string;
  altTextSize?: number;
  altTextWeight?: number | string;
}

/**
 * Input field styling properties
 * @interface InputStyles
 */
export interface InputStyles {
  // Colors
  backgroundColor?: string;
  textColor?: string;
  borderColor?: string;
  focusBorderColor?: string;
  focusBackgroundColor?: string;
  placeholderColor?: string;

  // Typography
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number | string;
  fontStyle?: 'normal' | 'italic';
  textAlign?: TextAlignType;
  letterSpacing?: number;

  // Dimensions
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;

  // Border & Shape
  borderRadius?: number;
  borderWidth?: number;
  borderStyle?: BorderStyleType;

  // Spacing
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;

  // Effects
  boxShadow?: string;
  focusBoxShadow?: string;
  opacity?: number;

  // States
  disabled?: boolean;
  readonly?: boolean;

  // Validation styling
  errorBorderColor?: string;
  errorBackgroundColor?: string;
  successBorderColor?: string;
  successBackgroundColor?: string;
}

/**
 * Combined styles interface for all field types
 * @interface FieldStyles
 */
export interface FieldStyles
  extends TextFieldStyles,
    ProgressBarStyles,
    ButtonStyles,
    LogoStyles,
    InputStyles {
  /** Optional container background color */
  backgroundColor?: string;
  /** Question field styling properties */
  questionStyles?: QuestionFieldStyles;
}

/**
 * Assignment of JSON field to a container
 * @interface JsonFieldAssignment
 */
export interface JsonFieldAssignment {
  /** Path to the field in the JSON structure */
  fieldPath: string;
  /** Current value of the field */
  fieldValue: unknown;
  /** Target container for this field */
  containerId: string;
  /** Styling properties for text fields */
  fieldStyles?: TextFieldStyles;
  /** Styling properties for progress bar fields */
  progressBarStyles?: ProgressBarStyles;
  /** Styling properties for button fields */
  buttonStyles?: ButtonStyles;
  /** Styling properties for logo/image fields */
  logoStyles?: LogoStyles;
  /** Styling properties for input fields */
  inputStyles?: InputStyles;
  /** Styling properties for question fields */
  questionStyles?: QuestionFieldStyles;
}

/**
 * JSON field representation for editor use
 * @interface JsonField
 */
export interface JsonField {
  /** Field path in dot notation */
  path: string;
  /** Current field value */
  value: unknown;
  /** Human-readable field name */
  displayName: string;
}

/**
 * Container field with embedded styling properties
 * @interface ContainerField
 */
export interface ContainerField {
  /** Field path in dot notation */
  path: string;
  /** Current field value */
  value: unknown;
  /** Human-readable field name */
  displayName: string;
  /** Styling properties for text fields */
  fieldStyles?: TextFieldStyles;
  /** Styling properties for progress bar fields */
  progressBarStyles?: ProgressBarStyles;
  /** Styling properties for button fields */
  buttonStyles?: ButtonStyles;
  /** Styling properties for logo/image fields */
  logoStyles?: LogoStyles;
  /** Styling properties for input fields */
  inputStyles?: InputStyles;
  /** Styling properties for question fields */
  questionStyles?: QuestionFieldStyles;
}

/**
 * Button component content definition
 * @interface ButtonContent
 */
export interface ButtonContent {
  /** Button component type */
  type: string;
  /** Button display text */
  text: string;
  /** CSS class for styling */
  className: string;
}

/**
 * Responsive button styling properties
 * @interface ResponsiveButtonStyles
 */
export interface ResponsiveButtonStyles {
  /** Button width */
  width: string;
  /** Button height */
  height: string;
  /** Minimum button width */
  minWidth: string;
  /** Minimum button height */
  minHeight: string;
  /** Button font size */
  fontSize: string;
}

/**
 * Logo/media component content definition
 * @interface LogoContent
 */
export interface LogoContent {
  /** Logo component type */
  type: string;
  /** Media URL (image or video) */
  url: string;
  /** Alternative text for accessibility */
  alt: string;
  /** Whether the media is a video */
  isVideo: boolean;
  /** Whether the media is an image */
  isImage: boolean;
}

/**
 * Progress bar component content definition
 * @interface ProgressBarContent
 */
export interface ProgressBarContent {
  /** Progress bar component type */
  type: string;
  /** Progress percentage (0-100) */
  percentage: number;
  /** Progress bar label text */
  label: string;
  /** Whether to display the percentage value */
  showPercentage: boolean;
  /** Whether to animate the progress */
  animated: boolean;
  /** Progress bar color theme */
  color: string;
}

/**
 * Progress bar color themes
 * @enum ProgressBarColor
 */
export enum ProgressBarColor {
  /** Primary brand color */
  PRIMARY = 'primary',
  /** Success/completion color */
  SUCCESS = 'success',
  /** Warning/caution color */
  WARNING = 'warning',
  /** Error/danger color */
  ERROR = 'error',
}

/**
 * Progress bar size variants
 * @enum ProgressBarSize
 */
export enum ProgressBarSize {
  /** Small progress bar */
  SMALL = 'small',
  /** Medium progress bar */
  MEDIUM = 'medium',
  /** Large progress bar */
  LARGE = 'large',
}

/**
 * Button styling variants
 * @enum ButtonVariant
 */
export enum ButtonVariant {
  /** Primary action button */
  PRIMARY = 'primary',
  /** Secondary action button */
  SECONDARY = 'secondary',
  /** Tertiary/subtle action button */
  TERTIARY = 'tertiary',
}

/**
 * Media rendering methods
 * @enum MediaRenderMethod
 */
export enum MediaRenderMethod {
  /** Show placeholder instead of media */
  PLACEHOLDER = 'placeholder',
  /** Render as video element */
  VIDEO = 'video',
  /** Render as image element */
  IMAGE = 'image',
}

/**
 * Media content types
 * @enum MediaType
 */
export enum MediaType {
  /** Logo/branding media */
  LOGO = 'logo',
  /** Custom user media */
  CUSTOM = 'custom',
}

/**
 * Progress bar component types
 * @enum ProgressBarType
 */
export enum ProgressBarType {
  /** Standard progress bar */
  PROGRESS_BAR = 'progress-bar',
  /** Percentage-only display */
  PROGRESS_PERCENTAGE = 'progress-percentage',
  /** Custom progress implementation */
  CUSTOM = 'custom',
}

/**
 * Component size variants for responsive design
 * @enum ComponentSize
 */
export enum ComponentSize {
  /** Small component size */
  SMALL = 'small',
  /** Medium component size */
  MEDIUM = 'medium',
  /** Large component size */
  LARGE = 'large',
}

/**
 * Complete progress bar configuration
 * @interface ProgressBarProperties
 */
export interface ProgressBarProperties {
  /** Progress value (0-100) */
  percentage: number;
  /** Display label */
  label: string;
  /** Color theme */
  color: ProgressBarColor;
  /** Size variant */
  size: ProgressBarSize;
  /** Whether to show percentage text */
  showPercentage: boolean;
  /** Whether to animate progress changes */
  animated: boolean;
}
