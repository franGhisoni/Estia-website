import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Architecture } from "@/components/Architecture";
import { Roadmap } from "@/components/Roadmap";
import { Process } from "@/components/Process";
import { FinalCTA } from "@/components/FinalCTA";

export default function Page() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Architecture />
      <Roadmap />
      <Process />
      <FinalCTA />
    </>
  );
}
