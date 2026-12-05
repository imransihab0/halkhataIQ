import { Section, SectionHead } from "@/components/site/ui";
import { Check, Minus } from "lucide-react";

const segments = [
  {
    title: "Who we serve",
    body: "Informal micro-retail: neighbourhood mudi dokans, tea stalls, vegetable and fish vendors, small rural retailers. Monthly turnover roughly ৳50,000–৳400,000, running on cash plus an MFS wallet, with a paper ledger as the only record.",
  },
  {
    title: "Who pays us",
    body: "The lenders who already want this book of business and cannot cost-effectively underwrite it: MRA-licensed NGO-MFIs and microfinance institutions, NBFIs, and the agent-banking and SME arms of commercial banks.",
  },
  {
    title: "Why they buy",
    body: "A field assessment costs a lender both officer time and weeks of calendar. Pricing an assessment well below that cost makes a previously unservable segment profitable — and the integrity checks reduce the fraud loss that keeps credit committees cautious.",
  },
  {
    title: "Where we start",
    body: "Two to three NGO-MFI branches in Dhaka and one peri-urban district, where merchant density is highest and a field officer can validate our score against their own judgement — the fastest way to earn a credit committee's trust.",
  },
];

const alternatives = [
  {
    name: "Manual field assessment",
    who: "MFIs / NBFIs today",
    cols: [false, false, true, false],
    note: "Trusted but slow and expensive; cost per file caps portfolio growth.",
  },
  {
    name: "Group-guarantee lending",
    who: "Classic microfinance",
    cols: [false, true, true, false],
    note: "Works at small tickets; social collateral does not scale to working capital needs.",
  },
  {
    name: "MFS nano-loans",
    who: "Bank–MFS partnerships",
    cols: [true, true, false, false],
    note: "Instant, but only sees wallet activity — blind to cash takings and baki, so tickets stay tiny.",
  },
  {
    name: "HalkhataIQ",
    who: "Our wedge",
    cols: [true, true, true, true],
    note: "Reads the cash-and-paper reality, verifies it, and explains the score to the committee.",
    us: true,
  },
];

const colLabels = ["Minutes, not weeks", "Low cost per file", "Working-capital ticket", "Reads cash + paper"];

export function Market() {
  return (
    <Section id="market">
      <SectionHead
        kicker="Market & alternatives"
        title="The segment is not unbanked by choice — it is unreadable by design"
        bn="বাজার আছে, তথ্য নেই — সেই ফাঁকটাই আমাদের জায়গা।"
        lead="Bangladesh already has the lenders, the capital and the mobile-money rails. What is missing is a credit file for the merchant who deals in cash and keeps score on paper."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {segments.map((s, i) => (
          <div
            key={s.title}
            data-reveal
            style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
            className="rounded-2xl border border-line bg-surface p-5"
          >
            <h3 className="text-sm font-semibold text-brand">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-line" data-reveal>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">
              How existing alternatives compare with HalkhataIQ
            </caption>
            <thead>
              <tr className="bg-surface-2 text-xs text-ink-2">
                <th scope="col" className="px-4 py-3 font-medium">
                  Alternative
                </th>
                {colLabels.map((c) => (
                  <th key={c} scope="col" className="px-3 py-3 text-center font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {alternatives.map((a) => (
                <tr
                  key={a.name}
                  className={`border-t border-line ${a.us ? "bg-brand/[0.05]" : "bg-surface"}`}
                >
                  <th scope="row" className="px-4 py-3.5 align-top font-normal">
                    <span className={`text-sm font-semibold ${a.us ? "text-brand" : ""}`}>
                      {a.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-3">{a.who}</span>
                    <span className="mt-1.5 block max-w-xs text-xs leading-relaxed text-ink-3">
                      {a.note}
                    </span>
                  </th>
                  {a.cols.map((v, i) => (
                    <td key={i} className="px-3 py-3.5 text-center align-top">
                      {v ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[color:var(--color-good)]">
                          <Check className="h-4 w-4" />
                          <span className="sr-only">Yes</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-ink-3">
                          <Minus className="h-4 w-4" />
                          <span className="sr-only">No</span>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-3" data-reveal>
        Comparison reflects the team&apos;s desk research and field conversations;
        each claim is sourced in the Round 1 pitch deck and in SOURCES.md.
      </p>
    </Section>
  );
}
