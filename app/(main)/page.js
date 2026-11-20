import Accordion from "@/components/general-questions/Accordion";
import BrandCompany from "@/components/BrandCompany";
import HeroSection from "@/components/HeroSection";
import LanguagesAndTools from "@/components/LanguagesAndTools";
import OurProduct from "@/components/OurProduct";
import ReviewSection from "@/components/ReviewSection";
import HowWeShip from "@/components/site/HowWeShip";
import StudioBentoSection from "@/components/site/StudioBentoSection";
import SmallContactSection from "@/components/SmallContactSection";
import WhatWeDoSection from "@/components/services/WhatWeDoSection";

export const metadata = {
  title: "The Tech Resolver — Software & AI Engineering Company",
  description:
    "Full-cycle software development company engineering enterprise web applications, AI systems, cloud infrastructure, and digital growth solutions.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandCompany />
      <WhatWeDoSection />
      <StudioBentoSection />
      <OurProduct />
      <HowWeShip />
      <ReviewSection />
      <LanguagesAndTools />
      <SmallContactSection />
      <Accordion />
    </>
  );
}
