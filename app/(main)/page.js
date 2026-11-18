import Accordion from "@/components/general-questions/Accordion";
import BrandCompany from "@/components/BrandCompany";
import HeroSection from "@/components/HeroSection";
import LanguagesAndTools from "@/components/LanguagesAndTools";
import OurProduct from "@/components/OurProduct";
import ReviewSection from "@/components/ReviewSection";
import SmallContactSection from "@/components/SmallContactSection";
import WhatWeDoSection from "@/components/services/WhatWeDoSection";

export const metadata = {
  title: "The Tech Resolver — Digital product studio",
  description:
    "Beautiful software, considered design, and systems that scale. Built for businesses who refuse to blend in.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandCompany />
      <WhatWeDoSection />
      <OurProduct />
      <ReviewSection />
      <LanguagesAndTools />
      <SmallContactSection />
      <Accordion />
    </>
  );
}
