/**
 * Responsive sizing utilities for field components
 * Provides consistent sizing logic across all field types
 */

import {
  FONT_SIZE_BREAKPOINTS,
  RESPONSIVE_BREAKPOINTS,
} from '../constants/responsive-breakpoints.constants';

/**
 * Calculates responsive font size based on container dimensions
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @param fieldType - Type of field for specific sizing rules
 * @returns Calculated font size in pixels
 */
export function calculateResponsiveFontSize(
  containerWidth: number,
  containerHeight: number,
  fieldType: 'text' | 'button' | 'input' | 'progress' = 'text'
): number {
  const minDimension = Math.min(containerWidth, containerHeight);
  const breakpoints = FONT_SIZE_BREAKPOINTS[fieldType];

  for (const [dimension, fontSize] of breakpoints) {
    if (minDimension < dimension) {
      return fontSize;
    }
  }

  return breakpoints[breakpoints.length - 1][1];
}

/**
 * Determines responsive breakpoint category based on container dimensions
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @returns Breakpoint category
 */
export function getResponsiveBreakpoint(
  containerWidth: number,
  containerHeight: number
): 'xs' | 'sm' | 'md' | 'lg' | 'xl' {
  const area = containerWidth * containerHeight;

  if (area < RESPONSIVE_BREAKPOINTS.SM) return 'xs';
  if (area < RESPONSIVE_BREAKPOINTS.MD) return 'sm';
  if (area < RESPONSIVE_BREAKPOINTS.LG) return 'md';
  if (area < RESPONSIVE_BREAKPOINTS.XL) return 'lg';
  return 'xl';
}

/**
 * Calculates responsive padding based on container size
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @param baseMultiplier - Base multiplier for padding calculation (default: 0.05)
 * @returns Calculated padding in pixels
 */
export function calculateResponsivePadding(
  containerWidth: number,
  containerHeight: number,
  baseMultiplier: number = 0.05
): number {
  const minDimension = Math.min(containerWidth, containerHeight);
  return Math.max(4, Math.round(minDimension * baseMultiplier));
}

/**
 * Calculates responsive border radius based on container size
 * @param containerWidth - Container width in pixels
 * @param containerHeight - Container height in pixels
 * @param maxRadius - Maximum border radius in pixels (default: 8)
 * @returns Calculated border radius in pixels
 */
export function calculateResponsiveBorderRadius(
  containerWidth: number,
  containerHeight: number,
  maxRadius: number = 8
): number {
  const minDimension = Math.min(containerWidth, containerHeight);
  const radius = Math.round(minDimension * 0.02);
  return Math.min(radius, maxRadius);
}
