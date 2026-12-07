import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { LossCalculator } from "@/components/sections/LossCalculator";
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
      <LossCalculator data={sectionData.LossCalculator?.variants?.SolarLossCalculator1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter1} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess1} />
      <PlansSection data={sectionData.Plans?.variants?.SolarPlans1} />
      <ProjectsSection data={sectionData.Projects?.variants?.SolarProjects1} />
      <WhySection data={sectionData.Why?.variants?.SolarWhy1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.SolarTestimonials1} />
      <FaqSection data={sectionData.Faq?.variants?.SolarFaq1} />
      <BlogsSection data={sectionData.Blogs?.variants?.SolarBlogs1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
