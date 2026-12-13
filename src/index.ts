import { add, multiply } from "./calculator";
import { uniqueValues } from "./arrays/unique";
import { average } from "./math/statistics";
import { formatLabel } from "./strings/format";
import { createSummaryRecord } from "./objects/records";
import { formatSummary } from "./utils/summary";

export function buildOverview(values: number[], label: string): string {
  const distinctValues = uniqueValues(values);
  const record = createSummaryRecord(formatLabel(label), distinctValues.length);

  return formatSummary(record, average(distinctValues));
}

export function runCalculatorDemo(): void {
  console.log(add(2, 3));
  console.log(multiply(2, 3));
}

runCalculatorDemo();