import { average } from "../math/statistics";
import { formatDecimal, formatCount } from "./formatting";

export function formatSummary(
  record: { label: string; count: number },
  mean: number,
): string {
  return formatCount(record.label, record.count) +
    " (average " + formatDecimal(mean, 2) + ")";
}

export function averageLabel(label: string, values: number[]): string {
  return label + ": " + formatDecimal(average(values), 2);
}
