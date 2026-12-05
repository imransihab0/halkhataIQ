"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Home,
  Loader2,
  Pencil,
  RotateCcw,
  Smartphone,
  Sparkles,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import { PhoneFrame } from "./phone-frame";
import { LedgerPage } from "./ledger-page";
import { ScoreGauge } from "@/components/charts/score-gauge";
import { FactorBars } from "@/components/charts/factor-bars";
import { CashflowChart } from "@/components/charts/cashflow-chart";
import {
  DAYS,
  INTEGRITY_CHECKS,
  LEDGER_ROWS,
  MERCHANT,
  OFFER,
  SCORE,
  TOTALS,
  bandFor,
} from "@/lib/data";
import { dec, num, taka, takaCompact, type Lang } from "@/lib/format";
import { STAGES } from "@/lib/pipeline";

type StepId =
  | "home"
  | "capture"
  | "scan"
  | "review"
  | "verify"
  | "score"
  | "why"
  | "offer"
  | "book";

type Step = {
  id: StepId;
  label: { bn: string; en: string };
  stage?: string;
  /** What the real pipeline does at this point, for the narration panel. */
  under: string;
};

const STEPS: Step[] = [
  {
    id: "home",
    label: { bn: "দোকানের হোম", en: "Shop home" },
    under:
      "Nothing is running yet. The merchant opens to today's takings and what is still owed to her — the app earns its place as a bookkeeper before it ever asks about a loan.",
  },
  {
    id: "capture",
    label: { bn: "ছবি তোলা", en: "Capture" },
    stage: "capture",
    under:
      "Stage 01. Page-boundary detection runs live in the viewfinder, so a crooked or cropped page is caught before the photo is taken rather than after.",
  },
  {
    id: "scan",
    label: { bn: "পড়া হচ্ছে", en: "Reading" },
    stage: "read",
    under:
      "Stages 01–02. The page is rectified and de-skewed, the ruled table is segmented into cells, and handwritten Bangla numerals are read per cell with a confidence value attached to each field.",
  },
  {
    id: "review",
    label: { bn: "যাচাই", en: "Review" },
    stage: "read",
    under:
      "Still stage 02. Any field below the confidence threshold is surfaced for a one-tap correction. Human-in-the-loop here is cheaper than a wrong score later — and every correction is training data.",
  },
  {
    id: "verify",
    label: { bn: "সত্যতা", en: "Integrity" },
    stage: "verify",
    under:
      "Stage 03. Perceptual hashing, digit-distribution tests, growth plausibility and ledger-versus-MFS reconciliation run independently. A flag never silently blocks a merchant; it produces a reason a human can review.",
  },
  {
    id: "score",
    label: { bn: "স্কোর", en: "Score" },
    stage: "score",
    under:
      "Stages 04–05. The feature vector is assembled, the gradient-boosted model returns a probability of default, and that is calibrated onto the 300–850 band shown here.",
  },
  {
    id: "why",
    label: { bn: "কারণ", en: "Why" },
    stage: "score",
    under:
      "Stage 05's second half. SHAP attributions are rendered for the merchant in plain Bangla, not as a model dump — she is told which behaviours to keep and which to change.",
  },
  {
    id: "offer",
    label: { bn: "ঋণের প্রস্তাব", en: "Offer" },
    under:
      "The score becomes an indicative limit from a partner lender, shown beside the informal alternative she would otherwise take. Pricing comes from the lender, never from us.",
  },
  {
    id: "book",
    label: { bn: "ডিজিটাল খাতা", en: "Digital ledger" },
    under:
      "The by-product that keeps her coming back: her own book, searchable, with every customer's baki and a cash-flow history that compounds into a stronger file each month.",
  },
];

export function MerchantFlow() {
  const [lang, setLang] = useState<Lang>("bn");
  const [stepIdx, setStepIdx] = useState(0);
  const [fixed, setFixed] = useState(false);
  const [applied, setApplied] = useState(false);

  const step = STEPS[stepIdx];
  const t = useCallback(
    (bn: string, en: string) => (lang === "bn" ? bn : en),
    [lang]
  );

  const go = useCallback((i: number) => {
    setStepIdx(Math.max(0, Math.min(STEPS.length - 1, i)));
  }, []);

  const reset = () => {
    setStepIdx(0);
    setFixed(false);
    setApplied(false);
  };

  const stageMeta = useMemo(
    () => STAGES.find((s) => s.key === step.stage),
    [step.stage]
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_372px] lg:items-start lg:gap-14">
      {/* narration — the judge-facing half */}
      <div className="order-2 lg:order-1 lg:sticky lg:top-24">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">
          Step {stepIdx + 1} of {STEPS.length}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {step.label.en}
        </h2>
        <p className="bn mt-1.5 text-lg text-ink-2">{step.label.bn}</p>

        {stageMeta && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line-2 bg-surface px-3 py-1.5">
            <span className="font-mono text-[11px] text-brand">{stageMeta.n}</span>
            <span className="text-xs text-ink-2">{stageMeta.title.en}</span>
          </div>
        )}

        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink-2">
          {step.under}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => go(stepIdx - 1)}
            disabled={stepIdx === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-2 bg-surface px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <button
            type="button"
            onClick={() => go(stepIdx + 1)}
            disabled={stepIdx === STEPS.length - 1}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-base transition-colors hover:bg-brand-2 disabled:pointer-events-none disabled:opacity-40"
          >
            Next step <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3.5 py-2.5 text-sm text-ink-2 transition-colors hover:bg-surface"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restart
          </button>
        </div>

        <ol className="mt-8 flex flex-wrap gap-1.5" aria-label="Flow steps">
          {STEPS.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === stepIdx ? "step" : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                  i === stepIdx
                    ? "bg-brand/15 text-brand"
                    : i < stepIdx
                      ? "text-ink-2 hover:bg-surface"
                      : "text-ink-3 hover:bg-surface"
                }`}
              >
                {i + 1}. {s.label.en}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {/* the device */}
      <div className="order-1 lg:order-2">
        <PhoneFrame lang={lang} onLangChange={setLang}>
          <Screen
            step={step.id}
            lang={lang}
            t={t}
            fixed={fixed}
            onFix={() => setFixed(true)}
            applied={applied}
            onApply={() => setApplied(true)}
            go={go}
            stepIdx={stepIdx}
          />
        </PhoneFrame>
        <p className="mt-4 text-center text-xs text-ink-3">
          Scripted prototype · synthetic data · no backend connected
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

type ScreenProps = {
  step: StepId;
  lang: Lang;
  t: (bn: string, en: string) => string;
  fixed: boolean;
  onFix: () => void;
  applied: boolean;
  onApply: () => void;
  go: (i: number) => void;
  stepIdx: number;
};

function Screen(p: ScreenProps) {
  switch (p.step) {
    case "home":
      return <HomeScreen {...p} />;
    case "capture":
      return <CaptureScreen {...p} />;
    case "scan":
      return <ScanScreen {...p} />;
    case "review":
      return <ReviewScreen {...p} />;
    case "verify":
      return <VerifyScreen {...p} />;
    case "score":
      return <ScoreScreen {...p} />;
    case "why":
      return <WhyScreen {...p} />;
    case "offer":
      return <OfferScreen {...p} />;
    case "book":
      return <BookScreen {...p} />;
  }
}

function AppShell({
  children,
  lang,
  nav,
}: {
  children: React.ReactNode;
  lang: Lang;
  nav?: StepId;
}) {
  const items = [
    { id: "home" as const, icon: Home, label: { bn: "হোম", en: "Home" } },
    { id: "book" as const, icon: BookOpen, label: { bn: "খাতা", en: "Ledger" } },
    { id: "score" as const, icon: TrendingUp, label: { bn: "স্কোর", en: "Score" } },
    { id: "me" as const, icon: User, label: { bn: "আমি", en: "Me" } },
  ];
  return (
    <div className="flex h-full flex-col bg-paper text-paper-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">{children}</div>
      {nav && (
        <nav className="flex shrink-0 items-center justify-around border-t border-paper-line bg-paper px-2 pt-2 pb-5">
          {items.map((it) => {
            const Icon = it.icon;
            const active = it.id === nav;
            return (
              <span
                key={it.id}
                className={`flex flex-col items-center gap-1 px-3 py-1 ${
                  active ? "text-[color:var(--color-brand-2)]" : "text-paper-ink-3"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className={`text-[10px] font-medium ${lang === "bn" ? "bn" : ""}`}>
                  {it.label[lang]}
                </span>
              </span>
            );
          })}
        </nav>
      )}
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  lang,
  icon,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  lang: Lang;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-[color:var(--color-brand-2)] px-4 py-4 text-[15px] font-semibold text-white transition-colors active:bg-[color:var(--color-brand-3)] ${
        lang === "bn" ? "bn" : ""
      }`}
    >
      {icon}
      {children}
    </button>
  );
}

function HomeScreen({ lang, t, go, stepIdx }: ScreenProps) {
  const today = DAYS[DAYS.length - 1];
  return (
    <AppShell lang={lang} nav="home">
      <div className="px-5 pt-6 pb-5">
        <p className={`text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t("আসসালামু আলাইকুম", "Welcome back")}
        </p>
        <h1 className={`mt-0.5 text-xl leading-tight font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {MERCHANT.shop[lang]}
        </h1>
        <p className={`mt-0.5 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {MERCHANT.name[lang]} · {MERCHANT.area[lang]}
        </p>
      </div>

      <div className="px-5">
        <div className="rounded-3xl bg-[color:var(--color-brand-3)] p-5 text-white">
          <p className={`text-xs opacity-80 ${lang === "bn" ? "bn" : ""}`}>
            {t("আজকের বিক্রয়", "Today's takings")}
          </p>
          <p className="mt-1 text-[32px] leading-none font-semibold">
            {taka(today.sales, lang)}
          </p>
          <div className="mt-4 flex gap-4 border-t border-white/20 pt-3">
            <div>
              <p className={`text-[10px] opacity-75 ${lang === "bn" ? "bn" : ""}`}>
                {t("মোট বাকি", "Baki outstanding")}
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                {taka(TOTALS.bakiOutstanding, lang)}
              </p>
            </div>
            <div>
              <p className={`text-[10px] opacity-75 ${lang === "bn" ? "bn" : ""}`}>
                {t("৩০ দিনের বিক্রয়", "Last 30 days")}
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                {takaCompact(TOTALS.sales30, lang)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 px-5">
        <PrimaryButton
          lang={lang}
          onClick={() => go(stepIdx + 1)}
          icon={<Camera className="h-5 w-5" />}
        >
          {t("খাতার ছবি তুলুন", "Scan a ledger page")}
        </PrimaryButton>
        <p className={`mt-2.5 text-center text-[11px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            "প্রতিদিনের হিসাব তুলে রাখুন — স্কোর নিজে থেকেই তৈরি হবে",
            "Keep scanning daily — the score builds itself"
          )}
        </p>
      </div>

      <div className="mt-6 px-5 pb-6">
        <h2 className={`text-xs font-semibold text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t("সাম্প্রতিক বাকি", "Recent baki")}
        </h2>
        <ul className="mt-2 divide-y divide-paper-line overflow-hidden rounded-2xl border border-paper-line">
          {LEDGER_ROWS.filter((r) => r.paid < r.amount)
            .slice(0, 4)
            .map((r) => (
              <li key={r.id} className="flex items-center justify-between bg-paper px-4 py-3">
                <div className="min-w-0">
                  <p className={`truncate text-sm font-medium ${lang === "bn" ? "bn" : ""}`}>
                    {r.customer[lang]}
                  </p>
                  <p className={`text-[11px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
                    {r.item[lang]} · {r.dateLabel[lang]}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-[color:var(--color-s2l)] [font-variant-numeric:tabular-nums]">
                  {taka(r.amount - r.paid, lang)}
                </span>
              </li>
            ))}
        </ul>
      </div>
    </AppShell>
  );
}

function CaptureScreen({ lang, t, go, stepIdx }: ScreenProps) {
  return (
    <div className="flex h-full flex-col bg-[#0b0f0d]">
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-7">
          <div className="w-full rotate-[1.2deg]">
            <LedgerPage stage="paper" />
          </div>
        </div>
        {/* framing guides */}
        <div className="pointer-events-none absolute inset-6">
          {[
            "top-0 left-0 border-t-2 border-l-2 rounded-tl-xl",
            "top-0 right-0 border-t-2 border-r-2 rounded-tr-xl",
            "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-xl",
            "bottom-0 right-0 border-b-2 border-r-2 rounded-br-xl",
          ].map((cls) => (
            <span
              key={cls}
              className={`absolute h-9 w-9 border-[color:var(--color-brand)] ${cls}`}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 top-4 flex justify-center">
          <span
            className={`rounded-full bg-black/55 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur ${
              lang === "bn" ? "bn" : ""
            }`}
          >
            {t("পাতাটি ফ্রেমের ভিতরে রাখুন", "Fit the page inside the frame")}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-4 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-brand-2)] px-3 py-1.5 text-[11px] font-semibold text-white ${
              lang === "bn" ? "bn" : ""
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t("পাতা শনাক্ত হয়েছে", "Page detected")}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-center gap-10 px-6 pt-5 pb-8">
        <span className="h-11 w-11 rounded-xl border border-white/20 bg-white/5" aria-hidden="true" />
        <button
          type="button"
          onClick={() => go(stepIdx + 1)}
          aria-label={t("ছবি তুলুন", "Take photo")}
          className="grid h-[70px] w-[70px] place-items-center rounded-full border-[4px] border-white/85 bg-white/15 transition-transform active:scale-95"
        >
          <span className="h-[52px] w-[52px] rounded-full bg-white" />
        </button>
        <span className="h-11 w-11 rounded-xl border border-white/20 bg-white/5" aria-hidden="true" />
      </div>
    </div>
  );
}

const SCAN_PASSES = [
  { bn: "পাতা সোজা করা হচ্ছে", en: "Rectifying the page" },
  { bn: "সারি ও কলাম খোঁজা হচ্ছে", en: "Segmenting rows and columns" },
  { bn: "বাংলা সংখ্যা পড়া হচ্ছে", en: "Reading Bangla numerals" },
];

function ScanScreen({ lang, t, go, stepIdx }: ScreenProps) {
  const [scanProgress, setScanProgress] = useState(0);

  // Timers only; every setState happens inside a callback, so the screen never
  // re-renders itself from an effect body.
  useEffect(() => {
    const timers = [
      setTimeout(() => setScanProgress(1), 500),
      setTimeout(() => setScanProgress(2), 1150),
      setTimeout(() => setScanProgress(3), 1800),
      setTimeout(() => go(stepIdx + 1), 2500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [go, stepIdx]);

  return (
    <div className="flex h-full flex-col bg-[#0b0f0d] px-5 pt-5 pb-7">
      <div className="relative mx-auto w-full max-w-[240px]">
        <LedgerPage stage="scanning" revealed={0} />
      </div>
      <ul className="mt-6 space-y-3">
        {SCAN_PASSES.map((pass, i) => {
          const done = scanProgress > i;
          const active = scanProgress === i;
          return (
            <li key={pass.en} className="flex items-center gap-3">
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                  done
                    ? "bg-[color:var(--color-brand)] text-[#0b0f0d]"
                    : "border border-white/20 text-white/50"
                }`}
              >
                {done ? (
                  <Check className="h-3.5 w-3.5" />
                ) : active ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <span className="text-[10px]">{i + 1}</span>
                )}
              </span>
              <span
                className={`text-sm ${done ? "text-white" : "text-white/55"} ${
                  lang === "bn" ? "bn" : ""
                }`}
              >
                {pass[lang]}
              </span>
            </li>
          );
        })}
      </ul>
      <p className={`mt-auto text-center text-[11px] text-white/40 ${lang === "bn" ? "bn" : ""}`}>
        {t("ছবিটি ফোনেই প্রক্রিয়া শুরু হয়", "Processing starts on the phone itself")}
      </p>
    </div>
  );
}

function ReviewScreen({ lang, t, fixed, onFix, go, stepIdx }: ScreenProps) {
  const total = LEDGER_ROWS.reduce((s, r) => s + r.amount, 0);
  return (
    <AppShell lang={lang}>
      <div className="px-5 pt-5">
        <h1 className={`text-lg font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {t("যা পড়া হয়েছে", "What we read")}
        </h1>
        <p className={`mt-1 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            "ভুল থাকলে শুধু সেই ঘরে চাপ দিন",
            "Tap any row that looks wrong"
          )}
        </p>
      </div>

      <ul className="mt-4 space-y-2 px-5">
        {LEDGER_ROWS.map((r) => {
          const low = r.confidence < 0.92 && !fixed;
          return (
            <li
              key={r.id}
              className={`rounded-2xl border p-3.5 ${
                low
                  ? "border-[color:var(--color-s2l)]/45 bg-[color:var(--color-s2l)]/[0.07]"
                  : "border-paper-line bg-paper"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className={`truncate text-sm font-semibold ${lang === "bn" ? "bn" : ""}`}>
                    {r.customer[lang]}
                  </p>
                  <p className={`mt-0.5 text-[11px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
                    {r.dateLabel[lang]} · {r.item[lang]}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold [font-variant-numeric:tabular-nums]">
                    {taka(r.amount, lang)}
                  </p>
                  <p className="text-[11px] text-paper-ink-3 [font-variant-numeric:tabular-nums]">
                    {r.paid === 0
                      ? t("বাকি", "unpaid")
                      : `${t("জমা", "paid")} ${taka(r.paid, lang)}`}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-paper-line pt-2.5">
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-medium [font-variant-numeric:tabular-nums] ${
                    r.confidence >= 0.95
                      ? "text-[color:var(--color-good)]"
                      : "text-[color:var(--color-s2l)]"
                  }`}
                >
                  {r.confidence >= 0.95 ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  {t("নিশ্চয়তা", "confidence")} {num(Math.round(r.confidence * 100), lang)}%
                </span>
                {low ? (
                  <button
                    type="button"
                    onClick={onFix}
                    className={`inline-flex items-center gap-1 rounded-lg bg-[color:var(--color-s2l)] px-2.5 py-1 text-[11px] font-semibold text-white ${
                      lang === "bn" ? "bn" : ""
                    }`}
                  >
                    <Pencil className="h-3 w-3" />
                    {t("ঠিক করুন", "Fix")}
                  </button>
                ) : (
                  <span className="text-[10px] text-paper-ink-3">
                    {fixed && r.confidence < 0.92
                      ? t("আপনি নিশ্চিত করেছেন", "confirmed by you")
                      : ""}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 px-5 pb-6">
        <div className="flex items-center justify-between rounded-2xl bg-paper-2 px-4 py-3">
          <span className={`text-xs text-paper-ink-2 ${lang === "bn" ? "bn" : ""}`}>
            {num(LEDGER_ROWS.length, lang)} {t("টি এন্ট্রি", "entries")}
          </span>
          <span className="text-sm font-semibold [font-variant-numeric:tabular-nums]">
            {taka(total, lang)}
          </span>
        </div>
        <div className="mt-3">
          <PrimaryButton lang={lang} onClick={() => go(stepIdx + 1)}>
            {t("সব ঠিক আছে", "Everything looks right")}
          </PrimaryButton>
        </div>
      </div>
    </AppShell>
  );
}

function VerifyScreen({ lang, t, go, stepIdx }: ScreenProps) {
  const [checksShown, setChecksShown] = useState(0);

  useEffect(() => {
    const timers = INTEGRITY_CHECKS.map((_, i) =>
      setTimeout(() => setChecksShown(i + 1), 320 + i * 420)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AppShell lang={lang}>
      <div className="px-5 pt-5">
        <h1 className={`text-lg font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {t("সত্যতা যাচাই", "Checking integrity")}
        </h1>
        <p className={`mt-1 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            "খাতার হিসাব বিকাশ বিবরণীর সাথে মিলিয়ে দেখা হচ্ছে",
            "Your ledger is being reconciled with your bKash statement"
          )}
        </p>
      </div>

      <div className="mt-4 px-5">
        <div className="flex items-center gap-3 rounded-2xl border border-paper-line bg-paper-2 p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[color:var(--color-brand-2)]/12 text-[color:var(--color-brand-2)]">
            <Smartphone className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0">
            <p className={`text-sm font-medium ${lang === "bn" ? "bn" : ""}`}>
              {MERCHANT.mfs[lang]}
            </p>
            <p className="text-[11px] text-paper-ink-3">
              {MERCHANT.phone} · {t("যুক্ত আছে", "connected")}
            </p>
          </div>
          <CheckCircle2
            className="ml-auto h-4.5 w-4.5 shrink-0"
            style={{ color: "var(--color-good)" }}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-2 px-5">
        {INTEGRITY_CHECKS.map((c, i) => {
          const shown = i < checksShown;
          return (
            <li
              key={c.id}
              className={`flex items-start gap-3 rounded-2xl border p-3.5 transition-all duration-500 ${
                shown
                  ? "translate-y-0 border-paper-line bg-paper opacity-100"
                  : "translate-y-1.5 border-paper-line bg-paper opacity-0"
              }`}
            >
              {!shown ? (
                <span className="mt-0.5 h-4 w-4 shrink-0" />
              ) : c.state === "pass" ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-good)" }}
                />
              ) : (
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--color-serious)" }}
                />
              )}
              <div className="min-w-0">
                <p className={`text-sm font-medium ${lang === "bn" ? "bn" : ""}`}>
                  {c.label[lang]}
                </p>
                <p className={`mt-0.5 text-[11px] leading-relaxed text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
                  {c.detail[lang]}
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 px-5 pb-6">
        <PrimaryButton
          lang={lang}
          onClick={() => go(stepIdx + 1)}
          icon={<Sparkles className="h-4.5 w-4.5" />}
        >
          {t("আমার স্কোর দেখুন", "Show my score")}
        </PrimaryButton>
      </div>
    </AppShell>
  );
}

function ScoreScreen({ lang, t, go, stepIdx }: ScreenProps) {
  const band = bandFor(SCORE);
  return (
    <AppShell lang={lang} nav="score">
      <div className="px-5 pt-6 pb-2 text-center">
        <p className={`text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t("হালখাতাআইকিউ স্কোর", "HalkhataIQ score")}
        </p>
        <div className="mt-1 flex justify-center text-paper-ink">
          <div className="[--color-surface-3:var(--color-paper-3)] [--color-base:var(--color-paper)] [--color-ink-3:var(--color-paper-ink-3)]">
            <ScoreGauge score={SCORE} lang={lang} size={248} />
          </div>
        </div>
      </div>

      <div className="px-5">
        <div className="rounded-2xl border border-[color:var(--color-brand-2)]/25 bg-[color:var(--color-brand-2)]/[0.07] p-4">
          <p className={`text-xs text-paper-ink-2 ${lang === "bn" ? "bn" : ""}`}>
            {t("আপনি ঋণের জন্য যোগ্য", "You qualify for up to")}
          </p>
          <p className="mt-1 text-[30px] leading-none font-semibold text-[color:var(--color-brand-2)]">
            {taka(OFFER.eligible, lang)}
          </p>
          <p className={`mt-2 text-[11px] leading-relaxed text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
            {t(
              `অংশীদার প্রতিষ্ঠানের সূচক সীমা · ${num(OFFER.tenorMonths, lang)} মাস`,
              `Indicative limit from a partner lender · ${OFFER.tenorMonths} months`
            )}
          </p>
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-2 px-5">
        <div className="rounded-2xl border border-paper-line bg-paper p-3.5">
          <dt className={`text-[10px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
            {t("ঝুঁকি শ্রেণি", "Risk band")}
          </dt>
          <dd className={`mt-1 text-sm font-semibold ${lang === "bn" ? "bn" : ""}`}>
            {band.label[lang]}
          </dd>
        </div>
        <div className="rounded-2xl border border-paper-line bg-paper p-3.5">
          <dt className={`text-[10px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
            {t("বাকি আদায়ের গতি", "Baki recovery")}
          </dt>
          <dd className="mt-1 text-sm font-semibold [font-variant-numeric:tabular-nums]">
            {num(TOTALS.recoveryDays, lang)} {t("দিন", "days")}
          </dd>
        </div>
      </dl>

      <div className="mt-4 px-5 pb-6">
        <button
          type="button"
          onClick={() => go(stepIdx + 1)}
          className={`flex w-full items-center justify-between rounded-2xl border border-paper-line bg-paper-2 px-4 py-3.5 text-sm font-semibold ${
            lang === "bn" ? "bn" : ""
          }`}
        >
          {t("কেন এই স্কোর?", "Why this score?")}
          <ChevronRight className="h-4 w-4 text-paper-ink-3" />
        </button>
      </div>
    </AppShell>
  );
}

function WhyScreen({ lang, t, go, stepIdx }: ScreenProps) {
  return (
    <AppShell lang={lang} nav="score">
      <div className="px-5 pt-5">
        <h1 className={`text-lg font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {t("স্কোরের কারণ", "What moved your score")}
        </h1>
        <p className={`mt-1 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            "কোন অভ্যাস স্কোর বাড়িয়েছে, কোনটি কমিয়েছে",
            "Which habits raised it, and which held it back"
          )}
        </p>
      </div>
      <div className="mt-4 px-5 pb-6 text-paper-ink [--color-ink-3:var(--color-paper-ink-3)] [--color-ink-2:var(--color-paper-ink-2)] [--color-line-2:var(--color-paper-line)]">
        <FactorBars lang={lang} tone="light" compact />
      </div>
      <div className="px-5 pb-6">
        <div className="rounded-2xl border border-paper-line bg-paper-2 p-4">
          <p className={`text-xs font-semibold ${lang === "bn" ? "bn" : ""}`}>
            {t("স্কোর বাড়াতে", "To raise your score")}
          </p>
          <p className={`mt-1.5 text-[11px] leading-relaxed text-paper-ink-2 ${lang === "bn" ? "bn" : ""}`}>
            {t(
              "বাকি আদায়ের সময় ১১ দিন থেকে ৮ দিনে নামালে স্কোর আরও বাড়বে। প্রতিদিন খাতা তুললে ইতিহাস আরও মজবুত হয়।",
              "Bringing baki recovery from 11 days to 8 would lift it further. Scanning daily keeps strengthening the history."
            )}
          </p>
        </div>
        <div className="mt-3">
          <PrimaryButton lang={lang} onClick={() => go(stepIdx + 1)} icon={<Wallet className="h-4.5 w-4.5" />}>
            {t("ঋণের প্রস্তাব দেখুন", "See the loan offer")}
          </PrimaryButton>
        </div>
      </div>
    </AppShell>
  );
}

function OfferScreen({ lang, t, applied, onApply }: ScreenProps) {
  const saving = (OFFER.mahajanInstallment - OFFER.installment) * OFFER.tenorMonths;
  return (
    <AppShell lang={lang} nav="score">
      <div className="px-5 pt-5">
        <h1 className={`text-lg font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {t("আপনার দুটি পথ", "Your two options")}
        </h1>
        <p className={`mt-1 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            `${taka(OFFER.eligible, lang)} · ${num(OFFER.tenorMonths, lang)} মাসের জন্য`,
            `${taka(OFFER.eligible)} over ${OFFER.tenorMonths} months`
          )}
        </p>
      </div>

      <div className="mt-4 space-y-3 px-5">
        <div className="rounded-2xl border-2 border-[color:var(--color-brand-2)] bg-[color:var(--color-brand-2)]/[0.06] p-4">
          <div className="flex items-center justify-between">
            <p className={`text-sm font-semibold ${lang === "bn" ? "bn" : ""}`}>
              {t("অংশীদার ক্ষুদ্রঋণ প্রতিষ্ঠান", "Partner MFI")}
            </p>
            <span className={`rounded-full bg-[color:var(--color-brand-2)] px-2 py-0.5 text-[10px] font-semibold text-white ${lang === "bn" ? "bn" : ""}`}>
              {t("প্রস্তাবিত", "Recommended")}
            </span>
          </div>
          <p className="mt-3 text-2xl leading-none font-semibold [font-variant-numeric:tabular-nums]">
            {taka(OFFER.installment, lang)}
            <span className={`ml-1 text-xs font-normal text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
              /{t("মাস", "mo")}
            </span>
          </p>
          <p className={`mt-1.5 text-[11px] text-paper-ink-2 [font-variant-numeric:tabular-nums] ${lang === "bn" ? "bn" : ""}`}>
            {t("সার্ভিস চার্জ", "Service charge")} {dec(OFFER.flatMonthlyPct, lang)}% /{" "}
            {t("মাস", "month")}
          </p>
        </div>

        <div className="rounded-2xl border border-paper-line bg-paper p-4 opacity-90">
          <p className={`text-sm font-semibold ${lang === "bn" ? "bn" : ""}`}>
            {t("স্থানীয় মহাজন", "Local mahajan")}
          </p>
          <p className="mt-3 text-2xl leading-none font-semibold text-[color:var(--color-critical)] [font-variant-numeric:tabular-nums]">
            {taka(OFFER.mahajanInstallment, lang)}
            <span className={`ml-1 text-xs font-normal text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
              /{t("মাস", "mo")}
            </span>
          </p>
          <p className={`mt-1.5 text-[11px] text-paper-ink-2 [font-variant-numeric:tabular-nums] ${lang === "bn" ? "bn" : ""}`}>
            {t("সুদ", "Interest")} {dec(OFFER.mahajanMonthlyPct, lang, 1)}% /{" "}
            {t("মাস", "month")}
          </p>
        </div>

        <div className="rounded-2xl bg-[color:var(--color-brand-3)] p-4 text-white">
          <p className={`text-[11px] opacity-85 ${lang === "bn" ? "bn" : ""}`}>
            {t("এক বছরে আপনার সঞ্চয়", "You keep, over one year")}
          </p>
          <p className="mt-1 text-[26px] leading-none font-semibold">
            {taka(saving, lang)}
          </p>
        </div>
      </div>

      <div className="mt-4 px-5 pb-6">
        {applied ? (
          <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--color-good)]/35 bg-[color:var(--color-good)]/[0.08] p-4">
            <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: "var(--color-good)" }} />
            <div>
              <p className={`text-sm font-semibold ${lang === "bn" ? "bn" : ""}`}>
                {t("আবেদন পাঠানো হয়েছে", "Application sent")}
              </p>
              <p className={`text-[11px] text-paper-ink-2 ${lang === "bn" ? "bn" : ""}`}>
                {t(
                  "ঋণ অফিসার আপনার ফাইল দেখছেন",
                  "A loan officer is reviewing your file"
                )}
              </p>
            </div>
          </div>
        ) : (
          <PrimaryButton lang={lang} onClick={onApply}>
            {t("আবেদন পাঠান", "Send application")}
          </PrimaryButton>
        )}
        <p className={`mt-2.5 text-center text-[10px] leading-relaxed text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t(
            "সূচক হিসাব — চূড়ান্ত শর্ত ঋণদাতা নির্ধারণ করে",
            "Indicative figures — final terms are set by the lender"
          )}
        </p>
      </div>
    </AppShell>
  );
}

function BookScreen({ lang, t }: ScreenProps) {
  const unpaid = LEDGER_ROWS.filter((r) => r.paid < r.amount);
  return (
    <AppShell lang={lang} nav="book">
      <div className="px-5 pt-5">
        <h1 className={`text-lg font-semibold ${lang === "bn" ? "bn" : ""}`}>
          {t("ডিজিটাল খাতা", "Digital ledger")}
        </h1>
        <p className={`mt-1 text-xs text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t("গত ৩০ দিনের হিসাব", "The last 30 days")}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 px-5">
        <div className="rounded-2xl border border-paper-line bg-paper p-3.5">
          <p className={`text-[10px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
            {t("মোট বিক্রয়", "Total takings")}
          </p>
          <p className="mt-1 text-base font-semibold">{takaCompact(TOTALS.sales30, lang)}</p>
        </div>
        <div className="rounded-2xl border border-paper-line bg-paper p-3.5">
          <p className={`text-[10px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
            {t("দৈনিক গড়", "Daily average")}
          </p>
          <p className="mt-1 text-base font-semibold">{taka(TOTALS.avgDaily, lang)}</p>
        </div>
      </div>

      <div className="mt-3 px-5">
        <div className="rounded-2xl border border-paper-line bg-paper p-3.5 text-paper-ink [--color-ink-2:var(--color-paper-ink-2)] [--color-ink-3:var(--color-paper-ink-3)] [--color-line:var(--color-paper-line)]">
          <CashflowChart lang={lang} tone="light" days={30} size="sm" />
        </div>
      </div>

      <div className="mt-4 px-5 pb-6">
        <h2 className={`text-xs font-semibold text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
          {t("বাকির খাতা", "Who owes what")}
        </h2>
        <ul className="mt-2 divide-y divide-paper-line overflow-hidden rounded-2xl border border-paper-line">
          {unpaid.map((r) => (
            <li key={r.id} className="flex items-center justify-between bg-paper px-4 py-3">
              <div className="min-w-0">
                <p className={`truncate text-sm font-medium ${lang === "bn" ? "bn" : ""}`}>
                  {r.customer[lang]}
                </p>
                <p className={`text-[11px] text-paper-ink-3 ${lang === "bn" ? "bn" : ""}`}>
                  {t("সর্বশেষ", "last")} {r.dateLabel[lang]}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-[color:var(--color-s2l)] [font-variant-numeric:tabular-nums]">
                {taka(r.amount - r.paid, lang)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
