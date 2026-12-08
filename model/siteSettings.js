import { Schema, model, models } from "mongoose";

const TopicSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const SiteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "global" },
    siteName: { type: String, default: "The Tech Resolver" },
    tagline: { type: String, default: "" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    headerLogo: { type: String, default: "" },
    primaryColor: { type: String, default: "#34d399" },
    accentColor: { type: String, default: "#10b981" },
    announcementBar: {
      enabled: { type: Boolean, default: true },
      badge: { type: String, default: "Platform 2.0" },
      text: { type: String, default: "" },
      mobileText: { type: String, default: "" },
      ctaLabel: { type: String, default: "Read notes" },
      ctaHref: { type: String, default: "/blogs" },
    },
    availabilityStatus: { type: String, default: "Accepting Q1 2027 projects" },
    heroBadge: { type: String, default: "Booking Q1 2027" },
    bookingUrl: { type: String, default: "" },
    contact: {
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      officeAddress: { type: String, default: "" },
      shortLocation: { type: String, default: "" },
      workHours: { type: String, default: "" },
      mapEmbedUrl: { type: String, default: "" },
    },
    whatsapp: {
      number: { type: String, default: "" },
      displayNumber: { type: String, default: "" },
      defaultMessage: { type: String, default: "" },
      topics: { type: [TopicSchema], default: [] },
    },
    socials: {
      github: { type: String, default: "" },
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      facebook: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
  },
  { timestamps: true, versionKey: false }
);

const SiteSettings =
  models.SiteSettings ?? model("SiteSettings", SiteSettingsSchema);

export default SiteSettings;
