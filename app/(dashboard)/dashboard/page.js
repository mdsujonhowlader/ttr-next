import { getDashboardStats } from "@/actions/dashboardAction";
import {
  Activity,
  ArrowUpRight,
  Award,
  Boxes,
  Eye,
  FileImage,
  FileText,
  FolderKanban,
  HelpCircle,
  Inbox,
  Mail,
  MessageSquareQuote,
  Newspaper,
  Settings,
  TrendingUp,
  Wrench,
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const kpis = [
    {
      label: "Total Visitors",
      value: stats.visitors,
      sub: `${stats.visitorsToday} today · ${stats.visitorsWeek} this week`,
      href: "/dashboard/analytics",
      icon: Eye,
      accent: "var(--primary)",
    },
    {
      label: "Contact Inquiries",
      value: stats.contacts,
      sub: `${stats.unreadContacts} unread`,
      href: "/dashboard/contacts",
      icon: Inbox,
      accent: "var(--field-crest)",
    },
    {
      label: "Newsletter Audience",
      value: stats.subscribers,
      sub: "Active email subscribers",
      href: "/dashboard/subscribers",
      icon: Mail,
      accent: "var(--field-mid)",
    },
    {
      label: "Projects",
      value: stats.projects,
      sub: `Across ${stats.projectCategories} categories`,
      href: "/dashboard/projects/view-projects",
      icon: FolderKanban,
      accent: "var(--primary)",
    },
    {
      label: "Services",
      value: stats.services,
      sub: "Active capabilities",
      href: "/dashboard/services/view-services",
      icon: Wrench,
      accent: "var(--field-crest)",
    },
    {
      label: "Blog Articles",
      value: stats.blogs,
      sub: "Published posts",
      href: "/dashboard/blogs/view-blogs",
      icon: Newspaper,
      accent: "var(--field-mid)",
    },
    {
      label: "Media Assets",
      value: stats.images,
      sub: "Cloudinary library",
      href: "/dashboard/upload-files",
      icon: FileImage,
      accent: "var(--primary)",
    },
    {
      label: "7-Day Traffic",
      value: stats.visitorsWeek,
      sub: "View analytics breakdown",
      href: "/dashboard/analytics",
      icon: TrendingUp,
      accent: "var(--field-crest)",
    },
  ];

  const modules = [
    {
      title: "Page Content",
      desc: "Hero, stats, process, founders & marketing copy",
      href: "/dashboard/site-content",
      icon: FileText,
    },
    {
      title: "Site Settings & WhatsApp",
      desc: "Branding, SEO, announcement bar, contact info & WhatsApp",
      href: "/dashboard/settings",
      icon: Settings,
    },
    {
      title: "Products Showcase",
      desc: "Manage home page product categories & cards",
      href: "/dashboard/products",
      icon: Boxes,
    },
    {
      title: "Client Reviews",
      desc: "Manage testimonials & star ratings",
      href: "/dashboard/reviews",
      icon: MessageSquareQuote,
    },
    {
      title: "FAQs",
      desc: "Manage home page Q&A accordion",
      href: "/dashboard/faqs",
      icon: HelpCircle,
    },
    {
      title: "Partner Logos & Tech Stack",
      desc: "Marquee logos and engineering tools grid",
      href: "/dashboard/brands",
      icon: Award,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Command Center</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--foreground)" }}
          >
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Every section of The Tech Resolver public website is manageable from here.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/site-content" className="btn-ghost px-3.5 py-2 text-xs">
            <Activity className="size-3.5" />
            Edit Page Content
          </Link>
          <Link href="/dashboard/settings" className="btn-brand px-4 py-2 text-xs">
            <Settings className="size-3.5" />
            Site Settings
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className="panel group flex flex-col justify-between gap-4 transition-colors hover:border-[var(--primary)]"
            >
              <div className="flex items-center justify-between">
                <span className="label-mono">{item.label}</span>
                <span
                  className="flex size-9 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `color-mix(in oklab, ${item.accent} 30%, transparent)`,
                    background: `color-mix(in oklab, ${item.accent} 12%, transparent)`,
                    color: item.accent,
                  }}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div>
                <p
                  className="font-sans text-3xl font-semibold tracking-tight tabular-nums"
                  style={{ color: "var(--foreground)" }}
                >
                  {item.value.toLocaleString()}
                </p>
                <p
                  className="mt-1 font-mono text-[11px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {item.sub}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Full CMS Shortcuts */}
      <div className="space-y-4">
        <div>
          <span className="label-mono">Manage Website Modules</span>
          <h2
            className="mt-1 font-sans text-lg font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            Quick Access
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className="panel group flex items-start justify-between gap-4 transition-colors hover:border-[var(--primary)]"
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--muted)",
                      color: "var(--primary)",
                    }}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-semibold">
                      {mod.title}
                    </h3>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {mod.desc}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--muted-foreground)" }}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
