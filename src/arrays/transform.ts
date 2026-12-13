import { sumNumbers } from "./numbers";

export function appendValue<T>(values: T[], value: T): T[] {
  return values.concat([value]);
}

export function runningTotal(values: number[]): number[] {
  let total = 0;
  return values.map((value) => {
    total += value;
    return total;
  });
}

export function hasPositiveTotal(values: number[]): boolean {
  return sumNumbers(values) > 0;
}
