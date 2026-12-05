import { AlertTriangle, Camera, CheckCircle2, Wallet } from "lucide-react";
import { Section, SectionHead } from "@/components/site/ui";
import { LedgerPage } from "@/components/demo/ledger-page";
import { ScoreGauge } from "@/components/charts/score-gauge";
import { INTEGRITY_CHECKS, OFFER, SCORE } from "@/lib/data";
import { taka } from "@/lib/format";

export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHead
        kicker="The core flow"
        title="Three steps, under a minute, in her own language"
        bn="তিনটি ধাপ — এক মিনিটের মধ্যে, নিজের ভাষায়।"
        lead="No forms to fill, no documents to collect, no branch visit. The merchant photographs what she already writes down every evening."
      />

      <ol className="mt-12 grid gap-5 lg:grid-cols-3">
        {/* 1 — capture */}
        <li
          data-reveal
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <div className="flex items-start gap-3 p-5">
            <StepBadge n="1" icon={<Camera className="h-4 w-4" />} />
            <div>
              <h3 className="text-[15px] font-semibold">Photograph the ledger</h3>
              <p className="bn mt-1 text-sm text-brand">খাতার ছবি তুলুন</p>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-2">
                One page at a time. The app straightens the photo, finds the
                rows, and reads the Bangla handwriting and amounts — then shows
                her exactly what it read, so a wrong digit is a single tap to
                fix.
              </p>
            </div>
          </div>
          <div className="mt-auto border-t border-line bg-base-2 p-5">
            <div className="mx-auto max-w-[200px]">
              <LedgerPage stage="boxes" revealed={4} className="rotate-[-1.5deg]" />
            </div>
          </div>
        </li>

        {/* 2 — verify */}
        <li
          data-reveal
          style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <div className="flex items-start gap-3 p-5">
            <StepBadge n="2" icon={<CheckCircle2 className="h-4 w-4" />} />
            <div>
              <h3 className="text-[15px] font-semibold">Verify against the rails</h3>
              <p className="bn mt-1 text-sm text-brand">বিকাশ/নগদের সাথে মিলিয়ে দেখা</p>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-2">
                Her bKash or Nagad merchant statement is reconciled against the
                ledger. Duplicate pages, invented round numbers and implausible
                spikes are caught here — before any of it can reach a score.
              </p>
            </div>
          </div>
          <div className="mt-auto border-t border-line bg-base-2 p-5">
            <ul className="space-y-2">
              {INTEGRITY_CHECKS.map((c) => (
                <li key={c.id} className="flex items-start gap-2.5">
                  {c.state === "pass" ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--color-good)" }}
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertTriangle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: "var(--color-warn)" }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-medium">{c.label.en}</p>
                    <p className="text-[11px] leading-relaxed text-ink-3">
                      {c.detail.en}
                      {c.state === "warn" && (
                        <span className="sr-only"> — flagged for review</span>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </li>

        {/* 3 — score */}
        <li
          data-reveal
          style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
          className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
        >
          <div className="flex items-start gap-3 p-5">
            <StepBadge n="3" icon={<Wallet className="h-4 w-4" />} />
            <div>
              <h3 className="text-[15px] font-semibold">Get a score a lender trusts</h3>
              <p className="bn mt-1 text-sm text-brand">ঋণদাতার গ্রহণযোগ্য স্কোর</p>
              <p className="mt-2.5 text-xs leading-relaxed text-ink-2">
                A 300–850 score, an indicative limit, and the ranked reasons
                behind both — so the merchant knows what would raise it and the
                loan officer knows why it is safe to fund.
              </p>
            </div>
          </div>
          <div className="mt-auto border-t border-line bg-base-2 p-5">
            <div className="flex flex-col items-center">
              <ScoreGauge score={SCORE} size={210} />
              <dl className="mt-3 grid w-full grid-cols-2 gap-2">
                <div className="rounded-xl border border-line bg-surface p-3">
                  <dt className="text-[10px] text-ink-3">Indicative limit</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-brand">
                    {taka(OFFER.eligible)}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-surface p-3">
                  <dt className="text-[10px] text-ink-3">Decision time</dt>
                  <dd className="mt-0.5 text-sm font-semibold">
                    {OFFER.decisionSeconds}s
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </li>
      </ol>
    </Section>
  );
}

function StepBadge({ n, icon }: { n: string; icon: React.ReactNode }) {
  return (
    <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/12 text-brand">
      {icon}
      <span className="absolute -top-1.5 -right-1.5 grid h-4.5 w-4.5 place-items-center rounded-full bg-brand text-[10px] font-bold text-base">
        {n}
      </span>
    </span>
  );
}
