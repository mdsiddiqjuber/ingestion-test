import { collapseSpaces } from "./normalize";

export function formatLabel(value: string): string {
  return collapseSpaces(value)
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function slugify(value: string): string {
  return collapseSpaces(value).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
