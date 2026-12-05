import { ArrowRight, Clock, FileX2, TrendingDown, Users } from "lucide-react";
import { Section, SectionHead, StatTile } from "@/components/site/ui";

const stats = [
  {
    value: "80%+",
    label: "Shut out of formal working capital",
    note: "Informal micro-merchants with no balance sheet, collateral or credit file.",
    accent: true,
  },
  {
    value: "30–50%",
    label: "Effective yearly cost from mahajans",
    note: "The informal lender is available in an hour — and compounds faster than the shop grows.",
  },
  {
    value: "2–3 wks",
    label: "Manual underwriting turnaround",
    note: "Field visits, paper verification and branch approval for a single micro-loan file.",
  },
  {
    value: "৳0",
    label: "Of their history a bank can read",
    note: "Years of disciplined bookkeeping sit in a notebook no credit system can parse.",
  },
];

const options = [
  {
    icon: TrendingDown,
    title: "The mahajan",
    subtitle: "Informal moneylender",
    speed: "Same day",
    cost: "3–4% per month",
    catch:
      "No paperwork, no questions — and a debt spiral that can swallow the shop.",
    tone: "bad" as const,
  },
  {
    icon: FileX2,
    title: "The MFI file",
    subtitle: "Manual field assessment",
    speed: "2–3 weeks",
    cost: "1.5–2% per month",
    catch:
      "Affordable, but needs guarantors, field officer visits and documents she does not have.",
    tone: "mid" as const,
  },
  {
    icon: Users,
    title: "HalkhataIQ",
    subtitle: "Verified alternative data",
    speed: "Under a minute",
    cost: "1.5–2% per month",
    catch:
      "Her own ledger and MFS history become the file — scored, explained and auditable.",
    tone: "good" as const,
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <SectionHead
        kicker="The problem"
        title="A healthy business that no lender can see"
        bn="যে ব্যবসা চলছে ভালো, কিন্তু কোনো ব্যাংক দেখতে পাচ্ছে না।"
        lead={
          <>
            Rahima Begum takes about{" "}
            <span className="text-ink">৳5,600 a day</span> through her grocery
            shop in Mirpur. She has run it for seven years, knows every
            customer&apos;s <span className="bn text-ink">বাকি</span> by name,
            and has never missed a wholesaler payment. She has also never been
            able to borrow from a bank — because none of that exists in a format
            a credit committee can accept.
          </>
        }
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatTile key={s.label} {...s} />
        ))}
      </div>

      <p className="mt-16 max-w-2xl text-sm leading-relaxed text-ink-2" data-reveal>
        So when the shop needs ৳85,000 to stock up before Eid, she picks between
        two bad options — and most merchants pick the fast one.
      </p>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {options.map((o, i) => {
          const Icon = o.icon;
          const ring =
            o.tone === "good"
              ? "border-brand/35 bg-brand/[0.045]"
              : "border-line bg-surface";
          return (
            <div
              key={o.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className={`relative rounded-2xl border p-5 ${ring}`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl ${
                    o.tone === "good"
                      ? "bg-brand/15 text-brand"
                      : o.tone === "bad"
                        ? "bg-surface-2 text-[color:var(--color-critical)]"
                        : "bg-surface-2 text-ink-2"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold">{o.title}</p>
                  <p className="text-xs text-ink-3">{o.subtitle}</p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                <div>
                  <dt className="flex items-center gap-1 text-[10px] tracking-wide text-ink-3 uppercase">
                    <Clock className="h-3 w-3" /> Speed
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{o.speed}</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-wide text-ink-3 uppercase">
                    Cost
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{o.cost}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-ink-2">{o.catch}</p>
            </div>
          );
        })}
      </div>

      <p
        className="mt-8 flex items-center gap-2 text-sm text-ink-3"
        data-reveal
      >
        <ArrowRight className="h-4 w-4 text-brand" />
        The gap is not willingness to lend. It is the missing, verifiable file.
      </p>
    </Section>
  );
}
