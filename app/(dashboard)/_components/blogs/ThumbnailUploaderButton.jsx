"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import AllFileGellary from "../gallery/AllFileGellary";

export default function ThumbnailUpload({
  safeImages,
  selectedImage,
  setSelectedImage,
}) {
  const [showGallery, setShowGallery] = useState(false);

  return (
    <>
      <AllFileGellary
        images={safeImages}
        setShowGallery={setShowGallery}
        onSelect={(image) => {
          setSelectedImage(image);
          setShowGallery(false);
        }}
        showGallery={showGallery}
      />

      <div className="space-y-2">
        <span className="label-mono block">Blog Thumbnail *</span>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setShowGallery(true)}
            className="btn-ghost px-4 py-2.5 text-sm"
          >
            <ImageIcon className="size-4" aria-hidden="true" />
            {selectedImage ? "Change thumbnail" : "Choose from Media Library"}
          </button>
          {selectedImage?.url && (
            <div
              className="relative h-20 w-32 overflow-hidden rounded-lg border"
              style={{ borderColor: "var(--primary)" }}
            >
              <Image
                src={selectedImage.url}
                alt={selectedImage.filename || "Selected blog thumbnail"}
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>
        <input
          name="imageId"
          type="hidden"
          value={selectedImage?._id || ""}
        />
      </div>
    </>
  );
}
