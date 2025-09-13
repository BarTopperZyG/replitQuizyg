/**
 * Theme styling types
 */
export interface ThemeStyles {
  /** Primary brand color */
  primaryColor?: string;
  /** Secondary/accent color */
  secondaryColor?: string;
  /** Main text color */
  textColor?: string;
  /** Background color */
  backgroundColor?: string;
  /** Default font family */
  fontFamily?: string;
  /** Base font size */
  fontSize?: string;
  /** Font weight */
  fontWeight?: string;
  /** Border radius */
  borderRadius?: string;
  /** Base spacing unit */
  spacing?: string;
  /** Box shadow */
  shadow?: string;
  /** Unit type (px, %) */
  unit?: 'px' | '%';
}
