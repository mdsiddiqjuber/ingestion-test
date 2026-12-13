export function withDefault<T>(value: T | null | undefined, fallback: T): T {
  return value === null || value === undefined ? fallback : value;
}

export function removeUndefinedFields<T extends object>(value: T): Partial<T> {
  const result: Partial<T> = {};
  Object.keys(value).forEach((key) => {
    const field = key as keyof T;
    if (value[field] !== undefined) {
      result[field] = value[field];
    }
  });
  return result;
}
