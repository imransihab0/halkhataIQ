"use client";

import { useMemo, useRef, useState } from "react";
import { Table2, LineChart as LineIcon } from "lucide-react";
import { DAYS } from "@/lib/data";
import { dayLabel, num, taka, type Lang } from "@/lib/format";

type Tone = "dark" | "light";

/**
 * Two geometries rather than one scaled SVG: inside the phone frame the chart
 * is ~320px wide, and a 760-unit viewBox would shrink 10px axis labels to about
 * 4px. The compact geometry keeps text at its intended size.
 */
const GEO = {
  md: { W: 760, H: 250, pad: { top: 18, right: 54, bottom: 30, left: 46 }, xTicks: 6 },
  sm: { W: 330, H: 190, pad: { top: 14, right: 34, bottom: 26, left: 36 }, xTicks: 3 },
} as const;

/**
 * Two series, one unit (BDT), one axis — takings and new credit extended.
 * Legend is always present; the endpoints are the only direct labels; the
 * crosshair carries the rest. A table view twin keeps every value reachable
 * without colour or hover.
 */
export function CashflowChart({
  lang = "en",
  tone = "dark",
  days = 60,
  size = "md",
}: {
  lang?: Lang;
  tone?: Tone;
  days?: number;
  size?: "sm" | "md";
}) {
  const { W, H, pad: PAD, xTicks } = GEO[size];
  const svgRef = useRef<SVGSVGElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [view, setView] = useState<"chart" | "table">("chart");

  const data = useMemo(() => DAYS.slice(-days), [days]);

  const c1 = tone === "dark" ? "var(--color-s1)" : "var(--color-s1l)";
  const c2 = tone === "dark" ? "var(--color-s2)" : "var(--color-s2l)";
  const grid = tone === "dark" ? "var(--color-line)" : "var(--color-grid-l)";
  const surface = tone === "dark" ? "var(--color-surface)" : "var(--color-paper)";
  const axisText = tone === "dark" ? "fill-ink-3" : "fill-paper-ink-3";

  const yMax = useMemo(() => {
    const peak = Math.max(...data.map((d) => d.sales));
    return Math.ceil(peak / 2000) * 2000;
  }, [data]);

  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (i / (data.length - 1)) * plotW;
  const y = (v: number) => PAD.top + plotH - (v / yMax) * plotH;

  const line = (key: "sales" | "baki") =>
    data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(d[key]).toFixed(1)}`).join(" ");

  const area = (key: "sales" | "baki") =>
    `${line(key)} L ${x(data.length - 1).toFixed(1)} ${y(0)} L ${x(0).toFixed(1)} ${y(0)} Z`;

  const ticks = Array.from({ length: yMax / 2000 + 1 }, (_, i) => i * 2000);
  const xTickIdx = data
    .map((_, i) => i)
    .filter((i) => i % Math.ceil(data.length / xTicks) === 0);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const rel = ((e.clientX - box.left) / box.width) * W;
    const i = Math.round(((rel - PAD.left) / plotW) * (data.length - 1));
    setHover(Math.max(0, Math.min(data.length - 1, i)));
  };

  const last = data[data.length - 1];
  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  return (
    <figure className="m-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          {/* legend — the dependable identity channel */}
          <LegendKey color={c1} label={t("দৈনিক বিক্রয়", "Daily takings")} lang={lang} />
          <LegendKey color={c2} label={t("নতুন বাকি", "New baki (credit)")} lang={lang} />
        </div>
        <button
          type="button"
          onClick={() => setView((v) => (v === "chart" ? "table" : "chart"))}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
            tone === "dark"
              ? "border-line text-ink-2 hover:bg-surface-2 hover:text-ink"
              : "border-paper-line text-paper-ink-2 hover:bg-paper-2"
          }`}
          aria-pressed={view === "table"}
        >
          {view === "chart" ? (
            <>
              <Table2 className="h-3.5 w-3.5" /> {t("সারণি", "Table")}
            </>
          ) : (
            <>
              <LineIcon className="h-3.5 w-3.5" /> {t("চার্ট", "Chart")}
            </>
          )}
        </button>
      </div>

      {view === "chart" ? (
        <div className="relative">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full touch-pan-y"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
            role="img"
            aria-label={t(
              "দৈনিক বিক্রয় ও নতুন বাকির রেখাচিত্র",
              "Line chart of daily takings and new credit extended"
            )}
          >
            {/* gridlines: solid hairlines, one step off the surface */}
            {ticks.map((v) => (
              <g key={v}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={y(v)}
                  y2={y(v)}
                  stroke={grid}
                  strokeWidth="1"
                />
                <text
                  x={PAD.left - 10}
                  y={y(v) + 3.5}
                  textAnchor="end"
                  className={`${axisText} text-[10px] [font-variant-numeric:tabular-nums]`}
                >
                  {num(v, lang)}
                </text>
              </g>
            ))}

            <path d={area("sales")} fill={c1} opacity="0.1" />
            <path d={area("baki")} fill={c2} opacity="0.1" />
            <path d={line("sales")} fill="none" stroke={c1} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            <path d={line("baki")} fill="none" stroke={c2} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

            {xTickIdx.map((i) => (
              <text
                key={i}
                x={x(i)}
                y={H - 10}
                textAnchor="middle"
                className={`${axisText} text-[10px]`}
              >
                {dayLabel(data[i].date, lang)}
              </text>
            ))}

            {/* direct labels, endpoint only */}
            <g>
              <circle cx={x(data.length - 1)} cy={y(last.sales)} r="6.5" fill={surface} />
              <circle cx={x(data.length - 1)} cy={y(last.sales)} r="4" fill={c1} />
              <text
                x={x(data.length - 1) + 10}
                y={y(last.sales) + 3.5}
                className={`${tone === "dark" ? "fill-ink-2" : "fill-paper-ink-2"} text-[10px] font-semibold`}
              >
                {num(last.sales, lang)}
              </text>
              <circle cx={x(data.length - 1)} cy={y(last.baki)} r="6.5" fill={surface} />
              <circle cx={x(data.length - 1)} cy={y(last.baki)} r="4" fill={c2} />
              <text
                x={x(data.length - 1) + 10}
                y={y(last.baki) + 3.5}
                className={`${tone === "dark" ? "fill-ink-2" : "fill-paper-ink-2"} text-[10px] font-semibold`}
              >
                {num(last.baki, lang)}
              </text>
            </g>

            {hover !== null && (
              <g pointerEvents="none">
                <line
                  x1={x(hover)}
                  x2={x(hover)}
                  y1={PAD.top}
                  y2={PAD.top + plotH}
                  stroke={tone === "dark" ? "var(--color-line-2)" : "var(--color-grid-l)"}
                  strokeWidth="1"
                />
                <circle cx={x(hover)} cy={y(data[hover].sales)} r="6.5" fill={surface} />
                <circle cx={x(hover)} cy={y(data[hover].sales)} r="4.25" fill={c1} />
                <circle cx={x(hover)} cy={y(data[hover].baki)} r="6.5" fill={surface} />
                <circle cx={x(hover)} cy={y(data[hover].baki)} r="4.25" fill={c2} />
              </g>
            )}
          </svg>

          {hover !== null && (
            <div
              className={`pointer-events-none absolute top-0 z-10 w-max rounded-xl border px-3 py-2 text-xs shadow-xl ${
                tone === "dark"
                  ? "border-line-2 bg-surface-2 text-ink"
                  : "border-paper-line bg-paper text-paper-ink"
              }`}
              style={{
                left: `${(x(hover) / W) * 100}%`,
                transform: `translateX(${hover > data.length * 0.7 ? "-105%" : "12px"})`,
              }}
            >
              <div className={`font-semibold ${lang === "bn" ? "bn" : ""}`}>
                {dayLabel(data[hover].date, lang)}
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: c1 }} />
                <span className={tone === "dark" ? "text-ink-2" : "text-paper-ink-2"}>
                  {t("বিক্রয়", "Takings")}
                </span>
                <span className="font-semibold [font-variant-numeric:tabular-nums]">
                  {taka(data[hover].sales, lang)}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: c2 }} />
                <span className={tone === "dark" ? "text-ink-2" : "text-paper-ink-2"}>
                  {t("নতুন বাকি", "New baki")}
                </span>
                <span className="font-semibold [font-variant-numeric:tabular-nums]">
                  {taka(data[hover].baki, lang)}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="max-h-[230px] overflow-auto rounded-xl border border-line">
          <table className="w-full text-left text-xs">
            <thead
              className={`sticky top-0 ${tone === "dark" ? "bg-surface-2" : "bg-paper-2"}`}
            >
              <tr className={tone === "dark" ? "text-ink-2" : "text-paper-ink-2"}>
                <th className="px-3 py-2 font-medium">{t("তারিখ", "Date")}</th>
                <th className="px-3 py-2 text-right font-medium">{t("বিক্রয়", "Takings")}</th>
                <th className="px-3 py-2 text-right font-medium">{t("নতুন বাকি", "New baki")}</th>
              </tr>
            </thead>
            <tbody className="[font-variant-numeric:tabular-nums]">
              {[...data].reverse().map((d) => (
                <tr key={d.date} className="border-t border-line">
                  <td className={`px-3 py-1.5 ${lang === "bn" ? "bn" : ""}`}>
                    {dayLabel(d.date, lang)}
                  </td>
                  <td className="px-3 py-1.5 text-right">{num(d.sales, lang)}</td>
                  <td className="px-3 py-1.5 text-right">{num(d.baki, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </figure>
  );
}

function LegendKey({
  color,
  label,
  lang,
}: {
  color: string;
  label: string;
  lang: Lang;
}) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-ink-2">
      <span className="h-0.5 w-5 rounded-full" style={{ background: color }} />
      <span className={lang === "bn" ? "bn" : ""}>{label}</span>
    </span>
  );
}
