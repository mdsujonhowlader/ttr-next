import { getCompanies, getTechStack } from "@/actions/brandsTechAction";
import { getFaqs } from "@/actions/faqAction";
import { getProductCategories } from "@/actions/productAction";
import { getReviews } from "@/actions/reviewAction";
import BrandCompany from "@/components/BrandCompany";
import Accordion from "@/components/general-questions/Accordion";
import HeroSection from "@/components/HeroSection";
import LanguagesAndTools from "@/components/LanguagesAndTools";
import OurProduct from "@/components/OurProduct";
import ReviewSection from "@/components/ReviewSection";
import WhatWeDoSection from "@/components/services/WhatWeDoSection";
import HowWeShip from "@/components/site/HowWeShip";
import StudioBentoSection from "@/components/site/StudioBentoSection";
import SmallContactSection from "@/components/SmallContactSection";

export default async function Home() {
  const [products, reviews, faqs, companies, techStack] = await Promise.all([
    getProductCategories(),
    getReviews(),
    getFaqs(),
    getCompanies(),
    getTechStack(),
  ]);

  return (
    <>
      <HeroSection />
      <BrandCompany companies={companies} />
      <WhatWeDoSection />
      <StudioBentoSection />
      <OurProduct products={products} />
      <HowWeShip />
      <ReviewSection reviews={reviews} />
      <LanguagesAndTools tools={techStack} />
      <SmallContactSection />
      <Accordion faqs={faqs} />
    </>
  );
}
