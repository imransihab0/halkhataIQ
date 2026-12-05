"use client";

import { LEDGER_ROWS, MERCHANT } from "@/lib/data";
import { num, toBnDigits, type Lang } from "@/lib/format";

export type LedgerStage = "paper" | "scanning" | "boxes";

/**
 * A *simulated* Halkhata page. Deliberately drawn rather than photographed:
 * the overlay boxes are positioned in the same 0–100 coordinate space as the
 * rows, so the "OCR" hit boxes line up exactly at any size — and no part of
 * the prototype pretends to be a real scan of a real merchant's book.
 */
export function LedgerPage({
  stage = "boxes",
  revealed = LEDGER_ROWS.length,
  lang = "bn",
  className = "",
}: {
  stage?: LedgerStage;
  revealed?: number;
  lang?: Lang;
  className?: string;
}) {
  return (
    <div
      className={`@container relative aspect-[3/4] w-full overflow-hidden rounded-xl ${className}`}
      style={{
        background:
          "linear-gradient(176deg, #fdf8ec 0%, #f8f0dd 48%, #f3e9d2 100%)",
        boxShadow:
          "0 1px 0 rgba(0,0,0,0.06) inset, 0 24px 60px -24px rgba(0,0,0,0.65)",
      }}
    >
      {/* ruled lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 8.98%, #c9bfa4 8.98%, #c9bfa4 9.1%)",
          backgroundPosition: "0 16%",
        }}
        aria-hidden="true"
      />
      {/* margin rule */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 left-[14%] w-px bg-[#c8a98a]/60"
        aria-hidden="true"
      />
      {/* paper fibre + fold shading */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 70% at 85% 0%, rgba(255,255,255,0.55), transparent 60%), radial-gradient(90% 60% at 10% 100%, rgba(120,90,40,0.1), transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* header */}
      <div className="absolute inset-x-0 top-0 px-[6%] pt-[5%]">
        <p
          className="text-[clamp(13px,3.6cqw,20px)] leading-tight text-[#2d2415]"
          style={{ fontFamily: "var(--font-hand)" }}
        >
          হালখাতা — {MERCHANT.shop.bn}
        </p>
        <p
          className="mt-0.5 text-[clamp(9px,2.4cqw,13px)] text-[#6b5c3e]"
          style={{ fontFamily: "var(--font-hand)" }}
        >
          ডিসেম্বর ২০২৬ · মিরপুর ১১
        </p>
      </div>

      {/* column headers */}
      <div className="absolute inset-x-0 top-[18.5%] flex px-[6%] text-[clamp(8px,2.1cqw,11px)] font-semibold text-[#6b5c3e]">
        <span className="w-[14%]">তারিখ</span>
        <span className="w-[34%]">নাম</span>
        <span className="w-[26%]">মাল</span>
        <span className="w-[13%] text-right">মোট</span>
        <span className="w-[13%] text-right">জমা</span>
      </div>

      {/* handwritten rows, positioned in the same space as the OCR boxes */}
      {LEDGER_ROWS.map((row) => (
        <div
          key={row.id}
          className="absolute flex items-center text-[clamp(10px,2.7cqw,15px)] text-[#241d10]"
          style={{
            left: `${row.box.x}%`,
            top: `${row.box.y}%`,
            width: `${row.box.w}%`,
            height: `${row.box.h}%`,
            fontFamily: "var(--font-hand)",
          }}
        >
          <span className="w-[14%] shrink-0 opacity-85">{row.dateLabel.bn}</span>
          <span className="w-[34%] shrink-0 truncate">{row.customer.bn}</span>
          <span className="w-[26%] shrink-0 truncate opacity-85">{row.item.bn}</span>
          <span className="w-[13%] shrink-0 text-right">{toBnDigits(String(row.amount))}</span>
          <span className="w-[13%] shrink-0 text-right">
            {row.paid === 0 ? "—" : toBnDigits(String(row.paid))}
          </span>
        </div>
      ))}

      {/* OCR overlay */}
      {stage === "boxes" &&
        LEDGER_ROWS.slice(0, revealed).map((row, i) => (
          <div
            key={row.id}
            className="absolute rounded-[3px] border transition-opacity duration-300"
            style={{
              left: `${row.box.x - 1}%`,
              top: `${row.box.y - 0.8}%`,
              width: `${row.box.w + 2}%`,
              height: `${row.box.h + 1.6}%`,
              borderColor:
                row.confidence >= 0.95
                  ? "rgba(22,167,122,0.95)"
                  : "rgba(217,142,43,0.95)",
              background:
                row.confidence >= 0.95
                  ? "rgba(22,167,122,0.1)"
                  : "rgba(217,142,43,0.12)",
              animationDelay: `${i * 70}ms`,
            }}
          >
            <span
              className="absolute -top-px right-0 translate-y-[-100%] rounded-t-[3px] px-1 text-[clamp(6px,1.6cqw,9px)] font-semibold text-white [font-variant-numeric:tabular-nums]"
              style={{
                background:
                  row.confidence >= 0.95 ? "rgb(14,140,100)" : "rgb(181,115,29)",
              }}
            >
              {num(Math.round(row.confidence * 100), lang)}%
            </span>
          </div>
        ))}

      {/* scan sweep */}
      {stage === "scanning" && (
        <>
          <div className="absolute inset-0 bg-base/25" aria-hidden="true" />
          <div
            className="absolute inset-x-0 h-[14%] animate-scan"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(22,167,122,0.35) 55%, rgba(22,167,122,0.95) 92%, transparent)",
            }}
            aria-hidden="true"
          />
        </>
      )}
    </div>
  );
}
