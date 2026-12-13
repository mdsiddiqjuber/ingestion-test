import { collapseSpaces } from "./normalize";

export function toTitleCase(value: string): string {
  return collapseSpaces(value)
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function toCamelCase(value: string): string {
  const words = collapseSpaces(value).toLowerCase().split(" ");
  return words
    .map((word, index) => index === 0
      ? word
      : word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}
