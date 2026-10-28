import { useState, type CSSProperties } from "react";
import { useI18n } from "../i18n/shared";
import { useKeyedClientResource } from "../client-resource";
import { pulseDays, pulseModels, type PulseData, type PulseRange } from "../usage-pulse-data";
import "./usage-pulse.css";

const colors = ["#b5f36b", "#67dfd1", "#9faaff", "#f6bd78", "#778595"];
const compact = (n: number) => new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(n);
const exact = (n: number) => new Intl.NumberFormat().format(n);

export function UsagePulse({ apiBase }: { apiBase: string }) {
  const { t } = useI18n();
  const [range, setRange] = useState<PulseRange>("7d");
  const [metric, setMetric] = useState<"totalTokens" | "requests">("totalTokens");
  const [activeDate, setActiveDate] = useState<string | null>(null);
  const resource = useKeyedClientResource<PulseData>(`usage-pulse:${apiBase}:${range}`, [apiBase, range], async signal => {
    const response = await fetch(`${apiBase}/api/usage?range=${range}&surface=all`, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json() as PulseData;
    if (!data.summary || !Array.isArray(data.days) || !Array.isArray(data.models)) throw new Error("Invalid usage response");
    return data;
  }, { pollMs: 60_000, deadlineMs: 60_000 });
  const data = resource.data;
  const summary = data?.summary;
  const days = data ? pulseDays(data.days, range, new Date(data.generatedAt)) : [];
  const maximum = Math.max(1, ...days.map(d => d[metric]));
  const selected = days.find(d => d.date === activeDate) ?? days.at(-1);
  const models = pulseModels(data?.models ?? []);
  const shares = [...models.top.map(m => ({ label: m.model, provider: m.provider, value: m.totalTokens })),
    ...(models.other ? [{ label: t("pulse.other"), provider: "", value: models.other }] : [])];
  let edge = 0;
  const stops = shares.map((m, i) => {
    const start = edge;
    edge += m.value / models.total * 100;
    return `${colors[i]} ${start}% ${edge}%`;
  });
  const noTokens = !summary?.measuredRequests;
  return <section className="usage-pulse" aria-label={t("pulse.title")} aria-busy={resource.refreshing}>
    <header className="pulse-head">
      <div><div className="pulse-kicker"><span className="pulse-dot" />{t("pulse.kicker")}</div><h3>{t("pulse.title")}</h3></div>
      <div className="pulse-controls" role="group" aria-label={t("pulse.period")}>
        {(["today", "7d", "30d"] as const).map(r => <button type="button" key={r} aria-pressed={r === range} onClick={() => { setRange(r); setActiveDate(null); }}>{r === "today" ? t("pulse.today") : t(`usage.range.${r}`)}</button>)}
      </div>
    </header>
    {!data ? <div className="pulse-empty" role="status">{resource.error ? <>{t("usage.loadError")} <button type="button" onClick={() => resource.refresh()}>{t("common.retry")}</button></> : t("common.loading")}</div> : <>
      {!!resource.error && <p className="pulse-warning" role="status">{t("pulse.stale")}</p>}
      {(data.historyTruncated || data.entriesTruncated) && <p className="pulse-warning">{t("usage.historyTruncated")}</p>}
      <div className="pulse-stats">
        <div className="pulse-primary"><span>{t("usage.card.totalTokens")}</span><strong>{noTokens ? "—" : compact(summary!.totalTokens)}</strong><small>{t("pulse.recorded")}</small></div>
        <div><span>{t("usage.card.requests")}</span><strong>{compact(summary!.requests)}</strong><small>{t("pulse.allProviders")}</small></div>
        <div><span>{t("pulse.inputOutput")}</span><strong className="pulse-split">{noTokens ? "—" : compact(summary!.inputTokens)}<i>/</i>{noTokens ? "—" : compact(summary!.outputTokens)}</strong><small>{t("pulse.tokens")}</small></div>
        <div><span>{t("usage.card.coverage")}</span><strong>{summary!.requests ? `${Math.round(summary!.coverageRatio * 100)}%` : "—"}</strong><small>{t("usage.coverage.reported")} {exact(summary!.reportedRequests)} · {t("usage.coverage.estimated")} {exact(summary!.estimatedRequests)}</small></div>
      </div>
      {!summary!.requests ? <div className="pulse-empty">{t("usage.empty")}</div> : <div className="pulse-visuals">
        <div className="pulse-trend">
          <div className="pulse-chart-head"><h4>{t("pulse.trend")}</h4><div className="pulse-metric" role="group" aria-label={t("pulse.metric")}>
            {(["totalTokens", "requests"] as const).map(m => <button key={m} type="button" aria-pressed={metric === m} onClick={() => setMetric(m)}>{t(`usage.card.${m}`)}</button>)}
          </div></div>
          <div className="pulse-readout" aria-live="polite"><span>{selected?.date}</span><b>{selected ? exact(selected[metric]) : "—"}</b><span>{t(`usage.card.${metric}`)}</span></div>
          {metric === "totalTokens" && noTokens ? <div className="pulse-empty">{t("pulse.noTokens")}</div> : <div className="pulse-plot">
            <div className="pulse-axis"><span>{compact(maximum)}</span><span>{compact(maximum / 2)}</span><span>0</span></div>
            <div className="pulse-bars" role="group" aria-label={t("pulse.trend")}>
              {days.map(day => <button type="button" key={day.date} className={selected?.date === day.date ? "is-active" : ""} style={{ "--bar-height": `${day[metric] / maximum * 100}%` } as CSSProperties}
                aria-label={`${day.date}: ${exact(day[metric])} ${t(`usage.card.${metric}`)}`} aria-pressed={selected?.date === day.date}
                onFocus={() => setActiveDate(day.date)} onMouseEnter={() => setActiveDate(day.date)} onClick={() => setActiveDate(day.date)}><span /></button>)}
            </div>
          </div>}
          <div className="pulse-dates"><span>{days[0]?.date}</span><span>{days.length > 1 ? days.at(-1)?.date : t("pulse.daily")}</span></div>
        </div>
        <div className="pulse-composition"><h4>{t("pulse.models")}</h4>
          {models.total > 0 ? <><div className="pulse-orbit" role="img" aria-label={t("pulse.models")} style={{ background: `conic-gradient(${stops.join(",")})` }}><div><strong>{data.models.filter(m => m.totalTokens > 0).length}</strong><span>{t("usage.section.models")}</span></div></div>
            <div className="pulse-legend">{shares.map((m, i) => <div key={`${m.provider}/${m.label}`} title={`${m.provider} / ${m.label}: ${exact(m.value)}`}><span className="pulse-swatch" style={{ background: colors[i] }} /><span className="pulse-model-name">{m.label}</span><b>{Math.round(m.value / models.total * 100)}%</b></div>)}</div></> : <p className="pulse-empty">{t("pulse.noTokens")}</p>}
        </div>
      </div>}
      <footer className="pulse-footer"><span>{t("pulse.updated")} {new Date(data.generatedAt).toLocaleTimeString()} · {t("pulse.refresh")}</span><a href="#usage">{t("pulse.report")} <span aria-hidden="true">↗</span></a></footer>
      <p className="pulse-note">{t("usage.coverage.note")}</p>
    </>}
  </section>;
}
