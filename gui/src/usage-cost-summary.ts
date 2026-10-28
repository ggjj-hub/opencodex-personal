export interface CostSummary {
  estimatedCostUsd?: number;
  pricedRequests?: number;
  unpricedRequests?: number;
  unmeteredRequests?: number;
}

export function usageCostMetrics(summary: CostSummary) {
  const count = (n: number | undefined) => typeof n === "number" && Number.isFinite(n) && n >= 0 ? n : null;
  const priced = count(summary.pricedRequests);
  const unpriced = count(summary.unpricedRequests);
  const unmetered = count(summary.unmeteredRequests);
  const amount = count(summary.estimatedCostUsd);
  const excluded = unpriced !== null && unmetered !== null ? unpriced + unmetered : null;
  const observed = priced !== null && excluded !== null ? priced + excluded : null;
  return {
    amount,
    priced,
    excluded,
    average: amount !== null && priced !== null && priced > 0 ? amount / priced : null,
    coverage: observed !== null && observed > 0 && priced !== null ? priced / observed : null,
  };
}
