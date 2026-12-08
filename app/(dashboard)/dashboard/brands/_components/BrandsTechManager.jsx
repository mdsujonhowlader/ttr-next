"use client";

import {
  deleteCompany,
  deleteTechStackItem,
  saveCompany,
  saveTechStackItem,
  seedDefaultCompanies,
  seedDefaultTechStack,
} from "@/actions/brandsTechAction";
import AllFileGellary from "@/app/(dashboard)/_components/gallery/AllFileGellary";
import {
  Award,
  Cpu,
  Download,
  ImageIcon,
  Loader2,
  Pencil,
  Save,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const EMPTY_COMPANY = { id: "", name: "", logo: "", url: "", order: 0 };
const EMPTY_TECH = {
  id: "",
  name: "",
  category: "Frontend",
  lightLogo: "",
  darkLogo: "",
  invertDark: false,
  order: 0,
};

export default function BrandsTechManager({
  initialCompanies = [],
  initialTechStack = [],
  safeImages = [],
}) {
  const router = useRouter();
  const [tab, setTab] = useState("companies");
  const [companyForm, setCompanyForm] = useState(EMPTY_COMPANY);
  const [techForm, setTechForm] = useState(EMPTY_TECH);
  const [saving, setSaving] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [galleryField, setGalleryField] = useState("company");

  async function handleSaveCompany(e) {
    e.preventDefault();
    setSaving(true);
    const res = await saveCompany(companyForm);
    setSaving(false);
    if (res?.success) {
      toast.success(res.msg);
      setCompanyForm(EMPTY_COMPANY);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  async function handleSaveTech(e) {
    e.preventDefault();
    setSaving(true);
    const res = await saveTechStackItem(techForm);
    setSaving(false);
    if (res?.success) {
      toast.success(res.msg);
      setTechForm(EMPTY_TECH);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Save failed");
    }
  }

  function handleSelectImage(img) {
    if (galleryField === "company") {
      setCompanyForm((p) => ({ ...p, logo: img.url }));
    } else if (galleryField === "techLight") {
      setTechForm((p) => ({ ...p, lightLogo: img.url }));
    } else if (galleryField === "techDark") {
      setTechForm((p) => ({ ...p, darkLogo: img.url }));
    }
    setShowGallery(false);
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        showGallery={showGallery}
        setShowGallery={setShowGallery}
        onSelect={handleSelectImage}
      />

      <div className="space-y-6">
        <div>
          <span className="label-mono">Social Proof & Engineering</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Partner Logos & Tech Stack
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Manage trusted partner logos in the marquee and the technology stack grid on the home page.
          </p>
        </div>

        <div
          role="tablist"
          className="flex gap-2 border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "companies"}
            onClick={() => setTab("companies")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium"
            style={{
              borderColor:
                tab === "companies"
                  ? "color-mix(in oklab, var(--primary) 45%, transparent)"
                  : "var(--border)",
              background:
                tab === "companies"
                  ? "color-mix(in oklab, var(--primary) 14%, transparent)"
                  : "var(--card)",
              color:
                tab === "companies"
                  ? "var(--primary)"
                  : "var(--muted-foreground)",
            }}
          >
            <Award className="size-3.5" />
            Partner Logos ({initialCompanies.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "tech"}
            onClick={() => setTab("tech")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium"
            style={{
              borderColor:
                tab === "tech"
                  ? "color-mix(in oklab, var(--primary) 45%, transparent)"
                  : "var(--border)",
              background:
                tab === "tech"
                  ? "color-mix(in oklab, var(--primary) 14%, transparent)"
                  : "var(--card)",
              color:
                tab === "tech" ? "var(--primary)" : "var(--muted-foreground)",
            }}
          >
            <Cpu className="size-3.5" />
            Tech Stack ({initialTechStack.length})
          </button>
        </div>

        {tab === "companies" && (
          <div className="space-y-6">
            {initialCompanies.length === 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await seedDefaultCompanies();
                    if (res?.success) {
                      toast.success(res.msg);
                      router.refresh();
                    } else toast.error(res?.error || "Import failed");
                  }}
                  className="btn-brand px-4 py-2 text-xs"
                >
                  <Download className="size-3.5" />
                  Import Default Partner Logos
                </button>
              </div>
            )}

            <form onSubmit={handleSaveCompany} className="panel space-y-4">
              <span className="label-mono block">
                {companyForm.id ? "Edit Partner Logo" : "Add Partner Logo"}
              </span>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Company name *"
                  value={companyForm.name}
                  onChange={(e) =>
                    setCompanyForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="field-line"
                />
                <input
                  type="url"
                  placeholder="Website URL (optional)"
                  value={companyForm.url}
                  onChange={(e) =>
                    setCompanyForm((p) => ({ ...p, url: e.target.value }))
                  }
                  className="field-line font-mono text-xs"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  placeholder="Logo image URL *"
                  value={companyForm.logo}
                  onChange={(e) =>
                    setCompanyForm((p) => ({ ...p, logo: e.target.value }))
                  }
                  required
                  className="field-line flex-1 font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    setGalleryField("company");
                    setShowGallery(true);
                  }}
                  className="btn-ghost px-3.5 py-2.5 text-xs"
                >
                  <ImageIcon className="size-3.5" />
                  Media Library
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-brand px-5 py-2.5 text-sm"
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Save className="size-4" />
                  )}
                  Save Logo
                </button>
              </div>
            </form>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {initialCompanies.map((c) => (
                <div
                  key={c.id}
                  className="panel flex flex-col items-center gap-3 p-4 text-center"
                >
                  <div
                    className="relative flex h-16 w-full items-center justify-center rounded-lg border p-3"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                    }}
                  >
                    <Image
                      src={c.logo}
                      alt={c.name}
                      width={120}
                      height={48}
                      className="max-h-9 w-auto object-contain dark:invert"
                    />
                  </div>
                  <p className="text-sm font-medium">{c.name}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCompanyForm(c)}
                      className="btn-ghost px-2.5 py-1 text-xs"
                    >
                      <Pencil className="size-3" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm(`Delete ${c.name}?`)) return;
                        const res = await deleteCompany(c.id);
                        if (res?.success) {
                          toast.success(res.msg);
                          router.refresh();
                        }
                      }}
                      className="btn-ghost px-2.5 py-1 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "tech" && (
          <div className="space-y-6">
            {initialTechStack.length === 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await seedDefaultTechStack();
                    if (res?.success) {
                      toast.success(res.msg);
                      router.refresh();
                    } else toast.error(res?.error || "Import failed");
                  }}
                  className="btn-brand px-4 py-2 text-xs"
                >
                  <Download className="size-3.5" />
                  Import Default Tech Stack (16 tools)
                </button>
              </div>
            )}

            <form onSubmit={handleSaveTech} className="panel space-y-4">
              <span className="label-mono block">
                {techForm.id ? "Edit Technology" : "Add Technology"}
              </span>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <input
                  type="text"
                  placeholder="Name (e.g., Next.js) *"
                  value={techForm.name}
                  onChange={(e) =>
                    setTechForm((p) => ({ ...p, name: e.target.value }))
                  }
                  required
                  className="field-line"
                />
                <select
                  value={techForm.category}
                  onChange={(e) =>
                    setTechForm((p) => ({ ...p, category: e.target.value }))
                  }
                  className="field-line"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Data & Cloud">Data & Cloud</option>
                </select>
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(techForm.invertDark)}
                    onChange={(e) =>
                      setTechForm((p) => ({ ...p, invertDark: e.target.checked }))
                    }
                    className="size-4 accent-[var(--primary)]"
                  />
                  Invert icon in Dark Mode
                </label>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Light icon URL *"
                    value={techForm.lightLogo}
                    onChange={(e) =>
                      setTechForm((p) => ({ ...p, lightLogo: e.target.value }))
                    }
                    required
                    className="field-line flex-1 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryField("techLight");
                      setShowGallery(true);
                    }}
                    className="btn-ghost px-3 text-xs"
                  >
                    <ImageIcon className="size-3.5" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Dark icon URL (optional)"
                    value={techForm.darkLogo}
                    onChange={(e) =>
                      setTechForm((p) => ({ ...p, darkLogo: e.target.value }))
                    }
                    className="field-line flex-1 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setGalleryField("techDark");
                      setShowGallery(true);
                    }}
                    className="btn-ghost px-3 text-xs"
                  >
                    <ImageIcon className="size-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                {techForm.id && (
                  <button
                    type="button"
                    onClick={() => setTechForm(EMPTY_TECH)}
                    className="btn-ghost px-3.5 py-2 text-xs"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-brand px-5 py-2 text-sm"
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Save className="size-4" />
                  )}
                  Save Tool
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {initialTechStack.map((item) => (
                <div
                  key={item.id}
                  className="panel flex items-center justify-between gap-3 p-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Image
                      src={item.imageSrc?.light || "/file.svg"}
                      alt={item.name}
                      width={24}
                      height={24}
                      className={`size-6 shrink-0 object-contain ${
                        item.invertDark ? "dark:invert" : ""
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p
                        className="font-mono text-[11px]"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {item.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        setTechForm({
                          id: item.id,
                          name: item.name,
                          category: item.category,
                          lightLogo: item.imageSrc?.light || "",
                          darkLogo: item.imageSrc?.dark || "",
                          invertDark: Boolean(item.invertDark),
                          order: item.order || 0,
                        })
                      }
                      className="btn-ghost px-2 py-1 text-xs"
                    >
                      <Pencil className="size-3" />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm(`Delete ${item.name}?`)) return;
                        const res = await deleteTechStackItem(item.id);
                        if (res?.success) {
                          toast.success(res.msg);
                          router.refresh();
                        }
                      }}
                      className="btn-ghost px-2 py-1 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
