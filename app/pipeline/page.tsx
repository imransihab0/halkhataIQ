import type { Metadata } from "next";
import {
  ArrowDown,
  Ban,
  Brain,
  Camera,
  CircleDashed,
  Database,
  FileSpreadsheet,
  Lock,
  Scale,
  ShieldQuestion,
  Smartphone,
  Workflow,
} from "lucide-react";
import { Kicker, Section, SectionHead } from "@/components/site/ui";
import { STAGES } from "@/lib/pipeline";

export const metadata: Metadata = {
  title: "How the AI works",
  description:
    "The five-stage HalkhataIQ pipeline: computer vision, Bangla OCR, integrity detection, feature engineering and a gradient-boosted scoring model with SHAP explanations.",
};

const inputs = [
  {
    icon: Camera,
    title: "Ledger page photo",
    detail: "A phone camera image of one Halkhata page, taken in shop lighting.",
  },
  {
    icon: FileSpreadsheet,
    title: "bKash / Nagad statement",
    detail:
      "The merchant's own MFS transaction record, supplied by the merchant with consent.",
  },
  {
    icon: Smartphone,
    title: "In-app confirmations",
    detail:
      "The merchant's taps correcting low-confidence fields — a free, high-quality label stream.",
  },
];

const consumers = [
  {
    title: "The merchant",
    detail: "A digital ledger, a score, and plain-language reasons it moved.",
  },
  {
    title: "The loan officer",
    detail: "A ranked queue, a recommended limit, and the evidence behind both.",
  },
  {
    title: "The credit committee",
    detail: "An auditable file: model version, features, flags and attributions.",
  },
];

const notWrapper = [
  {
    task: "Reading handwritten Bangla numerals off a ruled page",
    wrong:
      "A general chat model hallucinates plausible digits and cannot report per-field confidence.",
    ours: "A trained recogniser over segmented cells, with a confidence value per field and a human confirmation loop.",
  },
  {
    task: "Catching a fabricated sales spike",
    wrong:
      "Asking a language model whether numbers 'look fake' produces an opinion, not a test.",
    ours: "Perceptual hashing, digit-distribution tests and reconciliation against an independent MFS record.",
  },
  {
    task: "Predicting default risk",
    wrong:
      "A prompt cannot be calibrated, back-tested against repayment outcomes, or held to a stable threshold.",
    ours: "A gradient-boosted classifier trained on repayment labels, calibrated to a score band and versioned per decision.",
  },
  {
    task: "Explaining a decline to a merchant",
    wrong: "A fluent paragraph that may not reflect what actually drove the number.",
    ours: "SHAP attributions computed from the same model that produced the score, rendered as the reason list.",
  },
];

const limits = [
  {
    icon: ShieldQuestion,
    risk: "No repayment labels on day one",
    answer:
      "We cannot train a default model before anyone has repaid. The first six months run the score alongside the partner's existing field assessment: their officer's decision and the eventual repayment become our training labels, and until then the product sells on bookkeeping plus verified cash-flow summaries rather than on a risk prediction we have not yet earned.",
  },
  {
    icon: CircleDashed,
    risk: "OCR will misread some pages",
    answer:
      "Handwriting varies, ink smudges, pages tear. Accuracy is therefore not treated as a solved problem: every field carries a confidence value, low-confidence fields are confirmed by the merchant before they can affect a score, and a page that fails the quality gate is re-shot rather than guessed at.",
  },
  {
    icon: Scale,
    risk: "A score can be gamed",
    answer:
      "Any merchant who learns the rules can try to write a better book. This is why the ledger alone never produces a score: the figures must reconcile with an independent MFS record, and the size of that gap is itself a feature the model sees.",
  },
  {
    icon: Lock,
    risk: "This is sensitive personal data",
    answer:
      "A ledger names customers and their debts. The merchant must consent per submission, customer names are only needed to compute recovery behaviour and are stored hashed, data is never sold, and a lender sees features and attributions rather than raw pages unless the merchant shares them.",
  },
  {
    icon: Ban,
    risk: "Alternative data can encode bias",
    answer:
      "Features like trading-day regularity can penalise merchants with caring responsibilities or seasonal trades. We report approval rates split by gender and by rural/urban segment from the first cohort, so a disparity is visible to us and to the partner rather than buried in the model.",
  },
];

const buildPlan = [
  {
    window: "Dec 11–12",
    title: "Capture and preprocessing",
    body: "Page detection, perspective correction, cell segmentation, and the quality gate. Ends with a rectified page and a row/column grid from a real phone photo.",
  },
  {
    window: "Dec 13–14",
    title: "Reading and parsing",
    body: "Bangla and English numeral recognition over segmented cells, per-field confidence, plus the bKash/Nagad statement parser and the correction loop in the app.",
  },
  {
    window: "Dec 15–16",
    title: "Integrity and features",
    body: "Duplicate hashing, digit-distribution and plausibility tests, ledger-to-MFS reconciliation, then the feature engine: stability, recovery velocity, inflow regularity, seasonality.",
  },
  {
    window: "Dec 17–18",
    title: "Scoring and explanation",
    body: "Gradient-boosted model trained on a labelled synthetic-plus-field dataset, calibrated to 300–850, with SHAP attributions and the adverse-action reason list.",
  },
  {
    window: "Dec 19–20",
    title: "Integration and hardening",
    body: "Wiring the real pipeline behind the two surfaces in this prototype, auth, the lender queue against a live database, and end-to-end testing before the code freeze.",
  },
];

export default function PipelinePage() {
  return (
    <>
      <Section tight className="pb-0 sm:pb-0">
        <div data-reveal className="max-w-2xl">
          <Kicker>Architecture</Kicker>
          <h1 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-tight text-balance sm:text-[42px]">
            Five stages, each with one job and a checkable output
          </h1>
          <p className="bn mt-3 text-lg text-brand">
            পাঁচটি ধাপ — প্রতিটির একটি নির্দিষ্ট কাজ ও যাচাইযোগ্য ফল।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            The pipeline below is what the team builds during the 11–20 December
            window. None of it exists in this repository yet, by design — but
            every stage is specified tightly enough to be built, and tightly
            enough for a judge to tell us it will not work.
          </p>
        </div>
      </Section>

      {/* inputs */}
      <Section tight>
        <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-3 uppercase" data-reveal>
          Inputs
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {inputs.map((inp, i) => {
            const Icon = inp.icon;
            return (
              <div
                key={inp.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                className="rounded-2xl border border-line bg-surface p-5"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber/12 text-amber">
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <p className="mt-3.5 text-sm font-semibold">{inp.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{inp.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="my-8 flex justify-center" aria-hidden="true">
          <ArrowDown className="h-5 w-5 text-ink-3" />
        </div>

        {/* stages */}
        <ol className="space-y-4">
          {STAGES.map((s) => (
            <li
              key={s.key}
              data-reveal
              className="grid gap-5 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:grid-cols-[250px_1fr]"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/12 font-mono text-xs font-semibold text-brand">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-[15px] leading-tight font-semibold">
                      {s.title.en}
                    </h3>
                    <p className="bn text-xs text-ink-3">{s.title.bn}</p>
                  </div>
                </div>
                <p className="mt-3.5 text-xs leading-relaxed text-ink-2">
                  {s.summary.en}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {s.stack.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-line-2 bg-base-2 px-2 py-1 font-mono text-[10px] text-ink-2"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:border-l lg:border-line lg:pl-6">
                <ul className="space-y-2.5">
                  {s.does.map((d) => (
                    <li key={d} className="flex gap-2.5 text-sm leading-relaxed text-ink-2">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" />
                      {d}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-xs text-ink-3">
                  <Database className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <span className="font-medium text-ink-2">Hands on:</span>{" "}
                    {s.outputs}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="my-8 flex justify-center" aria-hidden="true">
          <ArrowDown className="h-5 w-5 text-ink-3" />
        </div>

        {/* consumers */}
        <h2 className="text-xs font-semibold tracking-[0.14em] text-ink-3 uppercase" data-reveal>
          Who the output serves
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {consumers.map((c, i) => (
            <div
              key={c.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <p className="text-sm font-semibold text-brand">{c.title}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{c.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* not a wrapper */}
      <Section tight>
        <SectionHead
          kicker="AI integration"
          title="Why a chat model cannot do this job"
          bn="শুধু একটি চ্যাট মডেল দিয়ে এই কাজ হয় না।"
          lead="The rulebook is right to penalise thin wrappers. Here is the task-by-task reason this product needs real machine learning rather than a prompt."
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line" data-reveal>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-surface-2 text-xs text-ink-2">
                  <th scope="col" className="px-5 py-3 font-medium">The task</th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    Why a prompt fails
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">What we build</th>
                </tr>
              </thead>
              <tbody>
                {notWrapper.map((r) => (
                  <tr key={r.task} className="border-t border-line bg-surface align-top">
                    <th scope="row" className="px-5 py-4 text-left text-sm font-semibold">
                      {r.task}
                    </th>
                    <td className="px-5 py-4 text-xs leading-relaxed text-ink-3">
                      {r.wrong}
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-ink-2">
                      {r.ours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* honest limits */}
      <Section tight>
        <SectionHead
          kicker="Where this could fail"
          title="The five hardest problems, stated plainly"
          bn="যেখানে ঝুঁকি আছে — এবং আমরা কী করছি।"
          lead="A credit product that cannot name its own failure modes should not be trusted with anyone's shop. These are the ones we expect judges to press on."
        />
        <ul className="mt-10 grid gap-4 lg:grid-cols-2">
          {limits.map((l, i) => {
            const Icon = l.icon;
            return (
              <li
                key={l.risk}
                data-reveal
                style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
                className="rounded-2xl border border-line bg-surface p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-2 text-amber">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="text-sm font-semibold">{l.risk}</h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-2">{l.answer}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* build plan */}
      <Section tight>
        <SectionHead
          kicker="Round 3 plan"
          title="What gets built between 11 and 20 December"
          bn="১১–২০ ডিসেম্বরের নির্মাণ পরিকল্পনা।"
          lead="The build window is ten days with a minimum of eight commit days. This is the sequence, chosen so each pair of days ends with something demonstrable rather than a half-finished layer."
        />
        <ol className="mt-10 space-y-3">
          {buildPlan.map((p, i) => (
            <li
              key={p.window}
              data-reveal
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
              className="grid gap-3 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-[130px_1fr] sm:gap-6"
            >
              <div className="flex items-center gap-2 sm:block">
                <Workflow className="h-3.5 w-3.5 text-brand sm:hidden" />
                <p className="font-mono text-xs font-semibold text-brand">{p.window}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-2">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div
          className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-surface p-5"
          data-reveal
        >
          <Brain className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" />
          <p className="text-xs leading-relaxed text-ink-2">
            Everything above is written in the future tense on purpose. Under
            rulebook §5.3, no backend, database or model code may exist in this
            repository before 11 December at 12:00 PM — so what is deployed today
            is the interface and the specification, and nothing more.
          </p>
        </div>
      </Section>
    </>
  );
}
