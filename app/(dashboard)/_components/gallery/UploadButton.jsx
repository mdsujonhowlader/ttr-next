"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import UploadModal from "./UploadModal";

export default function UploadButton({ onUploadSuccess }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <UploadModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        onUploadSuccess={onUploadSuccess}
      />
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn-brand px-4 py-2.5 text-sm"
      >
        <Upload className="size-4" aria-hidden="true" />
        <span>Upload image</span>
      </button>
    </>
  );
}
