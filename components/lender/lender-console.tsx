"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Flag,
  Info,
  ShieldAlert,
  Users,
} from "lucide-react";
import { ScoreGauge } from "@/components/charts/score-gauge";
import { FactorBars } from "@/components/charts/factor-bars";
import { RiskHistogram } from "@/components/charts/risk-histogram";
import { CashflowChart } from "@/components/charts/cashflow-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { LedgerPage } from "@/components/demo/ledger-page";
import {
  APPLICANTS,
  INTEGRITY_CHECKS,
  PORTFOLIO,
  bandFor,
  factorsFor,
  type Applicant,
} from "@/lib/data";
import { dec, num, taka, takaCompact } from "@/lib/format";

type Filter = "all" | "new" | "review" | "approved";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "new", label: "Awaiting decision" },
  { id: "review", label: "Flagged for review" },
  { id: "approved", label: "Approved" },
];

const STATE_META = {
  new: { label: "Awaiting decision", color: "var(--color-warn)", Icon: Clock },
  approved: { label: "Approved", color: "var(--color-good)", Icon: BadgeCheck },
  review: { label: "Needs review", color: "var(--color-serious)", Icon: Flag },
} as const;

export function LenderConsole() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState(APPLICANTS[0].id);
  const [decided, setDecided] = useState<Record<string, string>>({});

  const rows = useMemo(
    () => (filter === "all" ? APPLICANTS : APPLICANTS.filter((a) => a.state === filter)),
    [filter]
  );
  const selected =
    APPLICANTS.find((a) => a.id === selectedId) ?? APPLICANTS[0];

  return (
    <div>
      {/* console chrome */}
      <div className="rounded-t-2xl border border-line bg-surface-2 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/12 text-brand">
              <Building2 className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-sm font-semibold">Partner MFI · Mirpur branch</p>
              <p className="text-[11px] text-ink-3">
                Underwriting queue · December 2026
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line-2 bg-base px-2.5 py-1 text-[11px] text-ink-3">
            <Info className="h-3 w-3" /> Simulated portfolio
          </span>
        </div>
      </div>

      {/* KPI strip */}
      <div className="grid gap-px border-x border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
        <Kpi
          label="Assessments this month"
          value={num(PORTFOLIO.assessed)}
          icon={<Users className="h-3.5 w-3.5" />}
        />
        <Kpi label="Approval rate" value={`${PORTFOLIO.approvalRate}%`} />
        <Kpi
          label="Median decision time"
          value={`${PORTFOLIO.medianDecisionSec}s`}
          note={`was ${PORTFOLIO.manualDays} days manually`}
          accent
        />
        <Kpi label="Average ticket" value={takaCompact(PORTFOLIO.avgTicket)} />
        <Kpi label="Portfolio at risk > 30d" value={`${dec(PORTFOLIO.par30, "en", 1)}%`} />
      </div>

      {/* one filter row, above everything it scopes */}
      <div className="flex flex-wrap items-center gap-2 border-x border-b border-line bg-surface px-4 py-3 sm:px-5">
        {FILTERS.map((f) => {
          const count =
            f.id === "all"
              ? APPLICANTS.length
              : APPLICANTS.filter((a) => a.state === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                filter === f.id
                  ? "bg-brand/15 text-brand"
                  : "text-ink-2 hover:bg-surface-2"
              }`}
            >
              {f.label}
              <span className="text-[10px] text-ink-3 [font-variant-numeric:tabular-nums]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid border-x border-b border-line lg:grid-cols-[1.25fr_1fr]">
        {/* queue */}
        <div className="overflow-x-auto border-line lg:border-r">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="sr-only">Assessment queue</caption>
            <thead>
              <tr className="border-b border-line text-[11px] text-ink-3">
                <th scope="col" className="px-4 py-2.5 font-medium">Merchant</th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">Score</th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">PD</th>
                <th scope="col" className="px-3 py-2.5 text-right font-medium">Recommended</th>
                <th scope="col" className="px-3 py-2.5 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => {
                const band = bandFor(a.score);
                const meta = STATE_META[a.state];
                const active = a.id === selected.id;
                return (
                  <tr
                    key={a.id}
                    onClick={() => setSelectedId(a.id)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(a.id);
                      }
                    }}
                    aria-selected={active}
                    className={`cursor-pointer border-b border-line transition-colors last:border-0 ${
                      active ? "bg-brand/[0.07]" : "hover:bg-surface-2"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        {a.flagged && (
                          <ShieldAlert
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--color-critical)" }}
                            aria-label="Integrity flag"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">{a.name.en}</p>
                          <p className="truncate text-[11px] text-ink-3">
                            {a.shop.en} · {a.area.en}
                          </p>
                          <span
                            className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium"
                            style={{ color: meta.color }}
                          >
                            <meta.Icon className="h-3 w-3" />
                            {decided[a.id] ?? meta.label}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right">
                      <span className="text-sm font-semibold [font-variant-numeric:tabular-nums]">
                        {num(a.score)}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-ink-3">
                        {band.label.en}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right text-sm [font-variant-numeric:tabular-nums]">
                      {dec(a.pd, "en", 1)}%
                    </td>
                    <td className="px-3 py-3 text-right text-sm [font-variant-numeric:tabular-nums]">
                      {a.recommended === 0 ? (
                        <span className="text-ink-3">—</span>
                      ) : (
                        takaCompact(a.recommended)
                      )}
                      <span className="mt-0.5 block text-[10px] text-ink-3">
                        asked {takaCompact(a.requested)}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <Sparkline points={a.trend} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-ink-3">
              Nothing in this bucket.
            </p>
          )}
        </div>

        {/* detail */}
        <ApplicantDetail
          applicant={selected}
          decision={decided[selected.id]}
          onDecide={(d) => setDecided((prev) => ({ ...prev, [selected.id]: d }))}
        />
      </div>

      {/* portfolio-level charts */}
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="text-sm font-semibold">Score distribution</h3>
          <p className="mt-1 mb-5 text-xs text-ink-2">
            Where the assessed book sits. The two lowest bins are the merchants a
            manual process would have spent the most time on.
          </p>
          <RiskHistogram />
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="text-sm font-semibold">
            Cash flow · {selected.name.en}
          </h3>
          <p className="mt-1 mb-5 text-xs text-ink-2">
            Sixty days of verified takings and credit extended, from the
            merchant&apos;s own ledger submissions.
          </p>
          <CashflowChart />
        </div>
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  note,
  icon,
  accent = false,
}: {
  label: string;
  value: string;
  note?: string;
  icon?: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div className="bg-surface px-4 py-4">
      <p className="flex items-center gap-1.5 text-[11px] text-ink-3">
        {icon}
        {label}
      </p>
      <p
        className={`mt-1.5 text-[22px] leading-none font-semibold tracking-tight ${
          accent ? "text-brand" : ""
        }`}
      >
        {value}
      </p>
      {note && <p className="mt-1 text-[10px] text-ink-3">{note}</p>}
    </div>
  );
}

function ApplicantDetail({
  applicant,
  decision,
  onDecide,
}: {
  applicant: Applicant;
  decision?: string;
  onDecide: (d: string) => void;
}) {
  const [showEvidence, setShowEvidence] = useState(false);
  const band = bandFor(applicant.score);
  const factors = useMemo(() => factorsFor(applicant.score), [applicant.score]);

  return (
    <div className="bg-base-2 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] text-ink-3">{applicant.id}</p>
          <h3 className="mt-1 text-lg leading-tight font-semibold">
            {applicant.name.en}
          </h3>
          <p className="bn mt-0.5 text-sm text-ink-2">{applicant.name.bn}</p>
          <p className="mt-1 text-xs text-ink-3">
            {applicant.kind.en} · {applicant.area.en} · monthly{" "}
            {takaCompact(applicant.monthly)}
          </p>
        </div>
        <div className="shrink-0">
          <ScoreGauge score={applicant.score} size={168} animate={false} label={{ bn: "স্কোর", en: "Score" }} />
        </div>
      </div>

      {applicant.flagged && (
        <div
          className="mt-4 flex items-start gap-2.5 rounded-xl border p-3"
          style={{
            borderColor: "color-mix(in oklab, var(--color-critical) 35%, transparent)",
            background: "color-mix(in oklab, var(--color-critical) 8%, transparent)",
          }}
        >
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0"
            style={{ color: "var(--color-critical)" }}
          />
          <div>
            <p className="text-xs font-semibold">Integrity flag — manual review required</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-2">
              Ledger totals exceed the matched bKash statement by 34% across two
              submissions, and three pages share a near-identical hash. Scoring
              is withheld from the automatic recommendation until an officer
              resolves it.
            </p>
          </div>
        </div>
      )}

      <dl className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-line bg-surface p-3">
          <dt className="text-[10px] text-ink-3">Risk band</dt>
          <dd className="mt-0.5 text-sm font-semibold">{band.label.en}</dd>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <dt className="text-[10px] text-ink-3">Prob. of default</dt>
          <dd className="mt-0.5 text-sm font-semibold [font-variant-numeric:tabular-nums]">
            {dec(applicant.pd, "en", 1)}%
          </dd>
        </div>
        <div className="rounded-xl border border-line bg-surface p-3">
          <dt className="text-[10px] text-ink-3">Recommended</dt>
          <dd className="mt-0.5 text-sm font-semibold [font-variant-numeric:tabular-nums]">
            {applicant.recommended === 0 ? "Hold" : taka(applicant.recommended)}
          </dd>
        </div>
      </dl>

      <div className="mt-5">
        <h4 className="text-xs font-semibold tracking-[0.1em] text-ink-3 uppercase">
          Why this score
        </h4>
        <div className="mt-3">
          <FactorBars factors={factors} total={applicant.score} compact />
        </div>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setShowEvidence((v) => !v)}
          aria-expanded={showEvidence}
          className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-xs font-semibold transition-colors hover:bg-surface-2"
        >
          <span className="inline-flex items-center gap-2">
            <FileText className="h-3.5 w-3.5 text-brand" />
            Source evidence &amp; integrity checks
          </span>
          <ChevronDown
            className={`h-4 w-4 text-ink-3 transition-transform ${showEvidence ? "rotate-180" : ""}`}
          />
        </button>

        {showEvidence && (
          <div className="mt-3 grid gap-4 rounded-xl border border-line bg-surface p-4 sm:grid-cols-[150px_1fr]">
            <div>
              <LedgerPage stage="boxes" revealed={7} />
              <p className="mt-2 text-[10px] text-ink-3">
                Submitted page, 3 Dec · 7 rows read
              </p>
            </div>
            <ul className="space-y-2.5">
              {INTEGRITY_CHECKS.map((c) => (
                <li key={c.id} className="flex items-start gap-2">
                  {c.state === "pass" ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--color-good)" }}
                    />
                  ) : (
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--color-serious)" }}
                    />
                  )}
                  <div>
                    <p className="text-xs font-medium">{c.label.en}</p>
                    <p className="text-[11px] leading-relaxed text-ink-3">
                      {c.detail.en}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {decision ? (
          <p className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs text-ink-2">
            <CheckCircle2 className="h-4 w-4 text-brand" />
            Recorded as <span className="font-semibold text-ink">{decision}</span> —
            prototype only, nothing was sent anywhere.
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onDecide("Approved")}
              className="rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-base transition-colors hover:bg-brand-2"
            >
              Approve {applicant.recommended > 0 ? takaCompact(applicant.recommended) : ""}
            </button>
            <button
              type="button"
              onClick={() => onDecide("Sent to field review")}
              className="rounded-xl border border-line-2 bg-surface px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-surface-2"
            >
              Send to field review
            </button>
            <button
              type="button"
              onClick={() => onDecide("Declined")}
              className="rounded-xl border border-line px-4 py-2.5 text-xs font-medium text-ink-2 transition-colors hover:bg-surface"
            >
              Decline
            </button>
          </>
        )}
      </div>
    </div>
  );
}
