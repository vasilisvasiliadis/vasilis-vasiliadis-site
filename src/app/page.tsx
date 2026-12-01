import type { Metadata } from "next";
import { Cycle, Ebook, FinalCta, Hero, Package, Pillars, Problem, Social, Story, WorkWithMe } from "@/components/home";

// Εκτός πρώτης εκκίνησης (επιστρέφουν αργότερα): Results, Speaking

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Pillars />
      <Cycle />
      <Package />
      <WorkWithMe />
      <Story />
      <Ebook />
      <Social />
      <FinalCta />
    </>
  );
}
