import { ExampleComparison } from "@/features/landing/ExampleComparison";
import { HeroSection } from "@/features/landing/HeroSection";
import { UseCaseCards } from "@/features/landing/UseCaseCards";

export function LandingPage() {
  return (
    <main>
      <HeroSection />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ExampleComparison />
        <UseCaseCards />
      </section>
    </main>
  );
}

