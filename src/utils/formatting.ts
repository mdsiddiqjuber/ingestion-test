import { formatLabel } from "../strings/format";
import { roundTo } from "../math/rounding";

export function formatCount(label: string, count: number): string {
  return formatLabel(label) + ": " + count;
}

export function formatDecimal(value: number, places: number): string {
  return roundTo(value, places).toFixed(places);
}
