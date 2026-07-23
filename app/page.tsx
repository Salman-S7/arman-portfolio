import { AboutPreview } from "@/components/home/about-preview";
import { CapabilitiesSection } from "@/components/home/capabilities-section";
import { ContactCta } from "@/components/home/contact-cta";
import { ExperienceSection } from "@/components/home/experience-section";
import { ExteriorsSection } from "@/components/home/exteriors-section";
import { HomeHero } from "@/components/home/home-hero";
import { InteriorsSection } from "@/components/home/interiors-section";
import { MotionCategoriesSection } from "@/components/home/motion-categories-section";
import { PillarsSection } from "@/components/home/pillars-section";
import { ProfileSection } from "@/components/home/profile-section";
import { RodeSection } from "@/components/home/rode-section";
import { RoverSection } from "@/components/home/rover-section";
import { ShowreelSection } from "@/components/home/showreel-section";
import { SoftwareSection } from "@/components/home/software-section";
import "./home.css";

export default function Home() {
  return (
    <main className="home-page">
      <HomeHero />
      <ProfileSection />
      <PillarsSection />
      <RodeSection />
      <RoverSection />
      <ShowreelSection />
      <InteriorsSection />
      <MotionCategoriesSection />
      <ExteriorsSection />
      <CapabilitiesSection />
      <SoftwareSection />
      <ExperienceSection />
      <AboutPreview />
      <ContactCta />
    </main>
  );
}
