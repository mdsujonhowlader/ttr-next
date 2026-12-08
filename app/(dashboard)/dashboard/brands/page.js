import { getCompanies, getTechStack } from "@/actions/brandsTechAction";
import { getImages } from "@/actions/galleryAction";
import BrandsTechManager from "./_components/BrandsTechManager";

export default async function DashboardBrandsPage() {
  const [companies, techStack, images] = await Promise.all([
    getCompanies(),
    getTechStack(),
    getImages(),
  ]);

  return (
    <BrandsTechManager
      initialCompanies={companies}
      initialTechStack={techStack}
      safeImages={images}
    />
  );
}
