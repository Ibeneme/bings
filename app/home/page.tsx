// app/page.tsx
import React, { Suspense, lazy } from "react";
import Hero from "@/components/Hero/Hero";
import FlagsRow from "@/components/Hero/FlagsRow";

// Lazy load below-the-fold components
const Projects = lazy(() => import("@/components/Projects/Projects"));
const AccordionSection = lazy(
  () => import("@/components/AccordionSection/AccordionSection")
);
const SlidingPage = lazy(() => import("@/components/Footer/SlidingPage"));

export const metadata = {
  title: "Ibeneme Ikenna | Software Developer & ML Engineer",
  description:
    "Building thoughtful digital experiences and AI-driven workflows.",
};

const Home = () => {
  return (
    <main>
      {/* Critical Above-the-Fold Content */}
      <section>
        <Hero />
        <FlagsRow />
      </section>

      {/* Below-the-fold content with lazy loading */}
      <Suspense fallback={<div className="h-40 bg-[#0C0D0E]" />}>
        <section>
          <Projects />
        </section>

        <section>
          <AccordionSection />
          <SlidingPage />
        </section>
      </Suspense>
    </main>
  );
};

export default Home;
