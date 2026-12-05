import { CheckCircle2, GitBranch, Scale, ShieldCheck } from "lucide-react";
import { Section, SectionHead } from "@/components/site/ui";
import { MEMBERS, REPO_URL, TEAM } from "@/lib/project";

const compliance = [
  {
    icon: GitBranch,
    label: "Repository created after 25 Nov 2026",
    detail: "Public from the first commit, with the full Round 1 history visible.",
  },
  {
    icon: ShieldCheck,
    label: "Static frontend only, per §5.3",
    detail:
      "No API routes, no database, no model weights, no server actions. Next.js static export — every page is prerendered HTML.",
  },
  {
    icon: Scale,
    label: "MIT licensed",
    detail: "Open source from day one, as required by §7.1.",
  },
  {
    icon: CheckCircle2,
    label: "AI assistance disclosed",
    detail:
      "Tools used to help build this prototype are listed in the repository README, per §7.2.",
  },
];

export function Team() {
  return (
    <Section id="team">
      <SectionHead
        kicker="The team"
        title={`${TEAM.name} · ${TEAM.code}`}
        bn="ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি"
        lead={`Four undergraduate Software Engineering students at ${TEAM.university}, competing in the ${TEAM.track} track.`}
      />

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MEMBERS.map((m, i) => (
          <li
            key={m.id}
            data-reveal
            style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
            className="rounded-2xl border border-line bg-surface p-5"
          >
            <div
              className="grid h-10 w-10 place-items-center rounded-xl text-sm font-semibold text-brand"
              style={{ background: "color-mix(in oklab, var(--color-brand) 14%, transparent)" }}
              aria-hidden="true"
            >
              {m.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")}
            </div>
            <p className="mt-4 text-sm leading-snug font-semibold">{m.name}</p>
            <p className="mt-1 text-xs text-brand">{m.role}</p>
            <p className="mt-2 font-mono text-[11px] text-ink-3">
              {m.dept} · {m.id}
            </p>
          </li>
        ))}
      </ul>

      <div
        className="mt-6 rounded-2xl border border-line bg-surface p-6"
        data-reveal
      >
        <h3 className="text-sm font-semibold">Round 1 compliance</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-ink-2">
          This deployment is the Round 1 frontend mockup. It is deliberately
          inert: the interactions are scripted against synthetic data so the core
          user flow can be judged without any banned backend, database or model
          code existing in the repository before 11 December, 12:00 PM.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {compliance.map((c) => {
            const Icon = c.icon;
            return (
              <li key={c.label} className="flex gap-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <div>
                  <p className="text-sm font-medium">{c.label}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-3">
                    {c.detail}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <a
          href={REPO_URL}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line-2 bg-base px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-surface-2"
        >
          <GitBranch className="h-4 w-4" />
          View the repository
        </a>
      </div>
    </Section>
  );
}
