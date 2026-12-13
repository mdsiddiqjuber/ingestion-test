export function createSummaryRecord(label: string, count: number): { label: string; count: number } {
  return { label, count };
}

export function pickFields<T extends object, K extends keyof T>(
  value: T,
  fields: K[],
): Pick<T, K> {
  const result = {} as Pick<T, K>;
  fields.forEach((field) => {
    result[field] = value[field];
  });
  return result;
}
