export type PulseRange = "today" | "7d" | "30d";
export interface PulseDay { date: string; requests: number; totalTokens: number }
export interface PulseModel { provider: string; model: string; totalTokens: number }
export interface PulseData {
  generatedAt: number;
  summary: { requests: number; totalTokens: number; inputTokens: number; outputTokens: number;
    reportedRequests: number; estimatedRequests: number; measuredRequests: number; coverageRatio: number };
  days: PulseDay[];
  models: PulseModel[];
  historyTruncated?: boolean;
  entriesTruncated?: boolean;
}

// Match the server's local calendar, including DST boundaries. Missing buckets
// mean no recorded activity; they do not imply upstream usage was fully reported.
export function pulseDays(days: PulseDay[], range: PulseRange, now: Date): PulseDay[] {
  const count = range === "today" ? 1 : range === "7d" ? 7 : 30;
  const date = new Date(now);
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - count + 1);
  const rows = new Map(days.map(d => [d.date, d]));
  return Array.from({ length: count }, () => {
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    const row = rows.get(key) ?? { date: key, requests: 0, totalTokens: 0 };
    date.setDate(date.getDate() + 1);
    return row;
  });
}

export function pulseModels(models: PulseModel[]) {
  const sorted = models.filter(m => m.totalTokens > 0).toSorted((a, b) => b.totalTokens - a.totalTokens);
  const total = sorted.reduce((sum, m) => sum + m.totalTokens, 0);
  return { total, top: sorted.slice(0, 4), other: sorted.slice(4).reduce((sum, m) => sum + m.totalTokens, 0) };
}
