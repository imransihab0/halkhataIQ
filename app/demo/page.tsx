import type { Metadata } from "next";
import { MerchantFlow } from "@/components/demo/merchant-flow";
import { Kicker, Section } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Merchant app flow",
  description:
    "Walk through the HalkhataIQ merchant flow: photograph a Halkhata page, confirm what was read, reconcile against bKash, and receive a 300–850 credit score with reasons.",
};

export default function DemoPage() {
  return (
    <>
      <Section tight className="pb-0 sm:pb-0">
        <div data-reveal className="max-w-2xl">
          <Kicker>Prototype · merchant side</Kicker>
          <h1 className="mt-3 text-[30px] leading-[1.12] font-semibold tracking-tight text-balance sm:text-[42px]">
            From a paper page to a credit score, in nine taps
          </h1>
          <p className="bn mt-3 text-lg text-brand">
            কাগজের খাতা থেকে ক্রেডিট স্কোর — নয়টি ধাপে।
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            This is the merchant-facing flow as the shopkeeper experiences it:
            Bangla first, large targets, no forms. Step through it with the
            controls, or tap the buttons inside the phone. The panel on the left
            names which pipeline stage would be doing the work at each point.
          </p>
        </div>
      </Section>

      <Section tight>
        <MerchantFlow />
      </Section>
    </>
  );
}
