import { getCompanies, getTechStack } from "@/actions/brandsTechAction";
import { getFaqs } from "@/actions/faqAction";
import { getPageContent } from "@/actions/pageContentAction";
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
  const [homeContent, products, reviews, faqs, companies, techStack] =
    await Promise.all([
      getPageContent("home"),
      getProductCategories(),
      getReviews(),
      getFaqs(),
      getCompanies(),
      getTechStack(),
    ]);

  return (
    <>
      <HeroSection content={homeContent} />
      <BrandCompany companies={companies} stats={homeContent?.stats} />
      <WhatWeDoSection />
      <StudioBentoSection />
      <OurProduct products={products} />
      <HowWeShip content={homeContent} />
      <ReviewSection reviews={reviews} />
      <LanguagesAndTools tools={techStack} />
      <SmallContactSection />
      <Accordion faqs={faqs} />
    </>
  );
}
