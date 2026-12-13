export function uniqueValues<T>(values: T[]): T[] {
  return values.filter((value, index) => values.indexOf(value) === index);
}

export function intersection<T>(left: T[], right: T[]): T[] {
  return uniqueValues(left.filter((value) => right.indexOf(value) >= 0));
}
