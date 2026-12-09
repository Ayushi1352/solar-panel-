import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Process } from "@/components/sections/Process";
import { Plans } from "@/components/sections/Plans";
import { Projects } from "@/components/sections/Projects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Blogs } from "@/components/sections/Blogs";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.SolarHero1} />
      <AboutUs data={sectionData.AboutUs?.variants?.SolarAboutUs1} />
      <Services data={sectionData.Services?.variants?.SolarServices1} />
      <Stats data={sectionData.Stats?.variants?.SolarStats1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter1} />
      <Process data={sectionData.Process?.variants?.SolarProcess1} tone="tint" />
      <Plans data={sectionData.Plans?.variants?.SolarPlans1} tone="white" />
      <Projects data={sectionData.Projects?.variants?.SolarProjects1} tone="tint" />
      <WhyChooseUs data={sectionData.WhyChooseUs?.variants?.SolarWhyChooseUs1} />
      <Blogs data={sectionData.Blogs?.variants?.SolarBlogs1} tone="tint" />
      <Testimonials data={sectionData.Testimonials?.variants?.SolarTestimonials1} />
      <Faq data={sectionData.Faq?.variants?.SolarFaq1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
