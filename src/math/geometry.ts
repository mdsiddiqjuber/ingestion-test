import { clampNumber } from "./rounding";

export function circleArea(radius: number): number {
  const safeRadius = clampNumber(radius, 0, Number.MAX_VALUE);
  return Math.PI * safeRadius * safeRadius;
}

export function rectangleArea(width: number, height: number): number {
  return clampNumber(width, 0, Number.MAX_VALUE) *
    clampNumber(height, 0, Number.MAX_VALUE);
}
