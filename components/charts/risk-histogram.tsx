"use client";

import { useState } from "react";
import { RISK_DISTRIBUTION } from "@/lib/data";
import { num, type Lang } from "@/lib/format";

const ORD = [
  "var(--color-ord-1)",
  "var(--color-ord-2)",
  "var(--color-ord-3)",
  "var(--color-ord-4)",
  "var(--color-ord-5)",
];

/**
 * Ordered score bands: a single-hue ordinal ramp (validated for monotone
 * lightness and visible step gaps), never the status palette — these bins are
 * a distribution of counts, not a state.
 */
export function RiskHistogram({ lang = "en" }: { lang?: Lang }) {
  const [hover, setHover] = useState<number | null>(null);
  const peak = Math.max(...RISK_DISTRIBUTION.map((b) => b.count));
  const t = (bn: string, en: string) => (lang === "bn" ? bn : en);

  return (
    <figure className="m-0">
      <div className="flex h-[188px] items-end gap-2" role="img"
        aria-label={t("স্কোর ব্যান্ড অনুযায়ী বিতরণ", "Distribution of assessed merchants by score band")}>
        {RISK_DISTRIBUTION.map((b, i) => {
          const h = (b.count / peak) * 100;
          return (
            <div
              key={b.band}
              className="group relative flex min-w-0 flex-1 flex-col items-center justify-end"
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <span className="mb-1.5 text-[11px] font-semibold text-ink-2 [font-variant-numeric:tabular-nums]">
                {num(b.count, lang)}
              </span>
              <div
                className="w-full max-w-[42px] rounded-t-[4px] transition-opacity"
                style={{
                  height: `${h}%`,
                  background: ORD[i],
                  opacity: hover === null || hover === i ? 1 : 0.55,
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-2 border-t border-line pt-2">
        {RISK_DISTRIBUTION.map((b) => (
          <div key={b.band} className="min-w-0 flex-1 text-center text-[10px] text-ink-3 [font-variant-numeric:tabular-nums]">
            {lang === "bn" ? num(Number(b.band.split("–")[0]), lang) + "–" + num(Number(b.band.split("–")[1]), lang) : b.band}
          </div>
        ))}
      </div>
      <figcaption className={`mt-3 text-xs text-ink-3 ${lang === "bn" ? "bn" : ""}`}>
        {t(
          "মূল্যায়নকৃত ১,৯৮১ জন ব্যবসায়ীর স্কোর বিতরণ (সিমুলেটেড)",
          "Score distribution across 1,981 simulated assessments"
        )}
      </figcaption>
    </figure>
  );
}
