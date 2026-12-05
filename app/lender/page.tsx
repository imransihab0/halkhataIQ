import type { Metadata } from "next";
import { LenderConsole } from "@/components/lender/lender-console";
import { Kicker, Section } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Lender console",
  description:
    "The HalkhataIQ underwriting queue as a microfinance loan officer sees it: every merchant scored, flagged and explained, with the source ledger attached.",
};

export default function LenderPage() {
  return (
    <>
      <Section tight className="pb-0 sm:pb-0">
        <div data-reveal className="max-w-2xl">
          <Kicker>Prototype · lender side</Kicker>
          <h1 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-tight text-balance sm:text-[42px]">
            A queue a credit committee can actually defend
          </h1>
          <p className="bn mt-3 text-lg text-brand">
            ঋণ অফিসারের জন্য — প্রতিটি সিদ্ধান্তের পেছনে স্পষ্ট কারণ।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Select any merchant to open their file. Every score expands into the
            factors that produced it, the integrity checks that ran, and the
            ledger page the numbers came from — because a score an officer
            cannot explain is a score they will not use.
          </p>
        </div>
      </Section>

      <Section tight>
        <div data-reveal>
          <LenderConsole />
        </div>
      </Section>
    </>
  );
}
