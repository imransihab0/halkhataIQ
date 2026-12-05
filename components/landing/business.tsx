import { Banknote, Receipt, Repeat2, TrendingUp } from "lucide-react";
import { Section, SectionHead } from "@/components/site/ui";

const streams = [
  {
    icon: Receipt,
    title: "Per-assessment fee",
    price: "৳50",
    unit: "per merchant scored",
    body: "A lender pays only when it pulls a scored file. Priced far below the officer-hours and calendar time a manual field assessment consumes.",
  },
  {
    icon: Banknote,
    title: "Origination fee",
    price: "1%",
    unit: "of disbursed amount",
    body: "Charged only on approved, disbursed loans, so our revenue grows with the lender's book and we carry none of the credit risk.",
  },
  {
    icon: Repeat2,
    title: "Monitoring subscription",
    price: "৳200",
    unit: "per active borrower / year",
    body: "Post-disbursement: the merchant keeps scanning, and the lender gets early-warning alerts when cash flow deteriorates before an instalment is missed.",
  },
];

const economics = [
  { label: "Average approved ticket (modelled)", value: "৳72,500" },
  { label: "Assessment fee", value: "৳50" },
  { label: "Origination at 1% × 63% approval rate", value: "৳457" },
  { label: "Blended revenue per assessment", value: "৳507", strong: true },
  { label: "Variable cost per assessment (compute, review, support)", value: "৳55" },
  { label: "Contribution per assessment", value: "৳452", strong: true },
  { label: "Lender's current cost per manual field file", value: "৳800–1,200" },
];

export function Business() {
  return (
    <Section id="business">
      <SectionHead
        kicker="Business model"
        title="We sell underwriting capacity, not loans"
        bn="আমরা ঋণ দিই না — ঋণ দেওয়ার ক্ষমতা বিক্রি করি।"
        lead="HalkhataIQ takes no credit risk and holds no capital. Lending partners pay for assessments and for the loans those assessments unlock, which keeps the model asset-light and aligned with the lender's own growth."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {streams.map((s, i) => {
          const Icon = s.icon;
          return (
            <div
              key={s.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="flex flex-col rounded-2xl border border-line bg-surface p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/12 text-brand">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[15px] font-semibold">{s.title}</h3>
              <p className="mt-3 flex items-baseline gap-1.5">
                <span className="text-3xl leading-none font-semibold tracking-tight text-brand">
                  {s.price}
                </span>
                <span className="text-xs text-ink-3">{s.unit}</span>
              </p>
              <p className="mt-3 flex-1 text-xs leading-relaxed text-ink-2">{s.body}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div
          className="overflow-hidden rounded-2xl border border-line bg-surface"
          data-reveal
        >
          <div className="flex items-center gap-2 border-b border-line px-5 py-4">
            <TrendingUp className="h-4 w-4 text-brand" />
            <h3 className="text-sm font-semibold">Unit economics, per assessment</h3>
          </div>
          <table className="w-full text-sm">
            <tbody>
              {economics.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th
                    scope="row"
                    className={`px-5 py-3 text-left font-normal ${
                      row.strong ? "font-medium text-ink" : "text-ink-2"
                    }`}
                  >
                    {row.label}
                  </th>
                  <td
                    className={`px-5 py-3 text-right [font-variant-numeric:tabular-nums] ${
                      row.strong ? "font-semibold text-brand" : "text-ink"
                    }`}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-5 py-3 text-xs leading-relaxed text-ink-3">
            Modelled figures for the Round 1 submission, built from the pricing
            assumptions above — not audited results. Every input is listed in
            SOURCES.md so a judge can challenge it directly.
          </p>
        </div>

        <div
          className="rounded-2xl border border-line bg-surface p-6"
          data-reveal
          style={{ "--reveal-delay": "100ms" } as React.CSSProperties}
        >
          <h3 className="text-sm font-semibold">Path to scale</h3>
          <ol className="mt-4 space-y-4">
            {[
              {
                when: "Months 0–6",
                what: "Two to three NGO-MFI branch partnerships in Dhaka. Score runs alongside the field officer's own judgement to build a labelled repayment dataset.",
              },
              {
                when: "Months 6–18",
                what: "District expansion with the same partners, priced per assessment. The first repayment cohorts retrain the model on real outcomes rather than proxies.",
              },
              {
                when: "Months 18+",
                what: "API integration into partner core-banking and loan-management systems, plus the monitoring subscription on live borrowers.",
              },
            ].map((p) => (
              <li key={p.when} className="relative pl-5">
                <span className="absolute top-[7px] left-0 h-2 w-2 rounded-full bg-brand" />
                <p className="text-xs font-semibold tracking-wide text-brand uppercase">
                  {p.when}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-2">{p.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
