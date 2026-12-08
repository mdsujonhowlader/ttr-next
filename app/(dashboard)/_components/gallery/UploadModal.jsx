"use client";

import { uploadImages } from "@/actions/galleryAction";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Loader2, UploadCloud, X } from "lucide-react";
import { Fragment, useRef, useState } from "react";
import toast from "react-hot-toast";

export default function UploadModal({ isOpen, setIsOpen, onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  async function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);
    try {
      const res = await uploadImages(formData);
      if (res?.success) {
        toast.success("Image uploaded successfully");
        if (onUploadSuccess) await onUploadSuccess(res);
        setIsOpen(false);
      } else {
        toast.error(res?.error || res?.msg || "Upload failed");
      }
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => !uploading && setIsOpen(false)}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/65 backdrop-blur-xs" />
        </TransitionChild>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <DialogPanel
              className="w-full max-w-lg space-y-6 rounded-2xl border p-6 shadow-2xl sm:p-8"
              style={{
                background: "var(--card)",
                borderColor: "var(--border-strong)",
                color: "var(--foreground)",
              }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="label-mono">Cloudinary Upload</span>
                  <DialogTitle className="mt-1 text-lg font-semibold">
                    Upload Image
                  </DialogTitle>
                </div>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => setIsOpen(false)}
                  aria-label="Close upload modal"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)] disabled:opacity-50"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center"
                style={{
                  borderColor: "var(--border-strong)",
                  background: "var(--muted)",
                }}
              >
                <div
                  className="flex size-12 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: "var(--border-strong)",
                    background: "var(--card)",
                    color: "var(--primary)",
                  }}
                >
                  {uploading ? (
                    <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <UploadCloud className="size-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {uploading ? "Uploading to Cloudinary..." : "Choose an image to upload"}
                  </p>
                  <p
                    className="mt-1 font-mono text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    JPEG, PNG, WebP, GIF, AVIF, SVG · Max 5 MB
                  </p>
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleFileSelect}
                  disabled={uploading}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  disabled={uploading}
                  className="btn-brand mt-1 px-4 py-2 text-sm disabled:opacity-60"
                >
                  {uploading ? "Uploading..." : "Browse file"}
                </button>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => setIsOpen(false)}
                  className="btn-ghost px-4 py-2 text-sm disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
