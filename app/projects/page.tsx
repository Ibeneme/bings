// app/projects/page.tsx

import BlogHero from "@/Components/BlogHero/BlogHero";
import Projects from "@/Components/Projects/Projects";

export const metadata = {
  title: "Projects | Ibeneme Ikenna",
  description: "Explore my latest projects and work as a Software Developer & ML Engineer. Building modern web applications, AI solutions, and digital experiences.",
  keywords: ["Projects", "Ibeneme Ikenna", "Portfolio", "Web Development", "AI Projects", "Next.js Projects", "Full Stack"],
  openGraph: {
    title: "Projects | Ibeneme Ikenna",
    description: "Featured software engineering and AI projects by Ibeneme Ikenna.",
    images: [{ url: "/image.webp" }],
  },
};

const OurProjectsPage = () => {
  return (
    <div>
      <BlogHero title="2025 — 2026" />
      <Projects />
    </div>
  );
};

export default OurProjectsPage;