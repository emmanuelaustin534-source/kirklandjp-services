import { AirportsSection } from "@/components/home/AirportsSection";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { getFaqs, homeFaqIds } from "@/data/faqs";
import { WhoWeAre } from "@/components/sections/WhoWeAre";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <WhoWeAre showLink tone="ink" />
      <HowItWorks />
      <ServicesSection />
      <FleetShowcase />
      <AirportsSection />
      <GalleryPreview />
      <WhyChooseUs />
      <Testimonials />
      <FaqSection
        items={getFaqs(homeFaqIds)}
        eyebrow="FAQ"
        title="Questions, answered"
        highlight="answered"
        text="A few things travelers ask before they book."
        showAllLink
        tone="rich"
      />
      <CtaBand />
    </>
  );
}
