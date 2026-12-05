"use client";

import { useMemo } from "react";
import { FACTORS, SCORE_BASE, SCORE } from "@/lib/data";
import type { Factor } from "@/lib/data";
import { num, type Lang } from "@/lib/format";

/**
 * Signed contributions are a polarity story, so the encoding is diverging:
 * two opposite hues around a neutral zero rule. Direction and a signed
 * number carry the sign as well, so nothing depends on hue alone.
 */
export function FactorBars({
  lang = "en",
  tone = "dark",
  compact = false,
  factors = FACTORS,
  total = SCORE,
}: {
  lang?: Lang;
  tone?: Tone;
  compact?: boolean;
  factors?: Factor[];
  total?: number;
}) {
  const rows = useMemo(
    () => [...factors].sort((a, b) => Math.abs(b.points) - Math.abs(a.points)),
    [factors]
  );
  const peak = Math.max(...rows.map((r) => Math.abs(r.points)));
  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  const sub = tone === "dark" ? "text-ink-3" : "text-paper-ink-3";
  const mid = tone === "dark" ? "text-ink-2" : "text-paper-ink-2";
  const rule = tone === "dark" ? "bg-line-2" : "bg-paper-line";

  return (
    <figure className="m-0">
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--color-pos)" }} />
          <span className={mid}>{t("স্কোর বাড়িয়েছে", "Raises the score")}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: "var(--color-neg)" }} />
          <span className={mid}>{t("স্কোর কমিয়েছে", "Lowers the score")}</span>
        </span>
        <span className={`ml-auto ${sub}`}>
          {t("ভিত্তি", "Base")} {num(SCORE_BASE, lang)} → {num(total, lang)}
        </span>
      </div>

      <ul className="space-y-3.5">
        {rows.map((f) => {
          const positive = f.points >= 0;
          const width = (Math.abs(f.points) / peak) * 50;
          return (
            <li key={f.id} className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] sm:items-center sm:gap-4">
              <div className="min-w-0">
                <p className={`truncate text-sm font-medium ${lang === "bn" ? "bn" : ""}`}>
                  {f.label[lang]}
                </p>
                {!compact && (
                  <p className={`mt-0.5 text-xs ${sub} ${lang === "bn" ? "bn" : ""}`}>
                    {f.evidence[lang]}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className="relative h-5 min-w-0 flex-1">
                  <div className={`absolute top-0 bottom-0 left-1/2 w-px ${rule}`} aria-hidden="true" />
                  <div
                    className="absolute top-1/2 h-2.5 -translate-y-1/2"
                    style={{
                      background: positive ? "var(--color-pos)" : "var(--color-neg)",
                      width: `${width}%`,
                      left: positive ? "50%" : undefined,
                      right: positive ? undefined : "50%",
                      borderRadius: positive ? "0 4px 4px 0" : "4px 0 0 4px",
                    }}
                  />
                </div>
                <span
                  className={`w-12 shrink-0 text-right text-sm font-semibold [font-variant-numeric:tabular-nums] ${
                    positive ? "" : mid
                  }`}
                  style={positive ? { color: "var(--color-pos)" } : { color: "var(--color-neg)" }}
                >
                  {positive ? "+" : "−"}
                  {num(Math.abs(f.points), lang)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <figcaption className={`mt-5 text-xs ${sub} ${lang === "bn" ? "bn" : ""}`}>
        {t(
          "প্রতিটি কারণের অবদান স্কোর পয়েন্টে দেখানো হয়েছে — এটি চূড়ান্ত পণ্যে SHAP মান দিয়ে প্রতিস্থাপিত হবে।",
          "Contribution of each factor in score points — a transparent stand-in for the SHAP values the trained model will produce."
        )}
      </figcaption>
    </figure>
  );
}

type Tone = "dark" | "light";
