"use client";

import {
  deleteReview,
  saveReview,
  seedDefaultReviews,
} from "@/actions/reviewAction";
import AllFileGellary from "@/app/(dashboard)/_components/gallery/AllFileGellary";
import {
  Download,
  ImageIcon,
  Loader2,
  MessageSquareQuote,
  Pencil,
  Save,
  Star,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const EMPTY_FORM = {
  id: "",
  name: "",
  designation: "",
  company: "",
  src: "",
  reviewDes: "",
  rating: 5,
  order: 0,
};

export default function ReviewsManager({
  initialReviews = [],
  safeImages = [],
}) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  async function handleSeed() {
    setSeeding(true);
    const res = await seedDefaultReviews();
    setSeeding(false);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Import failed");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const res = await saveReview(form);
    setSaving(false);
    if (res?.success) {
      toast.success(res.msg);
      setForm(EMPTY_FORM);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  async function handleDelete(id, name) {
    if (!confirm(`Delete review from "${name}"?`)) return;
    const res = await deleteReview(id);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        showGallery={showGallery}
        setShowGallery={setShowGallery}
        onSelect={(img) => {
          setForm((p) => ({ ...p, src: img.url }));
          setShowGallery(false);
        }}
      />

      <div className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="label-mono">Social Proof</span>
            <h1
              className="mt-1 font-sans text-2xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Client Reviews ({initialReviews.length})
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
              Testimonials displayed on the home page and `/about`.
            </p>
          </div>
          {initialReviews.length === 0 && (
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className="btn-brand px-4 py-2.5 text-sm disabled:opacity-60"
            >
              {seeding ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Download className="size-4" />
              )}
              Import Current Defaults
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="label-mono">
              {form.id ? "Edit Testimonial" : "Add Client Testimonial"}
            </span>
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="btn-ghost px-3 py-1 text-xs"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Client name *"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              required
              className="field-line"
            />
            <input
              type="text"
              placeholder="Role / Designation *"
              value={form.designation}
              onChange={(e) =>
                setForm((p) => ({ ...p, designation: e.target.value }))
              }
              required
              className="field-line"
            />
            <input
              type="text"
              placeholder="Company *"
              value={form.company}
              onChange={(e) =>
                setForm((p) => ({ ...p, company: e.target.value }))
              }
              required
              className="field-line"
            />
          </div>

          <textarea
            rows={3}
            placeholder="Client review quote *"
            value={form.reviewDes}
            onChange={(e) =>
              setForm((p) => ({ ...p, reviewDes: e.target.value }))
            }
            required
            className="field-line"
          />

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              placeholder="Avatar URL (optional)"
              value={form.src}
              onChange={(e) => setForm((p) => ({ ...p, src: e.target.value }))}
              className="field-line flex-1 font-mono text-xs"
            />
            <button
              type="button"
              onClick={() => setShowGallery(true)}
              className="btn-ghost px-3.5 py-2.5 text-xs"
            >
              <ImageIcon className="size-3.5" />
              Pick Avatar
            </button>
            <select
              aria-label="Rating"
              value={form.rating}
              onChange={(e) =>
                setForm((p) => ({ ...p, rating: Number(e.target.value) }))
              }
              className="field-line w-auto"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Stars
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={saving}
              className="btn-brand px-5 py-2.5 text-sm disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {form.id ? "Update Review" : "Add Review"}
            </button>
          </div>
        </form>

        {initialReviews.length === 0 ? (
          <div className="panel flex flex-col items-center py-14 text-center">
            <MessageSquareQuote
              className="mb-3 size-9"
              style={{ color: "var(--muted-foreground)" }}
            />
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              No reviews in MongoDB yet. Import defaults above or add a new review.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {initialReviews.map((review) => (
              <div key={review.id} className="panel flex flex-col justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Image
                        src={review.src || "/review/icon.webp"}
                        alt={review.name}
                        width={40}
                        height={40}
                        className="size-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold">{review.name}</p>
                        <p
                          className="font-mono text-xs"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {review.designation} · {review.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating || 5 }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    &ldquo;{review.reviewDes}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setForm(review)}
                    className="btn-ghost px-3 py-1.5 text-xs"
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(review.id, review.name)}
                    className="btn-ghost px-3 py-1.5 text-xs"
                    style={{ color: "var(--field-dim)" }}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
