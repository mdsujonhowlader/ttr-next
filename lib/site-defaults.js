import {
  DEFAULT_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHATSAPP_TOPICS,
} from "@/lib/whatsapp";

export const DEFAULT_SITE_SETTINGS = {
  siteName: "The Tech Resolver",
  tagline:
    "A software engineering company building enterprise web platforms, AI automation systems, and scalable digital solutions for businesses worldwide.",
  seoTitle: "The Tech Resolver — Software & AI Engineering Company",
  seoDescription:
    "Full-cycle software engineering company building enterprise web applications, AI systems, cloud architecture, and digital growth solutions.",
  headerLogo: "",
  primaryColor: "#34d399",
  accentColor: "#10b981",
  announcementBar: {
    enabled: true,
    badge: "Platform 2.0",
    text: "Enterprise software engineering, cloud systems & AI automation.",
    mobileText: "Enterprise software & AI systems.",
    ctaLabel: "Read notes",
    ctaHref: "/blogs",
  },
  availabilityStatus: "Accepting Q1 2027 projects",
  heroBadge: "Booking Q1 2027",
  bookingUrl: "https://calendar.app.google/BuX1BTtuvSeTsbGN6",
  contact: {
    email: "info@techresolver.com",
    phone: "+880 1797-125469",
    officeAddress: "Banasree Block-D, Dhaka",
    shortLocation: "Banasree, Dhaka · Working globally",
    workHours: "Everyday 09:00 — 19:00 BST",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7302.186919130679!2d90.43165214999999!3d23.7618602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b80e8297296d%3A0x1541664023d3a552!2sBanasree%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1714123456789!5m2!1sen!2sbd",
  },
  whatsapp: {
    number: WHATSAPP_NUMBER,
    displayNumber: WHATSAPP_DISPLAY,
    defaultMessage: DEFAULT_WHATSAPP_MESSAGE,
    topics: WHATSAPP_TOPICS,
  },
  socials: {
    github: "https://github.com",
    twitter: "https://x.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    facebook: "https://facebook.com/thetechresolver",
    youtube: "https://youtube.com",
  },
};

export function mergeSiteSettings(doc) {
  if (!doc || typeof doc !== "object") {
    return structuredClone(DEFAULT_SITE_SETTINGS);
  }
  return {
    ...DEFAULT_SITE_SETTINGS,
    ...doc,
    announcementBar: {
      ...DEFAULT_SITE_SETTINGS.announcementBar,
      ...(doc.announcementBar || {}),
    },
    contact: {
      ...DEFAULT_SITE_SETTINGS.contact,
      ...(doc.contact || {}),
    },
    whatsapp: {
      ...DEFAULT_SITE_SETTINGS.whatsapp,
      ...(doc.whatsapp || {}),
      topics:
        Array.isArray(doc.whatsapp?.topics) && doc.whatsapp.topics.length > 0
          ? doc.whatsapp.topics
          : DEFAULT_SITE_SETTINGS.whatsapp.topics,
    },
    socials: {
      ...DEFAULT_SITE_SETTINGS.socials,
      ...(doc.socials || {}),
    },
  };
}
