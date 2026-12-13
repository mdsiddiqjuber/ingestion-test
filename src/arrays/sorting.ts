export function sortNumbers(values: number[]): number[] {
  return values.slice().sort((left, right) => left - right);
}

export function sortStrings(values: string[]): string[] {
  return values.slice().sort((left, right) => left.localeCompare(right));
}
