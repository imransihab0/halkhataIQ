import Link from "next/link";
import { ArrowUpRight, Building2, Smartphone } from "lucide-react";
import { Section, SectionHead } from "@/components/site/ui";

const surfaces = [
  {
    href: "/demo",
    icon: Smartphone,
    eyebrow: "For the merchant",
    title: "A Bangla-first app that keeps the book for her",
    bn: "দোকানদারের জন্য — সম্পূর্ণ বাংলায়",
    points: [
      "Photograph a ledger page; corrections are one tap, not a form",
      "Daily sales, customer baki and dues become a searchable digital record",
      "Her score, her eligible amount, and plainly what would raise it",
    ],
    cta: "Walk through the merchant flow",
  },
  {
    href: "/lender",
    icon: Building2,
    eyebrow: "For the lender",
    title: "An underwriting queue a credit committee can defend",
    bn: "ঋণদাতার জন্য — যাচাইযোগ্য সিদ্ধান্ত",
    points: [
      "Every application scored, ranked and flagged before a human opens it",
      "Each score opens into the evidence and the factors that produced it",
      "Portfolio-level risk distribution, approval rate and exposure in one view",
    ],
    cta: "Open the lender console",
  },
];

export function Surfaces() {
  return (
    <Section id="product">
      <SectionHead
        kicker="Two surfaces, one record"
        title="The shopkeeper gets a bookkeeper. The lender gets a file."
        bn="একই রেকর্ড — দুই পক্ষের জন্য দুই রকম কাজ।"
        lead="The same verified ledger serves both sides: the merchant finally has a record of her own business, and the lender finally has something to underwrite."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {surfaces.map((s, i) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.href}
              href={s.href}
              data-reveal
              style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand/40 hover:bg-surface-2"
            >
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle, rgba(22,167,122,0.3), transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/12 text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>

              <p className="mt-5 text-[11px] font-semibold tracking-[0.14em] text-ink-3 uppercase">
                {s.eyebrow}
              </p>
              <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight text-balance">
                {s.title}
              </h3>
              <p className="bn mt-1.5 text-sm text-brand">{s.bn}</p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-ink-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" />
                    {p}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm font-semibold text-brand">{s.cta} →</p>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
