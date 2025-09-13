/**
 * Editor Template Module - Organized Structure
 *
 * A comprehensive editor system with domain-driven architecture:
 * - Core: Essential editor components, contexts, hooks
 * - Fields: Field-specific renderers and stylers by type
 * - Layout: Container and layout management
 * - Registry: Field type registration system
 * - Theme: Theme management system
 * - Utils: Global utilities for export/import
 */

// Core editor functionality
export * from './core';

// Field types and components
export * from './fields';

// Layout and container system
export * from './layout';

// Registry system for field management
export * from './registry';

// Theme management
export * from './theme';

// Global utilities
export * from './utils';
