"use client";

import { updatePageContent } from "@/actions/pageContentAction";
import AllFileGellary from "@/app/(dashboard)/_components/gallery/AllFileGellary";
import {
  FileText,
  Home,
  ImageIcon,
  Loader2,
  Plus,
  Save,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const TABS = [
  { id: "home", label: "Home (Hero, Stats & Process)", icon: Home },
  { id: "about", label: "About & Founders", icon: Users },
  { id: "digitalMarketing", label: "Digital Marketing", icon: TrendingUp },
];

export default function PageContentManager({
  initialContent,
  safeImages = [],
}) {
  const router = useRouter();
  const [tab, setTab] = useState("home");
  const [home, setHome] = useState(initialContent.home);
  const [about, setAbout] = useState(initialContent.about);
  const [marketing, setMarketing] = useState(initialContent.digitalMarketing);
  const [saving, setSaving] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [gallerySetter, setGallerySetter] = useState(null);

  async function handleSave() {
    setSaving(true);
    const payload =
      tab === "home" ? home : tab === "about" ? about : marketing;
    const res = await updatePageContent(tab, payload);
    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to save content");
    }
  }

  function openMediaPicker(onPick) {
    setGallerySetter(() => onPick);
    setShowGallery(true);
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        showGallery={showGallery}
        setShowGallery={setShowGallery}
        onSelect={(img) => {
          if (gallerySetter) gallerySetter(img.url);
          setShowGallery(false);
        }}
      />

      <div className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="label-mono">Site Content</span>
            <h1
              className="mt-1 font-sans text-2xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Page Content Manager
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
              Edit headlines, company metrics, delivery steps, leadership bios, and marketing copy across your public pages.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="btn-brand px-5 py-2.5 text-sm disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Save className="size-4" />
            )}
            Save Current Tab
          </button>
        </div>

        <div
          role="tablist"
          className="flex flex-wrap gap-2 border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium"
                style={{
                  borderColor: active
                    ? "color-mix(in oklab, var(--primary) 45%, transparent)"
                    : "var(--border)",
                  background: active
                    ? "color-mix(in oklab, var(--primary) 14%, transparent)"
                    : "var(--card)",
                  color: active ? "var(--primary)" : "var(--muted-foreground)",
                }}
              >
                <Icon className="size-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* HOME TAB */}
        {tab === "home" && (
          <div className="space-y-6">
            <div className="panel space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="size-4" style={{ color: "var(--primary)" }} />
                <span className="label-mono">Hero Section</span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="label-mono block">Top Pill Label</label>
                  <input
                    type="text"
                    value={home.heroPill || ""}
                    onChange={(e) =>
                      setHome((p) => ({ ...p, heroPill: e.target.value }))
                    }
                    className="field-line"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="label-mono block">Booking Badge</label>
                  <input
                    type="text"
                    value={home.heroBadge || ""}
                    onChange={(e) =>
                      setHome((p) => ({ ...p, heroBadge: e.target.value }))
                    }
                    className="field-line"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="label-mono block">Headline (Primary)</label>
                  <input
                    type="text"
                    value={home.heroTitlePrimary || ""}
                    onChange={(e) =>
                      setHome((p) => ({ ...p, heroTitlePrimary: e.target.value }))
                    }
                    className="field-line"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="label-mono block">Headline (Gradient Accent)</label>
                  <input
                    type="text"
                    value={home.heroTitleAccent || ""}
                    onChange={(e) =>
                      setHome((p) => ({ ...p, heroTitleAccent: e.target.value }))
                    }
                    className="field-line"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="label-mono block">Hero Subtitle</label>
                <textarea
                  rows={3}
                  value={home.heroSubtitle || ""}
                  onChange={(e) =>
                    setHome((p) => ({ ...p, heroSubtitle: e.target.value }))
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <span className="label-mono block">Guarantee Bullets (3)</span>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {(home.guarantees || []).map((g, i) => (
                    <input
                      key={i}
                      type="text"
                      value={g}
                      onChange={(e) => {
                        const next = [...home.guarantees];
                        next[i] = e.target.value;
                        setHome((p) => ({ ...p, guarantees: next }));
                      }}
                      className="field-line"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Company Stats */}
            <div className="panel space-y-4">
              <span className="label-mono block">Company Metrics Counter Strip (4)</span>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(home.stats || []).map((stat, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border p-3.5"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                    }}
                  >
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Prefix"
                        value={stat.prefix || ""}
                        onChange={(e) => {
                          const next = [...home.stats];
                          next[i] = { ...next[i], prefix: e.target.value };
                          setHome((p) => ({ ...p, stats: next }));
                        }}
                        className="field-line"
                      />
                      <input
                        type="number"
                        placeholder="Number"
                        value={stat.numeric ?? 0}
                        onChange={(e) => {
                          const next = [...home.stats];
                          next[i] = { ...next[i], numeric: Number(e.target.value) };
                          setHome((p) => ({ ...p, stats: next }));
                        }}
                        className="field-line"
                      />
                      <input
                        type="text"
                        placeholder="Suffix (+/%/h)"
                        value={stat.suffix || ""}
                        onChange={(e) => {
                          const next = [...home.stats];
                          next[i] = { ...next[i], suffix: e.target.value };
                          setHome((p) => ({ ...p, stats: next }));
                        }}
                        className="field-line"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Label"
                      value={stat.label || ""}
                      onChange={(e) => {
                        const next = [...home.stats];
                        next[i] = { ...next[i], label: e.target.value };
                        setHome((p) => ({ ...p, stats: next }));
                      }}
                      className="field-line"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Process Steps */}
            <div className="panel space-y-4">
              <span className="label-mono block">How We Ship — Delivery Process</span>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Section Title"
                  value={home.processTitle || ""}
                  onChange={(e) =>
                    setHome((p) => ({ ...p, processTitle: e.target.value }))
                  }
                  className="field-line"
                />
                <input
                  type="text"
                  placeholder="Section Description"
                  value={home.processDescription || ""}
                  onChange={(e) =>
                    setHome((p) => ({ ...p, processDescription: e.target.value }))
                  }
                  className="field-line"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {(home.processSteps || []).map((step, i) => (
                  <div
                    key={i}
                    className="space-y-2 rounded-xl border p-3.5"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                    }}
                  >
                    <div className="grid grid-cols-[1fr_110px] gap-2">
                      <input
                        type="text"
                        placeholder="Step title"
                        value={step.title}
                        onChange={(e) => {
                          const next = [...home.processSteps];
                          next[i] = { ...next[i], title: e.target.value };
                          setHome((p) => ({ ...p, processSteps: next }));
                        }}
                        className="field-line"
                      />
                      <input
                        type="text"
                        placeholder="Duration"
                        value={step.duration}
                        onChange={(e) => {
                          const next = [...home.processSteps];
                          next[i] = { ...next[i], duration: e.target.value };
                          setHome((p) => ({ ...p, processSteps: next }));
                        }}
                        className="field-line font-mono text-xs"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={step.description}
                      onChange={(e) => {
                        const next = [...home.processSteps];
                        next[i] = { ...next[i], description: e.target.value };
                        setHome((p) => ({ ...p, processSteps: next }));
                      }}
                      className="field-line"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ABOUT TAB */}
        {tab === "about" && (
          <div className="space-y-6">
            <div className="panel space-y-4">
              <span className="label-mono block">About Hero & Mission</span>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Hero primary title"
                  value={about.heroTitlePrimary || ""}
                  onChange={(e) =>
                    setAbout((p) => ({ ...p, heroTitlePrimary: e.target.value }))
                  }
                  className="field-line"
                />
                <input
                  type="text"
                  placeholder="Hero accent title"
                  value={about.heroTitleAccent || ""}
                  onChange={(e) =>
                    setAbout((p) => ({ ...p, heroTitleAccent: e.target.value }))
                  }
                  className="field-line"
                />
              </div>
              <textarea
                rows={3}
                placeholder="About hero description"
                value={about.heroDescription || ""}
                onChange={(e) =>
                  setAbout((p) => ({ ...p, heroDescription: e.target.value }))
                }
                className="field-line"
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Headquarters caption"
                  value={about.headquarters || ""}
                  onChange={(e) =>
                    setAbout((p) => ({ ...p, headquarters: e.target.value }))
                  }
                  className="field-line"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Team hero image URL"
                    value={about.heroImage || ""}
                    onChange={(e) =>
                      setAbout((p) => ({ ...p, heroImage: e.target.value }))
                    }
                    className="field-line flex-1 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      openMediaPicker((url) =>
                        setAbout((p) => ({ ...p, heroImage: url }))
                      )
                    }
                    className="btn-ghost px-3 text-xs"
                  >
                    <ImageIcon className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="panel space-y-4">
              <div className="flex items-center justify-between">
                <span className="label-mono">Founders & Leadership Team</span>
                <button
                  type="button"
                  onClick={() =>
                    setAbout((p) => ({
                      ...p,
                      founders: [
                        ...(p.founders || []),
                        { name: "", role: "", image: "", body: "", quote: "" },
                      ],
                    }))
                  }
                  className="btn-ghost px-3 py-1.5 text-xs"
                >
                  <Plus className="size-3.5" />
                  Add Team Member
                </button>
              </div>
              <div className="space-y-4">
                {(about.founders || []).map((member, i) => (
                  <div
                    key={i}
                    className="space-y-3 rounded-xl border p-4"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                    }}
                  >
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                      <input
                        type="text"
                        placeholder="Full name"
                        value={member.name}
                        onChange={(e) => {
                          const next = [...about.founders];
                          next[i] = { ...next[i], name: e.target.value };
                          setAbout((p) => ({ ...p, founders: next }));
                        }}
                        className="field-line"
                      />
                      <input
                        type="text"
                        placeholder="Role (e.g., Co-Founder & CTO)"
                        value={member.role}
                        onChange={(e) => {
                          const next = [...about.founders];
                          next[i] = { ...next[i], role: e.target.value };
                          setAbout((p) => ({ ...p, founders: next }));
                        }}
                        className="field-line"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Photo URL"
                          value={member.image}
                          onChange={(e) => {
                            const next = [...about.founders];
                            next[i] = { ...next[i], image: e.target.value };
                            setAbout((p) => ({ ...p, founders: next }));
                          }}
                          className="field-line flex-1 font-mono text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            openMediaPicker((url) => {
                              const next = [...about.founders];
                              next[i] = { ...next[i], image: url };
                              setAbout((p) => ({ ...p, founders: next }));
                            })
                          }
                          className="btn-ghost px-2.5 text-xs"
                        >
                          <ImageIcon className="size-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setAbout((p) => ({
                              ...p,
                              founders: p.founders.filter((_, idx) => idx !== i),
                            }))
                          }
                          className="btn-ghost px-2.5 text-xs"
                          style={{ color: "var(--field-dim)" }}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Bio / perspective"
                      value={member.body}
                      onChange={(e) => {
                        const next = [...about.founders];
                        next[i] = { ...next[i], body: e.target.value };
                        setAbout((p) => ({ ...p, founders: next }));
                      }}
                      className="field-line"
                    />
                    <input
                      type="text"
                      placeholder="Pull quote"
                      value={member.quote}
                      onChange={(e) => {
                        const next = [...about.founders];
                        next[i] = { ...next[i], quote: e.target.value };
                        setAbout((p) => ({ ...p, founders: next }));
                      }}
                      className="field-line"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* DIGITAL MARKETING TAB */}
        {tab === "digitalMarketing" && (
          <div className="panel space-y-5">
            <span className="label-mono block">Growth & Digital Marketing Page</span>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <input
                type="text"
                placeholder="Hero primary title"
                value={marketing.heroTitlePrimary || ""}
                onChange={(e) =>
                  setMarketing((p) => ({
                    ...p,
                    heroTitlePrimary: e.target.value,
                  }))
                }
                className="field-line"
              />
              <input
                type="text"
                placeholder="Hero accent title"
                value={marketing.heroTitleAccent || ""}
                onChange={(e) =>
                  setMarketing((p) => ({ ...p, heroTitleAccent: e.target.value }))
                }
                className="field-line"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Hero description"
              value={marketing.heroDescription || ""}
              onChange={(e) =>
                setMarketing((p) => ({ ...p, heroDescription: e.target.value }))
              }
              className="field-line"
            />
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Hero image URL"
                value={marketing.heroImage || ""}
                onChange={(e) =>
                  setMarketing((p) => ({ ...p, heroImage: e.target.value }))
                }
                className="field-line flex-1 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  openMediaPicker((url) =>
                    setMarketing((p) => ({ ...p, heroImage: url }))
                  )
                }
                className="btn-ghost px-3.5 text-xs"
              >
                <ImageIcon className="size-3.5" />
                Media Library
              </button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="label-mono">Why Teams Choose Us (Bullets)</span>
                <button
                  type="button"
                  onClick={() =>
                    setMarketing((p) => ({
                      ...p,
                      reasons: [...(p.reasons || []), ""],
                    }))
                  }
                  className="btn-ghost px-3 py-1 text-xs"
                >
                  <Plus className="size-3.5" />
                  Add Bullet
                </button>
              </div>
              {(marketing.reasons || []).map((reason, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => {
                      const next = [...marketing.reasons];
                      next[i] = e.target.value;
                      setMarketing((p) => ({ ...p, reasons: next }));
                    }}
                    className="field-line flex-1"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setMarketing((p) => ({
                        ...p,
                        reasons: p.reasons.filter((_, idx) => idx !== i),
                      }))
                    }
                    className="btn-ghost px-3 text-xs"
                    style={{ color: "var(--field-dim)" }}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
