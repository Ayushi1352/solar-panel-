import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PlansSection } from "@/components/sections/PlansSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhySection } from "@/components/sections/WhySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogsSection } from "@/components/sections/BlogsSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export default function Home() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.SolarHero1} />
      <AboutSection data={sectionData.About?.variants?.SolarAbout1} />
      <ServicesSection data={sectionData.Services?.variants?.SolarServices1} />
      <StatsSection data={sectionData.Stats?.variants?.SolarStats1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter1} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess1} tone="tint" />
      <PlansSection data={sectionData.Plans?.variants?.SolarPlans1} tone="white" />
      <ProjectsSection data={sectionData.Projects?.variants?.SolarProjects1} tone="tint" />
      <WhySection data={sectionData.Why?.variants?.SolarWhy1} />
      <BlogsSection data={sectionData.Blogs?.variants?.SolarBlogs1} tone="tint" />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.SolarTestimonials1} />
      <FaqSection data={sectionData.Faq?.variants?.SolarFaq1} tone="tint" />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
