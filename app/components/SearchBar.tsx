/**
 * SearchBar component using Shopify Polaris TextField
 * Provides a consistent search interface across the application
 *
 * @example
 * <SearchBar
 *   value={searchQuery}
 *   onChange={setSearchQuery}
 *   placeholder="Search items..."
 *   onSearch={handleSearch}
 * />
 */

import React from 'react';
import { Button } from './Button';
import { Icon } from './Icon';
import { TextField } from './TextField';

export interface SearchBarProps {
  /** Current search value */
  value: string;
  /** Callback when search value changes */
  onChange: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Callback when search button is clicked */
  onSearch?: () => void;
  /** Callback when clear button is clicked */
  onClear?: () => void;
  /** Whether search button is disabled */
  searchDisabled?: boolean;
  /** Custom className */
  className?: string;
  /** Show search button */
  showSearchButton?: boolean;
  /** Show clear button */
  showClearButton?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  onSearch,
  onClear,
  searchDisabled = false,
  showSearchButton = true,
  showClearButton = true,
}) => {
  const handleClear = () => {
    onChange('');
    onClear?.();
  };

  const handleSearchClick = () => {
    onSearch?.();
  };

  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', width: '100%' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <TextField
          label=''
          labelHidden
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          prefix={<Icon source='search' />}
          clearButton={showClearButton}
          onClearButtonClick={handleClear}
          autoComplete='off'
        />
      </div>
      {showSearchButton && (
        <Button onClick={handleSearchClick} disabled={searchDisabled}>
          Search
        </Button>
      )}
    </div>
  );
};
