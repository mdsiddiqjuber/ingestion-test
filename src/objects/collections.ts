export function countBy<T>(values: T[], keyOf: (value: T) => string): { [key: string]: number } {
  const counts: { [key: string]: number } = {};
  values.forEach((value) => {
    const key = keyOf(value);
    counts[key] = (counts[key] || 0) + 1;
  });
  return counts;
}

export function groupBy<T>(values: T[], keyOf: (value: T) => string): { [key: string]: T[] } {
  const groups: { [key: string]: T[] } = {};
  values.forEach((value) => {
    const key = keyOf(value);
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(value);
  });
  return groups;
}
