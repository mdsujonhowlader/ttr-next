import { getImages } from "@/actions/galleryAction";
import { getAllPageContent } from "@/actions/pageContentAction";
import PageContentManager from "./_components/PageContentManager";

export default async function SiteContentPage() {
  const [content, images] = await Promise.all([
    getAllPageContent(),
    getImages(),
  ]);

  return <PageContentManager initialContent={content} safeImages={images} />;
}
