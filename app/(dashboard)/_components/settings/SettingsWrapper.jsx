"use client";

import { updateSiteSettings } from "@/actions/siteSettingsAction";
import {
  Globe,
  ImageIcon,
  Loader2,
  Megaphone,
  MessageCircle,
  Palette,
  Phone,
  Plus,
  Save,
  Share2,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AllFileGellary from "../gallery/AllFileGellary";

const TABS = [
  { id: "brand", label: "Brand & SEO", icon: Palette },
  { id: "announcement", label: "Banner & Status", icon: Megaphone },
  { id: "contact", label: "Contact & Booking", icon: Phone },
  { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { id: "socials", label: "Social Links", icon: Share2 },
];

export default function SettingsWrapper({ safeImages = [], initialSettings }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("brand");
  const [form, setForm] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [showGallery, setShowGallery] = useState(false);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    const res = await updateSiteSettings(form);
    setSaving(false);

    if (res?.success) {
      toast.success(res.msg);
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to save settings");
    }
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateNested(section, key, value) {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  }

  function updateTopic(index, key, value) {
    setForm((prev) => {
      const next = [...(prev.whatsapp?.topics || [])];
      next[index] = { ...next[index], [key]: value };
      return {
        ...prev,
        whatsapp: { ...prev.whatsapp, topics: next },
      };
    });
  }

  function addTopic() {
    setForm((prev) => ({
      ...prev,
      whatsapp: {
        ...prev.whatsapp,
        topics: [
          ...(prev.whatsapp?.topics || []),
          { label: "", message: "" },
        ],
      },
    }));
  }

  function removeTopic(index) {
    setForm((prev) => ({
      ...prev,
      whatsapp: {
        ...prev.whatsapp,
        topics: (prev.whatsapp?.topics || []).filter((_, i) => i !== index),
      },
    }));
  }

  return (
    <>
      <AllFileGellary
        images={safeImages}
        showGallery={showGallery}
        setShowGallery={setShowGallery}
        onSelect={(img) => {
          updateField("headerLogo", img.url);
          setShowGallery(false);
        }}
      />

      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="label-mono">System Configuration</span>
            <h1
              className="mt-1 font-sans text-2xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Site Settings
            </h1>
            <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
              Changes here update your public header, footer, WhatsApp widget, contact page, and SEO metadata live.
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="btn-brand px-5 py-2.5 text-sm disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Saving...
              </>
            ) : (
              <>
                <Save className="size-4" aria-hidden="true" />
                Save All Settings
              </>
            )}
          </button>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Site settings sections"
          className="flex flex-wrap gap-2 border-b pb-3"
          style={{ borderColor: "var(--border)" }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors"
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
                <Icon className="size-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Brand & SEO */}
        {activeTab === "brand" && (
          <div className="panel space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="siteName" className="label-mono block">
                  Company / Site Name
                </label>
                <input
                  id="siteName"
                  type="text"
                  value={form.siteName || ""}
                  onChange={(e) => updateField("siteName", e.target.value)}
                  className="field-line"
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="seoTitle" className="label-mono block">
                  Default SEO Title
                </label>
                <input
                  id="seoTitle"
                  type="text"
                  value={form.seoTitle || ""}
                  onChange={(e) => updateField("seoTitle", e.target.value)}
                  className="field-line"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="tagline" className="label-mono block">
                Footer Brand Description
              </label>
              <textarea
                id="tagline"
                rows={3}
                value={form.tagline || ""}
                onChange={(e) => updateField("tagline", e.target.value)}
                className="field-line"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="seoDescription" className="label-mono block">
                Default SEO Meta Description
              </label>
              <textarea
                id="seoDescription"
                rows={2}
                value={form.seoDescription || ""}
                onChange={(e) => updateField("seoDescription", e.target.value)}
                className="field-line"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="primaryColor" className="label-mono block">
                  Primary Brand Color (Dark Accent)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    aria-label="Pick primary color"
                    value={form.primaryColor || "#34d399"}
                    onChange={(e) => updateField("primaryColor", e.target.value)}
                    className="h-11 w-14 cursor-pointer rounded-lg border bg-transparent p-1"
                    style={{ borderColor: "var(--border-strong)" }}
                  />
                  <input
                    id="primaryColor"
                    type="text"
                    value={form.primaryColor || ""}
                    onChange={(e) => updateField("primaryColor", e.target.value)}
                    className="field-line font-mono text-xs"
                    placeholder="#34d399"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="accentColor" className="label-mono block">
                  Strong Accent Color
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    aria-label="Pick accent color"
                    value={form.accentColor || "#10b981"}
                    onChange={(e) => updateField("accentColor", e.target.value)}
                    className="h-11 w-14 cursor-pointer rounded-lg border bg-transparent p-1"
                    style={{ borderColor: "var(--border-strong)" }}
                  />
                  <input
                    id="accentColor"
                    type="text"
                    value={form.accentColor || ""}
                    onChange={(e) => updateField("accentColor", e.target.value)}
                    className="field-line font-mono text-xs"
                    placeholder="#10b981"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="label-mono block">Custom Header Logo (Optional)</span>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowGallery(true)}
                  className="btn-ghost px-4 py-2 text-xs"
                >
                  <ImageIcon className="size-3.5" aria-hidden="true" />
                  Choose from Media Library
                </button>
                {form.headerLogo && (
                  <>
                    <div
                      className="relative h-10 w-28 overflow-hidden rounded-lg border p-1"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--muted)",
                      }}
                    >
                      <Image
                        src={form.headerLogo}
                        alt="Header logo preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => updateField("headerLogo", "")}
                      className="btn-ghost px-3 py-2 text-xs"
                      style={{ color: "var(--field-dim)" }}
                    >
                      Use default SVG mark
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Announcement Bar & Status */}
        {activeTab === "announcement" && (
          <div className="panel space-y-6">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={Boolean(form.announcementBar?.enabled)}
                onChange={(e) =>
                  updateNested("announcementBar", "enabled", e.target.checked)
                }
                className="size-4 accent-[var(--primary)]"
              />
              <span className="text-sm font-medium">
                Show top announcement bar across the public website
              </span>
            </label>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="ann-badge" className="label-mono block">
                  Badge Label
                </label>
                <input
                  id="ann-badge"
                  type="text"
                  value={form.announcementBar?.badge || ""}
                  onChange={(e) =>
                    updateNested("announcementBar", "badge", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="ann-cta" className="label-mono block">
                  CTA Link Text
                </label>
                <input
                  id="ann-cta"
                  type="text"
                  value={form.announcementBar?.ctaLabel || ""}
                  onChange={(e) =>
                    updateNested("announcementBar", "ctaLabel", e.target.value)
                  }
                  className="field-line"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="ann-text" className="label-mono block">
                  Desktop Announcement Text
                </label>
                <input
                  id="ann-text"
                  type="text"
                  value={form.announcementBar?.text || ""}
                  onChange={(e) =>
                    updateNested("announcementBar", "text", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="ann-mobile" className="label-mono block">
                  Mobile Announcement Text
                </label>
                <input
                  id="ann-mobile"
                  type="text"
                  value={form.announcementBar?.mobileText || ""}
                  onChange={(e) =>
                    updateNested("announcementBar", "mobileText", e.target.value)
                  }
                  className="field-line"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="space-y-2">
                <label htmlFor="ann-href" className="label-mono block">
                  CTA Destination Path / URL
                </label>
                <input
                  id="ann-href"
                  type="text"
                  value={form.announcementBar?.ctaHref || ""}
                  onChange={(e) =>
                    updateNested("announcementBar", "ctaHref", e.target.value)
                  }
                  className="field-line font-mono text-xs"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="availability" className="label-mono block">
                  Footer Availability Status
                </label>
                <input
                  id="availability"
                  type="text"
                  value={form.availabilityStatus || ""}
                  onChange={(e) =>
                    updateField("availabilityStatus", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="heroBadge" className="label-mono block">
                  Hero Booking Pill
                </label>
                <input
                  id="heroBadge"
                  type="text"
                  value={form.heroBadge || ""}
                  onChange={(e) => updateField("heroBadge", e.target.value)}
                  className="field-line"
                />
              </div>
            </div>
          </div>
        )}

        {/* Contact & Booking */}
        {activeTab === "contact" && (
          <div className="panel space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-email" className="label-mono block">
                  Contact Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.contact?.email || ""}
                  onChange={(e) =>
                    updateNested("contact", "email", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-phone" className="label-mono block">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="text"
                  value={form.contact?.phone || ""}
                  onChange={(e) =>
                    updateNested("contact", "phone", e.target.value)
                  }
                  className="field-line"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-office" className="label-mono block">
                  Office Address (Contact Page)
                </label>
                <input
                  id="contact-office"
                  type="text"
                  value={form.contact?.officeAddress || ""}
                  onChange={(e) =>
                    updateNested("contact", "officeAddress", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-short" className="label-mono block">
                  Short Location (Footer)
                </label>
                <input
                  id="contact-short"
                  type="text"
                  value={form.contact?.shortLocation || ""}
                  onChange={(e) =>
                    updateNested("contact", "shortLocation", e.target.value)
                  }
                  className="field-line"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="contact-hours" className="label-mono block">
                  Work Hours
                </label>
                <input
                  id="contact-hours"
                  type="text"
                  value={form.contact?.workHours || ""}
                  onChange={(e) =>
                    updateNested("contact", "workHours", e.target.value)
                  }
                  className="field-line"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="booking-url" className="label-mono block">
                  Discovery Call Booking URL
                </label>
                <input
                  id="booking-url"
                  type="url"
                  value={form.bookingUrl || ""}
                  onChange={(e) => updateField("bookingUrl", e.target.value)}
                  className="field-line font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="map-url" className="label-mono block">
                Google Maps Embed URL
              </label>
              <input
                id="map-url"
                type="url"
                value={form.contact?.mapEmbedUrl || ""}
                onChange={(e) =>
                  updateNested("contact", "mapEmbedUrl", e.target.value)
                }
                className="field-line font-mono text-xs"
              />
            </div>
          </div>
        )}

        {/* WhatsApp */}
        {activeTab === "whatsapp" && (
          <div className="panel space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="wa-number" className="label-mono block">
                  WhatsApp Number (digits with country code, no +)
                </label>
                <input
                  id="wa-number"
                  type="text"
                  inputMode="numeric"
                  value={form.whatsapp?.number || ""}
                  onChange={(e) =>
                    updateNested("whatsapp", "number", e.target.value)
                  }
                  placeholder="8801797125469"
                  className="field-line font-mono text-xs"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="wa-display" className="label-mono block">
                  Formatted Display Number
                </label>
                <input
                  id="wa-display"
                  type="text"
                  value={form.whatsapp?.displayNumber || ""}
                  onChange={(e) =>
                    updateNested("whatsapp", "displayNumber", e.target.value)
                  }
                  placeholder="+880 1797-125469"
                  className="field-line"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="wa-msg" className="label-mono block">
                Default Pre-filled Message
              </label>
              <textarea
                id="wa-msg"
                rows={2}
                value={form.whatsapp?.defaultMessage || ""}
                onChange={(e) =>
                  updateNested("whatsapp", "defaultMessage", e.target.value)
                }
                className="field-line"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="label-mono">Quick-Start Topic Chips</span>
                <button
                  type="button"
                  onClick={addTopic}
                  className="btn-ghost px-3 py-1.5 text-xs"
                >
                  <Plus className="size-3.5" />
                  Add Topic
                </button>
              </div>
              <div className="space-y-3">
                {(form.whatsapp?.topics || []).map((topic, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 gap-3 rounded-xl border p-3.5 md:grid-cols-[1fr_2fr_auto]"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--muted)",
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Chip label"
                      value={topic.label}
                      onChange={(e) => updateTopic(index, "label", e.target.value)}
                      className="field-line"
                    />
                    <input
                      type="text"
                      placeholder="Pre-filled message"
                      value={topic.message}
                      onChange={(e) =>
                        updateTopic(index, "message", e.target.value)
                      }
                      className="field-line"
                    />
                    <button
                      type="button"
                      onClick={() => removeTopic(index)}
                      aria-label="Remove topic"
                      className="flex size-11 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-rose-500/15"
                      style={{
                        borderColor:
                          "color-mix(in oklab, var(--field-dim) 35%, transparent)",
                        color: "var(--field-dim)",
                      }}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Social Links */}
        {activeTab === "socials" && (
          <div className="panel grid grid-cols-1 gap-5 md:grid-cols-2">
            {[
              { key: "github", label: "GitHub URL" },
              { key: "twitter", label: "X / Twitter URL" },
              { key: "linkedin", label: "LinkedIn URL" },
              { key: "instagram", label: "Instagram URL" },
              { key: "facebook", label: "Facebook URL" },
              { key: "youtube", label: "YouTube URL" },
            ].map((item) => (
              <div key={item.key} className="space-y-2">
                <label
                  htmlFor={`social-${item.key}`}
                  className="label-mono flex items-center gap-1.5"
                >
                  <Globe className="size-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </label>
                <input
                  id={`social-${item.key}`}
                  type="url"
                  value={form.socials?.[item.key] || ""}
                  onChange={(e) =>
                    updateNested("socials", item.key, e.target.value)
                  }
                  placeholder="https://..."
                  className="field-line font-mono text-xs"
                />
              </div>
            ))}
          </div>
        )}
      </form>
    </>
  );
}
