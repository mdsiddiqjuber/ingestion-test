import { normalizeText } from "./normalize";

export function includesIgnoreCase(text: string, query: string): boolean {
  return normalizeText(text).includes(normalizeText(query));
}

export function countOccurrences(text: string, query: string): number {
  if (query.length === 0) {
    return 0;
  }

  return text.split(query).length - 1;
}
