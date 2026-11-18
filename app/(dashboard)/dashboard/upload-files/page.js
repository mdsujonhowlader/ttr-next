import GalleryWrapper from "../../_components/gallery/GalleryWrapper";
import { getImages } from "@/actions/galleryAction";

export default async function UploadFilePages() {
  const images = await getImages();

  return (
    <div className="z-20">
      <div className="space-y-6">
        <GalleryWrapper initialImages={images} />
      </div>
    </div>
  );
}
