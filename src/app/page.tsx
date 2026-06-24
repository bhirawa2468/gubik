import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroSection } from "@/components/site/hero-section";
import { GapSection } from "@/components/site/gap-section";
import { AnswerSection } from "@/components/site/answer-section";
import { PillarsSection } from "@/components/site/pillars-section";
import { ServicesSection } from "@/components/site/services-section";
import { WorkSection } from "@/components/site/work-section";
import { ProcessSection } from "@/components/site/process-section";
import { ContactSection } from "@/components/site/contact-section";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <GapSection />
        <AnswerSection />
        <PillarsSection />
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
