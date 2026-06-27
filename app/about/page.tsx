// app/about/page.tsx

import { Suspense, lazy } from "react";
import BlogHero from "@/Components/BlogHero/BlogHero";

// Lazy load heavy sections
const About = lazy(() => import("@/Components/Projects/About"));
const FeatureSection = lazy(
  () => import("@/Components/Projects/FeatureSection")
);
const We = lazy(() => import("@/Components/We/We"));
const CurrentlySectionPage = lazy(
  () => import("@/Components/Projects/CurrentlySection")
);

export const metadata = {
  title: "About Ibeneme Ikenna | Software Developer & ML Engineer",
  description:
    "Learn more about Ibeneme Ikenna — a passionate Software Developer and ML Engineer building thoughtful digital experiences and AI-powered solutions.",
  keywords: [
    "Ibeneme Ikenna",
    "About",
    "Software Engineer",
    "ML Engineer",
    "AI Developer",
    "Next.js Expert",
  ],
  openGraph: {
    title: "About Ibeneme Ikenna",
    description:
      "Discover my journey, expertise, and vision as a Software Developer and Machine Learning Engineer.",
    images: [{ url: "/image.webp" }],
  },
};

const AboutPage = () => {
  return (
    <div>
      {/* Hero loads instantly */}
      <BlogHero title="About Ibeneme" />

      {/* Lazy loaded sections */}
      <Suspense fallback={<div className="h-64 bg-[#0C0D0E]" />}>
        <About />
        <FeatureSection />
        <CurrentlySectionPage />
        <We />
      </Suspense>
    </div>
  );
};

export default AboutPage;
