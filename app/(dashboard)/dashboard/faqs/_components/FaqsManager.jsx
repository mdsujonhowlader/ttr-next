"use client";

import { deleteFaq, saveFaq, seedDefaultFaqs } from "@/actions/faqAction";
import {
  Download,
  HelpCircle,
  Loader2,
  Pencil,
  Save,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const EMPTY_FAQ = { id: "", question: "", answer: "", order: 0 };

export default function FaqsManager({ initialFaqs = [] }) {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY_FAQ);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);

  async function handleSeed() {
    setSeeding(true);
    const res = await seedDefaultFaqs();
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
    const res = await saveFaq(form);
    setSaving(false);
    if (res?.success) {
      toast.success(res.msg);
      setForm(EMPTY_FAQ);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this FAQ item?")) return;
    const res = await deleteFaq(id);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Social Proof</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            FAQs ({initialFaqs.length})
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Questions and answers displayed in the home page FAQ accordion.
          </p>
        </div>
        {initialFaqs.length === 0 && (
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
            {form.id ? "Edit FAQ" : "Add FAQ"}
          </span>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(EMPTY_FAQ)}
              className="btn-ghost px-3 py-1 text-xs"
            >
              Cancel Edit
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_120px]">
          <input
            type="text"
            placeholder="Question *"
            value={form.question}
            onChange={(e) => setForm((p) => ({ ...p, question: e.target.value }))}
            required
            className="field-line"
          />
          <input
            type="number"
            placeholder="Order"
            value={form.order}
            onChange={(e) =>
              setForm((p) => ({ ...p, order: Number(e.target.value) }))
            }
            className="field-line"
          />
        </div>
        <textarea
          rows={3}
          placeholder="Answer *"
          value={form.answer}
          onChange={(e) => setForm((p) => ({ ...p, answer: e.target.value }))}
          required
          className="field-line"
        />
        <div className="flex justify-end">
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
            {form.id ? "Update FAQ" : "Add FAQ"}
          </button>
        </div>
      </form>

      {initialFaqs.length === 0 ? (
        <div className="panel flex flex-col items-center py-14 text-center">
          <HelpCircle
            className="mb-3 size-9"
            style={{ color: "var(--muted-foreground)" }}
          />
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            No custom FAQs in MongoDB yet. Click &ldquo;Import Current Defaults&rdquo; above to edit the existing questions.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {initialFaqs.map((item, idx) => (
            <div
              key={item.id}
              className="panel flex flex-col justify-between gap-4 sm:flex-row sm:items-start"
            >
              <div className="space-y-1">
                <span className="label-mono">#{String(idx + 1).padStart(2, "0")}</span>
                <h2 className="font-sans text-base font-semibold">
                  {item.question}
                </h2>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.answer}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setForm(item)}
                  className="btn-ghost px-3 py-1.5 text-xs"
                >
                  <Pencil className="size-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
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
  );
}
