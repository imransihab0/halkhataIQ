import { Hero } from "@/components/landing/hero";
import { Problem } from "@/components/landing/problem";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Surfaces } from "@/components/landing/surfaces";
import { PipelineStrip } from "@/components/landing/pipeline-strip";
import { Market } from "@/components/landing/market";
import { Business } from "@/components/landing/business";
import { Sdg } from "@/components/landing/sdg";
import { Team } from "@/components/landing/team";
import { Seam } from "@/components/site/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Seam />
      <HowItWorks />
      <Seam />
      <Surfaces />
      <Seam />
      <PipelineStrip />
      <Seam />
      <Market />
      <Seam />
      <Business />
      <Sdg />
      <Seam />
      <Team />
    </>
  );
}
