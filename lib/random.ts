/**
 * Random number between min (inclusive) and max (inclusive)
 * Handles edge case when max < min
 */
export function randomRange(min: number, max: number): number {
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

/**
 * Constrain value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Return true with given probability (0-1)
 */
export function randomChance(probability: number): boolean {
  return Math.random() < probability;
}

export interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Calculate safe viewport bounds for positioning a button
 * Ensures the full button stays within the viewport with padding
 * Handles small viewports where max could be less than min
 */
export function calculateSafeBounds(
  width: number,
  height: number,
  buttonSize: number,
  padding: number = 16
): Bounds {
  const minX = padding;
  const maxX = Math.max(minX, width - buttonSize - padding);
  const minY = padding;
  const maxY = Math.max(minY, height - buttonSize - padding);
  return { minX, maxX, minY, maxY };
}
