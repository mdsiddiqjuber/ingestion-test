import { clampNumber } from "../math/rounding";

export function sumNumbers(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function clampNumbers(values: number[], minimum: number, maximum: number): number[] {
  return values.map((value) => clampNumber(value, minimum, maximum));
}
