export function shallowEqual(left: object, right: object): boolean {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  return leftKeys.length === rightKeys.length &&
    leftKeys.every((key) => (left as Record<string, unknown>)[key] ===
      (right as Record<string, unknown>)[key]);
}

export function describeKeys(value: object): string {
  return Object.keys(value).sort().join(", ");
}
