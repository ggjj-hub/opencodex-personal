import { useId } from "react";
import { useI18n } from "../i18n/shared";
import { formatEstimatedUsdValue } from "../intl-formatters";
import { formatProviderDisplayName } from "../provider-icons";
import { usageCostMetrics, type CostSummary } from "../usage-cost-summary";
import "./usage-cost-summary.css";

export function UsageCostSummary({ summary, providers }: {
  summary: CostSummary;
  providers: { provider: string; estimatedCostUsd?: number }[];
}) {
  const { t, locale } = useI18n();
  const id = useId();
  const metrics = usageCostMetrics(summary);
  const money = (n: number | null) => n === null ? t("usage.unavailable") : formatEstimatedUsdValue(n, locale);
  const rows = providers.filter(p => typeof p.estimatedCostUsd === "number" && Number.isFinite(p.estimatedCostUsd) && p.estimatedCostUsd >= 0)
    .sort((a, b) => b.estimatedCostUsd! - a.estimatedCostUsd!);
  const max = Math.max(0, ...rows.map(p => p.estimatedCostUsd!));
  return (
    <section className="usage-estimate" aria-labelledby={id}>
      <header className="usage-estimate-heading">
        <h3 id={id} className="panel-title">{t("usage.estimate.title")}</h3>
        <code className="badge">USD</code>
      </header>
      <div className="usage-estimate-metrics">
        <div className="usage-estimate-total"><div className="muted">{t("usage.cost.total")}</div><strong>{money(metrics.amount)}</strong></div>
        <div><div className="muted">{t("usage.estimate.average")}</div><strong>{money(metrics.average)}</strong></div>
        <div><div className="muted">{t("usage.estimate.coverage")}</div><strong>{metrics.coverage === null ? t("usage.unavailable") : new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(metrics.coverage)}</strong><div className="muted text-caption">{t("usage.card.requests")}: {metrics.priced ?? "—"}</div></div>
      </div>
      {rows.length > 0 && <div className="usage-estimate-providers" aria-label={t("usage.section.providers")}>
        {rows.map(row => <div className="usage-estimate-provider" key={row.provider}>
          <span>{formatProviderDisplayName(row.provider, t)}</span><span className="mono">{money(row.estimatedCostUsd!)}</span>
          <progress max={max || 1} value={row.estimatedCostUsd} aria-label={formatProviderDisplayName(row.provider, t)} />
        </div>)}
      </div>}
      <footer className="muted text-caption">
        <p>{t("usage.cost.disclaimer")}</p>
        {metrics.excluded !== null && metrics.excluded > 0 && <p>{t("usage.cost.unpricedNote", { count: metrics.excluded })}</p>}
      </footer>
    </section>
  );
}
