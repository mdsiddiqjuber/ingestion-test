export function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

export function collapseSpaces(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}
