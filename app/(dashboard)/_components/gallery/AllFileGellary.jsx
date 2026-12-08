"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Search, X } from "lucide-react";
import Image from "next/image";
import { Fragment, useMemo, useState } from "react";

export default function AllFileGellary({
  images = [],
  onSelect,
  showGallery,
  setShowGallery,
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return images;
    const q = query.trim().toLowerCase();
    return images.filter((img) => img.filename?.toLowerCase().includes(q));
  }, [images, query]);

  return (
    <Transition as={Fragment} show={Boolean(showGallery)}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => setShowGallery(false)}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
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
              className="flex max-h-[88vh] w-full max-w-5xl flex-col gap-5 overflow-hidden rounded-2xl border p-5 shadow-2xl sm:p-6"
              style={{
                background: "var(--card)",
                borderColor: "var(--border-strong)",
                color: "var(--foreground)",
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="label-mono">Media Picker</span>
                  <DialogTitle className="mt-0.5 text-lg font-semibold">
                    Select an Image or Icon
                  </DialogTitle>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGallery(false)}
                  aria-label="Close media picker"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted)]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2"
                  style={{ color: "var(--muted-foreground)" }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter media by filename..."
                  aria-label="Filter media by filename"
                  className="field-line pl-10"
                />
              </div>

              <div className="flex-1 overflow-y-auto pr-1">
                {filtered.length === 0 ? (
                  <p
                    className="py-12 text-center text-sm"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    No matching images. Upload files in Media Library first.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {filtered.map((img) => (
                      <button
                        type="button"
                        key={img._id}
                        onClick={() => onSelect(img)}
                        className="group cursor-pointer overflow-hidden rounded-xl border text-left transition-all hover:border-[var(--primary)] focus-visible:outline-2"
                        style={{
                          borderColor: "var(--border)",
                          background: "var(--muted)",
                          outlineColor: "var(--ring)",
                        }}
                      >
                        <div className="relative aspect-square w-full overflow-hidden">
                          <Image
                            src={img.url}
                            alt={img.filename || "Media asset"}
                            fill
                            sizes="(max-width: 640px) 45vw, 22vw"
                            className="object-cover transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>
                        <p
                          className="truncate px-2.5 py-2 text-xs font-medium"
                          style={{
                            background: "var(--card)",
                            color: "var(--foreground)",
                          }}
                        >
                          {img.filename}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
