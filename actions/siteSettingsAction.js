"use server";

import { failed, unauthorized } from "@/lib/action-result";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import { DEFAULT_SITE_SETTINGS, mergeSiteSettings } from "@/lib/site-defaults";
import SiteSettings from "@/model/siteSettings";
import { revalidatePath } from "next/cache";

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function cleanUrl(value, fallback = "") {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) return fallback;
  if (trimmed.startsWith("/") || /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

export async function getSiteSettings() {
  try {
    await connectMongo();
    const doc = await SiteSettings.findOne({ key: "global" }).lean();
    if (!doc) return mergeSiteSettings(null);
    const { _id, key, createdAt, updatedAt, ...rest } = doc;
    void _id;
    void key;
    void createdAt;
    void updatedAt;
    return mergeSiteSettings(rest);
  } catch (error) {
    console.error("Failed to fetch site settings:", error);
    return mergeSiteSettings(null);
  }
}

export async function updateSiteSettings(payload) {
  if (!(await isAdmin())) return unauthorized();
  if (!payload || typeof payload !== "object") {
    return failed("Invalid settings payload");
  }

  const primaryColor = HEX_COLOR_RE.test(payload.primaryColor || "")
    ? payload.primaryColor.trim()
    : DEFAULT_SITE_SETTINGS.primaryColor;
  const accentColor = HEX_COLOR_RE.test(payload.accentColor || "")
    ? payload.accentColor.trim()
    : DEFAULT_SITE_SETTINGS.accentColor;

  const topics = Array.isArray(payload.whatsapp?.topics)
    ? payload.whatsapp.topics
        .map((t) => ({
          label: String(t?.label || "").trim().slice(0, 60),
          message: String(t?.message || "").trim().slice(0, 300),
        }))
        .filter((t) => t.label && t.message)
        .slice(0, 8)
    : DEFAULT_SITE_SETTINGS.whatsapp.topics;

  const whatsappNumber = String(payload.whatsapp?.number || "")
    .replace(/\D/g, "")
    .slice(0, 20);

  const sanitized = {
    key: "global",
    siteName:
      String(payload.siteName || "").trim().slice(0, 120) ||
      DEFAULT_SITE_SETTINGS.siteName,
    tagline: String(payload.tagline || "").trim().slice(0, 500),
    seoTitle: String(payload.seoTitle || "").trim().slice(0, 160),
    seoDescription: String(payload.seoDescription || "").trim().slice(0, 320),
    headerLogo: cleanUrl(payload.headerLogo, ""),
    primaryColor,
    accentColor,
    announcementBar: {
      enabled: Boolean(payload.announcementBar?.enabled),
      badge: String(payload.announcementBar?.badge || "").trim().slice(0, 40),
      text: String(payload.announcementBar?.text || "").trim().slice(0, 200),
      mobileText: String(payload.announcementBar?.mobileText || "")
        .trim()
        .slice(0, 120),
      ctaLabel: String(payload.announcementBar?.ctaLabel || "")
        .trim()
        .slice(0, 40),
      ctaHref: cleanUrl(payload.announcementBar?.ctaHref, "/blogs"),
    },
    availabilityStatus: String(payload.availabilityStatus || "")
      .trim()
      .slice(0, 100),
    heroBadge: String(payload.heroBadge || "").trim().slice(0, 60),
    bookingUrl: cleanUrl(
      payload.bookingUrl,
      DEFAULT_SITE_SETTINGS.bookingUrl
    ),
    contact: {
      email: String(payload.contact?.email || "").trim().slice(0, 120),
      phone: String(payload.contact?.phone || "").trim().slice(0, 50),
      officeAddress: String(payload.contact?.officeAddress || "")
        .trim()
        .slice(0, 200),
      shortLocation: String(payload.contact?.shortLocation || "")
        .trim()
        .slice(0, 120),
      workHours: String(payload.contact?.workHours || "").trim().slice(0, 120),
      mapEmbedUrl: cleanUrl(
        payload.contact?.mapEmbedUrl,
        DEFAULT_SITE_SETTINGS.contact.mapEmbedUrl
      ),
    },
    whatsapp: {
      number: whatsappNumber || DEFAULT_SITE_SETTINGS.whatsapp.number,
      displayNumber:
        String(payload.whatsapp?.displayNumber || "").trim().slice(0, 40) ||
        DEFAULT_SITE_SETTINGS.whatsapp.displayNumber,
      defaultMessage:
        String(payload.whatsapp?.defaultMessage || "").trim().slice(0, 300) ||
        DEFAULT_SITE_SETTINGS.whatsapp.defaultMessage,
      topics: topics.length > 0 ? topics : DEFAULT_SITE_SETTINGS.whatsapp.topics,
    },
    socials: {
      github: cleanUrl(payload.socials?.github, ""),
      twitter: cleanUrl(payload.socials?.twitter, ""),
      linkedin: cleanUrl(payload.socials?.linkedin, ""),
      instagram: cleanUrl(payload.socials?.instagram, ""),
      facebook: cleanUrl(payload.socials?.facebook, ""),
      youtube: cleanUrl(payload.socials?.youtube, ""),
    },
  };

  try {
    await connectMongo();
    await SiteSettings.findOneAndUpdate(
      { key: "global" },
      { $set: sanitized },
      { upsert: true, new: true }
    );

    for (const p of [
      "/",
      "/about",
      "/services",
      "/projects",
      "/blogs",
      "/contacts",
      "/digitalmarketing",
      "/dashboard/settings",
    ]) {
      revalidatePath(p);
    }

    return { success: true, msg: "Site settings updated successfully" };
  } catch (error) {
    console.error("Failed to save site settings:", error);
    return failed("Failed to update site settings");
  }
}
