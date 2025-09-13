/**
 * Color conversion utilities for editor components
 * Handles conversions between hex and HSB (Hue, Saturation, Brightness) formats
 * for use with Shopify Polaris ColorPicker
 */

export interface HSBColor {
  hue: number;
  saturation: number;
  brightness: number;
}

/**
 * Convert hex color to HSB format
 * @param hex - Hex color string (e.g., "#ff0000")
 * @returns HSB color object
 */
export const hexToHsb = (hex: string): HSBColor => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { hue: 0, saturation: 0, brightness: 0 };

  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;

  const brightness = max;
  const saturation = max === 0 ? 0 : diff / max;

  let hue = 0;
  if (diff !== 0) {
    switch (max) {
      case r:
        hue = ((g - b) / diff) % 6;
        break;
      case g:
        hue = (b - r) / diff + 2;
        break;
      case b:
        hue = (r - g) / diff + 4;
        break;
    }
  }
  hue = Math.round(hue * 60);
  if (hue < 0) hue += 360;

  return {
    hue,
    saturation: Math.round(saturation * 100) / 100,
    brightness: Math.round(brightness * 100) / 100,
  };
};

/**
 * Convert HSB color to hex format
 * @param hue - Hue value (0-360)
 * @param saturation - Saturation value (0-1)
 * @param brightness - Brightness value (0-1)
 * @returns Hex color string
 */
export const hsbToHex = (hue: number, saturation: number, brightness: number): string => {
  const c = brightness * saturation;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = brightness - c;

  let r = 0,
    g = 0,
    b = 0;
  if (0 <= hue && hue < 60) {
    r = c;
    g = x;
    b = 0;
  } else if (60 <= hue && hue < 120) {
    r = x;
    g = c;
    b = 0;
  } else if (120 <= hue && hue < 180) {
    r = 0;
    g = c;
    b = x;
  } else if (180 <= hue && hue < 240) {
    r = 0;
    g = x;
    b = c;
  } else if (240 <= hue && hue < 300) {
    r = x;
    g = 0;
    b = c;
  } else if (300 <= hue && hue < 360) {
    r = c;
    g = 0;
    b = x;
  }

  const toHex = (n: number) => {
    const hex = Math.round((n + m) * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * Convert HSB object to hex string
 * @param color - HSB color object
 * @returns Hex color string
 */
export const hsbObjectToHex = (color: HSBColor): string => {
  return hsbToHex(color.hue, color.saturation, color.brightness);
};
