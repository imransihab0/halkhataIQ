import Link from "next/link";
import { ArrowRight, ScanLine, ShieldCheck, Sparkles } from "lucide-react";
import { LedgerPage } from "@/components/demo/ledger-page";
import { ScoreGauge } from "@/components/charts/score-gauge";
import { Pill } from "@/components/site/ui";
import { OFFER, SCORE, TOTALS } from "@/lib/data";
import { takaCompact } from "@/lib/format";

export function Hero() {
  return (
    <div className="grain relative overflow-hidden border-b border-line">
      {/* ambient field — a soft brand glow behind the fold, no hard edges */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[920px] -translate-x-1/2 opacity-[0.22] blur-[90px]"
        style={{
          background:
            "radial-gradient(45% 50% at 50% 50%, #16a77a 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.17]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #1e2a24 1px, transparent 1px), linear-gradient(to bottom, #1e2a24 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(70% 55% at 50% 30%, black, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
        <div data-reveal>
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="brand">
              <Sparkles className="h-3 w-3" /> Aethermind 2026 · Round 1
            </Pill>
            <Pill>Fintech &amp; Financial Inclusion</Pill>
            <Pill tone="amber">UN SDG 8.10</Pill>
          </div>

          <h1 className="mt-6 text-[34px] leading-[1.06] font-semibold tracking-tight text-balance sm:text-[52px]">
            Her ledger <span className="text-ink-3">is</span> her
            <br className="hidden sm:block" /> credit history.
          </h1>
          <p className="bn mt-4 max-w-xl text-lg leading-relaxed text-brand sm:text-xl">
            হাতের হালখাতা এখনই ব্যাংক-উপযোগী ক্রেডিট প্রোফাইল।
          </p>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink-2 sm:text-[17px]">
            Bangladesh&apos;s{" "}
            <span className="text-ink">mudi dokan</span> owners, street vendors
            and rural retailers run healthy daily businesses on paper{" "}
            <span className="bn text-ink">হালখাতা</span> books — and are turned
            away by banks for having no balance sheet. HalkhataIQ reads that
            paper, verifies it against bKash and Nagad records, and returns a
            lender-ready score in under a minute.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/demo"
              className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-[15px] font-semibold text-base transition-colors hover:bg-brand-2"
            >
              <ScanLine className="h-4 w-4" />
              Scan a ledger
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/lender"
              className="inline-flex items-center gap-2 rounded-xl border border-line-2 bg-surface px-5 py-3 text-[15px] font-semibold transition-colors hover:bg-surface-2"
            >
              Open the lender console
            </Link>
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-ink-3">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Round 1 static prototype — the interface is real and clickable, the
            data is synthetic. No backend, database or model is connected, per
            rulebook §5.3.
          </p>
        </div>

        {/* composite: paper in, score out */}
        <div data-reveal style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
          <div className="relative mx-auto max-w-[460px]">
            <div className="relative rotate-[-2.2deg]">
              <LedgerPage stage="boxes" revealed={5} className="animate-float" />
            </div>

            <div className="absolute -right-2 -bottom-6 w-[61%] rounded-2xl border border-line-2 bg-surface/95 p-4 shadow-2xl backdrop-blur-md sm:-right-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-ink-3 uppercase">
                  Assessed
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand/12 px-2 py-0.5 text-[10px] font-semibold text-brand">
                  {OFFER.decisionSeconds}s
                </span>
              </div>
              <div className="mt-1 flex justify-center">
                <ScoreGauge score={SCORE} size={200} />
              </div>
              <dl className="mt-1 grid grid-cols-2 gap-2 border-t border-line pt-3">
                <div>
                  <dt className="text-[10px] text-ink-3">Eligible for</dt>
                  <dd className="text-sm font-semibold">
                    {takaCompact(OFFER.eligible)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] text-ink-3">Monthly turnover</dt>
                  <dd className="text-sm font-semibold">
                    {takaCompact(TOTALS.sales30)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
