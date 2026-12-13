import { normalizeText } from "./normalize";

export function isPalindrome(value: string): boolean {
  const normalized = normalizeText(value).replace(/[^a-z0-9]/g, "");
  return normalized === normalized.split("").reverse().join("");
}

export function hasBasicEmailShape(value: string): boolean {
  const separator = value.indexOf("@");
  return separator > 0 && value.indexOf(".", separator) > separator + 1;
}
