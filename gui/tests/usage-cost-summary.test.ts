import { describe, expect, test } from "bun:test";
import { usageCostMetrics } from "../src/usage-cost-summary";

describe("cost estimate coverage", () => {
  test("uses priced requests for average and includes unmetered requests in exclusions", () => {
    expect(usageCostMetrics({ estimatedCostUsd: 12, pricedRequests: 6, unpricedRequests: 2, unmeteredRequests: 4 }))
      .toEqual({ amount: 12, priced: 6, excluded: 6, average: 2, coverage: 0.5 });
  });
  test("unknown prices and missing coverage do not look free", () => {
    expect(usageCostMetrics({})).toEqual({ amount: null, priced: null, excluded: null, average: null, coverage: null });
    expect(usageCostMetrics({ estimatedCostUsd: NaN, pricedRequests: -1 }).amount).toBeNull();
  });
  test("zero cost is valid but zero priced requests cannot have an average", () => {
    const result = usageCostMetrics({ estimatedCostUsd: 0, pricedRequests: 0, unpricedRequests: 2, unmeteredRequests: 0 });
    expect(result.amount).toBe(0);
    expect(result.average).toBeNull();
    expect(result.coverage).toBe(0);
  });
});
