"use client";

import {
  deleteProductCategory,
  deleteProductItem,
  saveProductCategory,
  saveProductItem,
  seedDefaultProducts,
} from "@/actions/productAction";
import AllFileGellary from "@/app/(dashboard)/_components/gallery/AllFileGellary";
import {
  Boxes,
  Download,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ProductsManager({
  initialCategories = [],
  safeImages = [],
}) {
  const router = useRouter();
  const [seeding, setSeeding] = useState(false);
  const [savingCat, setSavingCat] = useState(false);
  const [catForm, setCatForm] = useState({
    _id: "",
    name: "",
    slug: "",
    tagline: "",
    order: 0,
  });
  const [activeCatId, setActiveCatId] = useState("");
  const [itemForm, setItemForm] = useState({
    id: "",
    contentName: "",
    description: "",
    src: "",
    tags: "",
  });
  const [savingItem, setSavingItem] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  async function handleSeed() {
    setSeeding(true);
    const res = await seedDefaultProducts();
    setSeeding(false);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Import failed");
    }
  }

  async function handleSaveCategory(e) {
    e.preventDefault();
    setSavingCat(true);
    const res = await saveProductCategory(catForm);
    setSavingCat(false);
    if (res?.success) {
      toast.success(res.msg);
      setCatForm({ _id: "", name: "", slug: "", tagline: "", order: 0 });
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  async function handleDeleteCategory(id, name) {
    if (!confirm(`Delete product category "${name}" and all its products?`)) {
      return;
    }
    const res = await deleteProductCategory(id);
    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Delete failed");
    }
  }

  async function handleSaveItem(e) {
    e.preventDefault();
    if (!activeCatId) return;
    setSavingItem(true);
    const res = await saveProductItem(activeCatId, itemForm);
    setSavingItem(false);
    if (res?.success) {
      toast.success(res.msg);
      setActiveCatId("");
      setItemForm({ id: "", contentName: "", description: "", src: "", tags: "" });
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  async function handleDeleteItem(categoryId, itemId, name) {
    if (!confirm(`Remove "${name}"?`)) return;
    const res = await deleteProductItem(categoryId, itemId);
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
          setItemForm((prev) => ({ ...prev, src: img.url }));
          setShowGallery(false);
        }}
      />

      <div className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="label-mono">Core CMS</span>
            <h1
              className="mt-1 font-sans text-2xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Product Showcase
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
              Manage the product categories and cards shown in &ldquo;Platforms built for everyday reliability&rdquo; on the home page.
            </p>
          </div>
          {initialCategories.length === 0 && (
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

        {/* Category Create/Edit Form */}
        <form onSubmit={handleSaveCategory} className="panel space-y-4">
          <div className="flex items-center justify-between">
            <span className="label-mono">
              {catForm._id ? "Edit Product Category" : "Add Product Category"}
            </span>
            {catForm._id && (
              <button
                type="button"
                onClick={() =>
                  setCatForm({ _id: "", name: "", slug: "", tagline: "", order: 0 })
                }
                className="btn-ghost px-3 py-1 text-xs"
              >
                Cancel Edit
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Category name (e.g., Operations)"
              value={catForm.name}
              onChange={(e) => setCatForm((p) => ({ ...p, name: e.target.value }))}
              required
              className="field-line"
            />
            <input
              type="text"
              placeholder="Slug (optional, e.g., operations)"
              value={catForm.slug}
              onChange={(e) => setCatForm((p) => ({ ...p, slug: e.target.value }))}
              className="field-line font-mono text-xs"
            />
            <input
              type="number"
              placeholder="Order"
              value={catForm.order}
              onChange={(e) => setCatForm((p) => ({ ...p, order: Number(e.target.value) }))}
              className="field-line"
            />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="Category tagline"
              value={catForm.tagline}
              onChange={(e) =>
                setCatForm((p) => ({ ...p, tagline: e.target.value }))
              }
              className="field-line flex-1"
            />
            <button
              type="submit"
              disabled={savingCat}
              className="btn-brand px-5 py-2.5 text-sm disabled:opacity-60"
            >
              {savingCat ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {catForm._id ? "Update Category" : "Add Category"}
            </button>
          </div>
        </form>

        {/* Categories List */}
        {initialCategories.length === 0 ? (
          <div className="panel flex flex-col items-center py-14 text-center">
            <Boxes className="mb-3 size-9" style={{ color: "var(--muted-foreground)" }} />
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              No custom product categories in MongoDB yet. The public site is currently showing built-in defaults. Click &ldquo;Import Current Defaults&rdquo; above to edit them.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {initialCategories.map((cat) => (
              <div key={cat._id} className="panel space-y-5">
                <div
                  className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div>
                    <h2
                      className="font-sans text-lg font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      {cat.name}{" "}
                      <span
                        className="font-mono text-xs font-normal"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        ({cat.contents.length} items)
                      </span>
                    </h2>
                    {cat.tagline && (
                      <p className="mt-0.5 text-sm" style={{ color: "var(--muted-foreground)" }}>
                        {cat.tagline}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCatId(cat._id);
                        setItemForm({
                          id: "",
                          contentName: "",
                          description: "",
                          src: "",
                          tags: "",
                        });
                      }}
                      className="btn-brand px-3 py-1.5 text-xs"
                    >
                      <Plus className="size-3.5" />
                      Add Product
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCatForm({
                          _id: cat._id,
                          name: cat.name,
                          slug: cat.slug,
                          tagline: cat.tagline,
                          order: cat.order || 0,
                        })
                      }
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      <Pencil className="size-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat._id, cat.name)}
                      className="btn-ghost px-3 py-1.5 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                {activeCatId === cat._id && (
                  <form
                    onSubmit={handleSaveItem}
                    className="space-y-4 rounded-xl border p-4"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                    }}
                  >
                    <span className="label-mono block">
                      {itemForm.id ? "Edit Product" : `New Product in ${cat.name}`}
                    </span>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Product title *"
                        value={itemForm.contentName}
                        onChange={(e) =>
                          setItemForm((p) => ({
                            ...p,
                            contentName: e.target.value,
                          }))
                        }
                        required
                        className="field-line"
                      />
                      <input
                        type="text"
                        placeholder="Tags (comma separated)"
                        value={itemForm.tags}
                        onChange={(e) =>
                          setItemForm((p) => ({ ...p, tags: e.target.value }))
                        }
                        className="field-line"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Short product description *"
                      value={itemForm.description}
                      onChange={(e) =>
                        setItemForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      required
                      className="field-line"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="text"
                        placeholder="Image URL or pick from Media Library"
                        value={itemForm.src}
                        onChange={(e) =>
                          setItemForm((p) => ({ ...p, src: e.target.value }))
                        }
                        className="field-line flex-1 font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setShowGallery(true)}
                        className="btn-ghost px-3.5 py-2.5 text-xs"
                      >
                        <ImageIcon className="size-3.5" />
                        Media Library
                      </button>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveCatId("")}
                        className="btn-ghost px-3.5 py-2 text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={savingItem}
                        className="btn-brand px-4 py-2 text-xs"
                      >
                        {savingItem ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <Save className="size-3.5" />
                        )}
                        Save Product
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {cat.contents.map((item) => (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-xl border"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--muted)",
                      }}
                    >
                      {item.src && (
                        <div className="relative h-36 w-full">
                          <Image
                            src={item.src}
                            alt={item.contentName}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="space-y-2 p-4">
                        <h3 className="font-sans text-sm font-semibold">
                          {item.contentName}
                        </h3>
                        <p
                          className="line-clamp-2 text-xs"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          {item.description}
                        </p>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveCatId(cat._id);
                              setItemForm({
                                id: item.id,
                                contentName: item.contentName,
                                description: item.description,
                                src: item.src || "",
                                tags: (item.tags || []).join(", "),
                              });
                            }}
                            className="btn-ghost flex-1 py-1.5 text-xs"
                          >
                            <Pencil className="size-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteItem(cat._id, item.id, item.contentName)
                            }
                            className="btn-ghost px-2.5 py-1.5 text-xs"
                            style={{ color: "var(--field-dim)" }}
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
