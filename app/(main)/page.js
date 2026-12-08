import { getCompanies, getTechStack } from "@/actions/brandsTechAction";
import { getFaqs } from "@/actions/faqAction";
import { getPageContent } from "@/actions/pageContentAction";
import { getProductCategories } from "@/actions/productAction";
import { getAllProjects } from "@/actions/projectsAction";
import { getReviews } from "@/actions/reviewAction";
import BrandCompany from "@/components/BrandCompany";
import Accordion from "@/components/general-questions/Accordion";
import HeroSection from "@/components/HeroSection";
import EngineerThoughtsSection from "@/components/home/EngineerThoughtsSection";
import TodaysWorldSecuritySection from "@/components/home/TodaysWorldSecuritySection";
import WhatWeDeliverCarousel from "@/components/home/WhatWeDeliverCarousel";
import LanguagesAndTools from "@/components/LanguagesAndTools";
import OurProduct from "@/components/OurProduct";
import ReviewSection from "@/components/ReviewSection";
import WhatWeDoSection from "@/components/services/WhatWeDoSection";
import SmallContactSection from "@/components/SmallContactSection";

export default async function Home() {
  const [
    homeContent,
    aboutContent,
    products,
    projects,
    reviews,
    faqs,
    companies,
    techStack,
  ] = await Promise.all([
    getPageContent("home"),
    getPageContent("about"),
    getProductCategories(),
    getAllProjects(),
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
      <WhatWeDeliverCarousel projects={projects} />
      <TodaysWorldSecuritySection />
      <OurProduct products={products} />
      <EngineerThoughtsSection
        homeContent={homeContent}
        aboutContent={aboutContent}
      />
      <ReviewSection reviews={reviews} />
      <LanguagesAndTools tools={techStack} />
      <SmallContactSection />
      <Accordion faqs={faqs} />
    </>
  );
}
