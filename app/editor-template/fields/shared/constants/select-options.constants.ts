/**
 * Select Options Constants
 * Contains predefined options for dropdown components
 */

import { SelectOption } from '../../../core/types/core-editor.types';
import { PositionUnit, SizeUnit } from '../../../core/constants/editor-core.constants';

// Position Unit Options (responsive units only)
export const POSITION_UNIT_OPTIONS: SelectOption[] = [
  { label: '% (Percentage)', value: PositionUnit.PERCENT },
  { label: 'rem (Root em)', value: PositionUnit.REM },
  { label: 'vh (Viewport height)', value: PositionUnit.VH },
  { label: 'vw (Viewport width)', value: PositionUnit.VW },
];

// Size Unit Options (responsive units only)
export const SIZE_UNIT_OPTIONS: SelectOption[] = [
  { label: '% (Percentage)', value: SizeUnit.PERCENT },
  { label: 'rem (Root em)', value: SizeUnit.REM },
  { label: 'vh (Viewport height)', value: SizeUnit.VH },
  { label: 'vw (Viewport width)', value: SizeUnit.VW },
];

// Default Unit Values (responsive by default)
export const DEFAULT_POSITION_UNIT = PositionUnit.PERCENT;
export const DEFAULT_SIZE_UNIT = SizeUnit.PERCENT;
