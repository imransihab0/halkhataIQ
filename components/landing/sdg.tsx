import { Globe2, Target } from "lucide-react";
import { Section } from "@/components/site/ui";

const indicators = [
  {
    metric: "First-time formal borrowers",
    detail:
      "Merchants who receive their first loan from a regulated institution through a HalkhataIQ assessment. This is the number we hold ourselves to.",
  },
  {
    metric: "Interest cost avoided",
    detail:
      "Taka saved versus the informal rate the merchant would otherwise have paid, measured per borrower per year.",
  },
  {
    metric: "Share of women merchants scored",
    detail:
      "Women run a large share of home-adjacent micro-retail and are hit hardest by collateral requirements. We report this split from day one.",
  },
  {
    metric: "Rural and peri-urban share",
    detail:
      "Assessments outside metropolitan Dhaka, as a check that the product is not quietly becoming a city-only tool.",
  },
];

export function Sdg() {
  return (
    <Section id="sdg">
      <div className="overflow-hidden rounded-3xl border border-line bg-surface" data-reveal>
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber/25 bg-amber/10 px-3 py-1 text-xs font-semibold text-amber">
              <Globe2 className="h-3.5 w-3.5" />
              UN SDG · Target 8.10
            </span>
            <h2 className="mt-5 text-[26px] leading-[1.15] font-semibold tracking-tight text-balance sm:text-[32px]">
              Expanding access to formal financial services for all
            </h2>
            <blockquote className="mt-5 border-l-2 border-amber/40 pl-4 text-sm leading-relaxed text-ink-2 italic">
              &ldquo;Strengthen the capacity of domestic financial institutions to
              encourage and expand access to banking, insurance and financial
              services for all.&rdquo;
              <footer className="mt-2 text-xs text-ink-3 not-italic">
                — UN Sustainable Development Goal 8, Target 8.10
              </footer>
            </blockquote>
            <p className="mt-5 text-sm leading-relaxed text-ink-2">
              Target 8.10 is about the <em>capacity</em> of institutions, which is
              precisely where this product acts. The lenders already exist and
              already have capital; what they lack is a way to assess a merchant
              who deals in cash. Official indicator{" "}
              <span className="font-medium text-ink">8.10.2</span> tracks the
              share of adults with an account at a financial institution or
              mobile-money provider — and moving a merchant from the mahajan to a
              regulated lender is exactly that movement.
            </p>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <Target className="h-4 w-4 text-amber" />
              What we will actually measure
            </h3>
            <ul className="mt-4 space-y-3">
              {indicators.map((ind) => (
                <li
                  key={ind.metric}
                  className="rounded-xl border border-line bg-base-2 p-4"
                >
                  <p className="text-sm font-semibold">{ind.metric}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-2">
                    {ind.detail}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-ink-3">
              Impact claims are only credible if they are falsifiable. Each
              indicator above is a number the platform can produce from its own
              records, not an estimate we would ask a judge to take on trust.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
