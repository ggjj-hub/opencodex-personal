import { describe, expect, test } from "bun:test";
import { pulseDays, pulseModels } from "../src/usage-pulse-data";

describe("usage pulse measurements", () => {
  test("fills seven calendar days over a month boundary without shifting known values", () => {
    const days = pulseDays([{ date: "2026-08-31", requests: 3, totalTokens: 21 }], "7d", new Date(2026, 8, 2, 15));
    expect(days).toHaveLength(7);
    expect(days[0].date).toBe("2026-08-27");
    expect(days.at(-1)?.date).toBe("2026-09-02");
    expect(days.reduce((sum, d) => sum + d.totalTokens, 0)).toBe(21);
    expect(days.find(d => d.date === "2026-08-31")?.requests).toBe(3);
  });
  test("today has only one day and excludes old values", () => {
    expect(pulseDays([{ date: "2026-08-31", requests: 3, totalTokens: 21 }], "today", new Date(2026, 8, 2)))
      .toEqual([{ date: "2026-09-02", requests: 0, totalTokens: 0 }]);
  });
  test("model shares retain the complete total in Other without mutating source rows", () => {
    const models = Array.from({ length: 6 }, (_, i) => ({ provider: "xai", model: `model-${i}`, totalTokens: i * 100 }));
    const result = pulseModels(models);
    expect(result.total).toBe(1500);
    expect(result.other).toBe(100);
    expect(result.top.reduce((sum, m) => sum + m.totalTokens, 0) + result.other).toBe(result.total);
    expect(models[0].totalTokens).toBe(0);
    expect(pulseModels([])).toEqual({ total: 0, top: [], other: 0 });
  });
});
