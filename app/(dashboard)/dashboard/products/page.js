import { getImages } from "@/actions/galleryAction";
import { getProductCategories } from "@/actions/productAction";
import ProductsManager from "./_components/ProductsManager";

export default async function DashboardProductsPage() {
  const [categories, images] = await Promise.all([
    getProductCategories(),
    getImages(),
  ]);

  return <ProductsManager initialCategories={categories} safeImages={images} />;
}
