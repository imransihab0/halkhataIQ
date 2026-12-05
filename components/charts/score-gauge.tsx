"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, AlertTriangle, ShieldAlert, Circle } from "lucide-react";
import { bandFor, SCORE_BANDS } from "@/lib/data";
import { num, type Lang } from "@/lib/format";

const MIN = 300;
const MAX = 850;
const SWEEP = 252;                 // degrees of arc
const START = 90 + (360 - SWEEP) / 2;

const STATUS_ICON = {
  good: CheckCircle2,
  warn: Circle,
  serious: AlertTriangle,
  critical: ShieldAlert,
} as const;

const STATUS_COLOR = {
  good: "var(--color-good)",
  warn: "var(--color-warn)",
  serious: "var(--color-serious)",
  critical: "var(--color-critical)",
} as const;

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(cx: number, cy: number, r: number, from: number, to: number) {
  const a = polar(cx, cy, r, from);
  const b = polar(cx, cy, r, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}

/**
 * The score is a single headline, so the form is a hero number with a meter —
 * not a chart. The meter fill carries severity from the status palette and the
 * band is always named in text beside an icon, so colour never carries the
 * verdict alone.
 */
export function ScoreGauge({
  score,
  lang = "en",
  size = 260,
  animate = true,
  label,
}: {
  score: number;
  lang?: Lang;
  size?: number;
  animate?: boolean;
  label?: { bn: string; en: string };
}) {
  // The animated fraction, not the value: a non-animated gauge starts at 1 and
  // never needs an effect to correct itself.
  const [progress, setProgress] = useState(animate ? 0 : 1);
  const shown = Math.round(MIN + (score - MIN) * progress);
  const band = bandFor(score);
  const Icon = STATUS_ICON[band.status];
  const color = STATUS_COLOR[band.status];

  useEffect(() => {
    if (!animate) return;
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(raf);
    }
    const started = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      // ease-out-cubic so the arc settles rather than snaps
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate]);

  const cx = 100;
  const cy = 100;
  const r = 78;
  const frac = (shown - MIN) / (MAX - MIN);
  const end = START + SWEEP * frac;

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size * 0.84 }}>
        <svg
          viewBox="0 0 200 172"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label={`HalkhataIQ score ${score} of 850, band ${band.label[lang]}`}
        >
          {/* track: a lighter step of the fill's own family, so state reads
              across the whole bar */}
          <path
            d={arcPath(cx, cy, r, START, START + SWEEP)}
            fill="none"
            stroke="var(--color-surface-3)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* band ticks — the five score bands, as hairline separators */}
          {SCORE_BANDS.slice(1).map((b) => {
            const deg = START + SWEEP * ((b.min - MIN) / (MAX - MIN));
            const p1 = polar(cx, cy, r - 7.5, deg);
            const p2 = polar(cx, cy, r + 7.5, deg);
            return (
              <line
                key={b.id}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="var(--color-base)"
                strokeWidth="2"
              />
            );
          })}
          <path
            d={arcPath(cx, cy, r, START, Math.max(END_GUARD(end), START + 0.6))}
            fill="none"
            stroke={color}
            strokeWidth="13"
            strokeLinecap="round"
          />
          {/* end marker, with a surface ring so it stays legible on the track */}
          {(() => {
            const p = polar(cx, cy, r, end);
            return (
              <>
                <circle cx={p.x} cy={p.y} r="8.5" fill="var(--color-base)" />
                <circle cx={p.x} cy={p.y} r="5.5" fill={color} />
              </>
            );
          })()}
          <text
            x={polar(cx, cy, r + 18, START).x}
            y={polar(cx, cy, r + 18, START).y + 4}
            textAnchor="middle"
            className="fill-ink-3 text-[10px]"
          >
            {num(MIN, lang)}
          </text>
          <text
            x={polar(cx, cy, r + 18, START + SWEEP).x}
            y={polar(cx, cy, r + 18, START + SWEEP).y + 4}
            textAnchor="middle"
            className="fill-ink-3 text-[10px]"
          >
            {num(MAX, lang)}
          </text>
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-3">
          {/* hero figure: proportional digits, same sans as everything else,
              sized off the gauge so it stays balanced at any diameter */}
          <div
            className="leading-none font-semibold tracking-tight"
            style={{ fontSize: Math.round(size * 0.21) }}
          >
            {num(shown, lang)}
          </div>
          <div
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
              lang === "bn" ? "bn" : ""
            }`}
            style={{
              color,
              background: `color-mix(in oklab, ${color} 14%, transparent)`,
            }}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {band.label[lang]}
          </div>
        </div>
      </div>

      <p
        className={`mt-1 text-center text-xs text-ink-3 ${lang === "bn" ? "bn" : ""}`}
      >
        {label
          ? label[lang]
          : lang === "bn"
            ? "হালখাতাআইকিউ স্কোর · ৩০০–৮৫০"
            : "HalkhataIQ score · 300–850"}
      </p>
    </div>
  );
}

/** Keeps the arc from inverting when the animated value sits at the floor. */
function END_GUARD(end: number) {
  return Number.isFinite(end) ? end : START;
}
