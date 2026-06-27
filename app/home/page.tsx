// app/page.tsx
import React, { Suspense, lazy } from "react";
import Hero from "../../Components/Hero/Hero";
import FlagsRow from "../../Components/Hero/FlagsRow";

// Lazy load below-the-fold Components
const Projects = lazy(() => import("../../Components/Projects/Projects"));
const AccordionSection = lazy(
  () => import("../../Components/AccordionSection/AccordionSection")
);
const SlidingPage = lazy(() => import("../../Components/Footer/SlidingPage"));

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
