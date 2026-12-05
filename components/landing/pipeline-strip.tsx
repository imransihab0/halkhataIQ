import Link from "next/link";
import { ArrowRight, Brain, CircleSlash2 } from "lucide-react";
import { Section, SectionHead } from "@/components/site/ui";
import { STAGES } from "@/lib/pipeline";

export function PipelineStrip() {
  return (
    <Section id="pipeline">
      <SectionHead
        kicker="How the AI works"
        title="Five stages between a paper page and a lending decision"
        bn="কাগজের খাতা থেকে ঋণ সিদ্ধান্ত — পাঁচটি ধাপ।"
        lead="Each stage has one job and hands a checkable artefact to the next. The score is the last step, not the whole system — which is exactly why a wrong answer can be traced to the stage that produced it."
      />

      <ol className="mt-12 grid gap-4 md:grid-cols-5">
        {STAGES.map((s, i) => (
          <li
            key={s.key}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
            className="group relative flex flex-col rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-2 hover:bg-surface-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-brand">{s.n}</span>
              {i < STAGES.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 text-ink-3 md:block" />
              )}
            </div>
            <h3 className="mt-3 text-sm font-semibold">{s.title.en}</h3>
            <p className="bn mt-1 text-xs text-ink-3">{s.title.bn}</p>
            <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-2">
              {s.summary.en}
            </p>
            <p className="mt-3 border-t border-line pt-3 font-mono text-[10px] leading-relaxed text-ink-3">
              {s.stack.join(" · ")}
            </p>
          </li>
        ))}
      </ol>

      <div
        className="mt-6 grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[auto_1fr_auto] md:items-center"
        data-reveal
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/12 text-brand">
          <Brain className="h-5 w-5" />
        </span>
        <div>
          <h3 className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            This is not a prompt wrapper
            <span className="inline-flex items-center gap-1 rounded-full border border-line-2 px-2 py-0.5 text-[10px] font-medium text-ink-3">
              <CircleSlash2 className="h-3 w-3" /> no chat API in the scoring path
            </span>
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-2">
            Computer vision, OCR, statistical integrity tests, feature
            engineering and a gradient-boosted model each do work that a language
            model cannot do reliably: read handwritten Bangla numerals, catch a
            fabricated spike, and produce a calibrated, auditable probability of
            default with per-factor attributions.
          </p>
        </div>
        <Link
          href="/pipeline"
          className="inline-flex items-center gap-2 rounded-xl border border-line-2 bg-base px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-surface-2"
        >
          Full architecture
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
