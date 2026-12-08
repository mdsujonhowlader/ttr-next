"use client";

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import {
  Activity,
  Award,
  Boxes,
  ChevronDown,
  Eye,
  FileImage,
  FileText,
  FolderKanban,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquareQuote,
  Newspaper,
  Plus,
  Settings,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSidebar } from "./SidebarContext";

const menuSections = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        exact: true,
      },
      {
        name: "Analytics",
        href: "/dashboard/analytics",
        icon: Activity,
      },
    ],
  },
  {
    title: "Site Content",
    items: [
      {
        name: "Page Content",
        href: "/dashboard/site-content",
        icon: FileText,
      },
    ],
  },
  {
    title: "Core CMS",
    items: [
      {
        name: "Services",
        href: "/dashboard/services/view-services",
        matchPrefix: "/dashboard/services",
        icon: Wrench,
        children: [
          { name: "All Services", href: "/dashboard/services/view-services", icon: Eye },
          { name: "Add Service", href: "/dashboard/services/add-service", icon: Plus },
        ],
      },
      {
        name: "Projects",
        href: "/dashboard/projects/view-projects",
        matchPrefix: "/dashboard/projects",
        icon: FolderKanban,
        children: [
          { name: "All Projects", href: "/dashboard/projects/view-projects", icon: Eye },
          { name: "Add Category", href: "/dashboard/projects/add-project", icon: Plus },
          { name: "Add Project", href: "/dashboard/projects/add-project-to-tab", icon: Plus },
        ],
      },
      {
        name: "Blogs",
        href: "/dashboard/blogs/view-blogs",
        matchPrefix: "/dashboard/blogs",
        icon: Newspaper,
        children: [
          { name: "All Blogs", href: "/dashboard/blogs/view-blogs", icon: Eye },
          { name: "Create Blog", href: "/dashboard/blogs/create-blog", icon: Plus },
        ],
      },
      {
        name: "Products",
        href: "/dashboard/products",
        icon: Boxes,
      },
    ],
  },
  {
    title: "Social Proof",
    items: [
      {
        name: "Reviews",
        href: "/dashboard/reviews",
        icon: MessageSquareQuote,
      },
      {
        name: "FAQs",
        href: "/dashboard/faqs",
        icon: HelpCircle,
      },
      {
        name: "Brands & Tech",
        href: "/dashboard/brands",
        icon: Award,
      },
    ],
  },
  {
    title: "Inbox & Growth",
    items: [
      {
        name: "Contacts",
        href: "/dashboard/contacts",
        icon: Inbox,
      },
      {
        name: "Subscribers",
        href: "/dashboard/subscribers",
        icon: Mail,
      },
    ],
  },
  {
    title: "Media & System",
    items: [
      {
        name: "Media Library",
        href: "/dashboard/upload-files",
        icon: FileImage,
      },
      {
        name: "Site Settings",
        href: "/dashboard/settings",
        icon: Settings,
      },
      {
        name: "Account & Security",
        href: "/dashboard/account",
        icon: ShieldCheck,
      },
    ],
  },
];

function SidebarContent({ expanded, onNavigate }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const { logoutAdmin } = await import("@/actions/loginAction");
    const res = await logoutAdmin();
    if (res.success) {
      router.push("/login");
    }
  }

  const isActive = (href, exact = false) => {
    if (!href) return false;
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div
        className="flex h-16 shrink-0 items-center justify-between border-b px-4"
        style={{ borderColor: "var(--border)" }}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5 overflow-hidden"
        >
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold"
            style={{
              borderColor: "color-mix(in oklab, var(--primary) 40%, var(--border))",
              background: "color-mix(in oklab, var(--primary) 14%, var(--card))",
              color: "var(--primary)",
            }}
          >
            TR
          </span>
          {expanded && (
            <div className="min-w-0">
              <p
                className="truncate font-sans text-sm font-semibold tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                thetechresolver
              </p>
              <span className="label-mono block text-[0.62rem]">
                Admin Console
              </span>
            </div>
          )}
        </Link>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border md:hidden"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted-foreground)",
            }}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Navigation Sections */}
      <nav aria-label="Admin navigation" className="flex-1 overflow-y-auto px-2.5 py-4">
        {menuSections.map((section) => (
          <div key={section.title} className="mb-5">
            {expanded && (
              <p className="label-mono mb-2 px-2.5 text-[0.64rem]">
                {section.title}
              </p>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href, item.exact);
                const groupActive =
                  Boolean(item.matchPrefix && pathname.startsWith(item.matchPrefix)) ||
                  Boolean(item.children?.some((child) => isActive(child.href)));

                if (item.children && expanded) {
                  return (
                    <li key={item.name}>
                      <Disclosure defaultOpen={groupActive}>
                        <DisclosureButton
                          className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors"
                          style={{
                            background: groupActive
                              ? "color-mix(in oklab, var(--primary) 12%, transparent)"
                              : "transparent",
                            color: groupActive
                              ? "var(--primary)"
                              : "var(--muted-foreground)",
                          }}
                        >
                          <Icon className="size-4 shrink-0" aria-hidden="true" />
                          <span className="flex-1 truncate text-left">
                            {item.name}
                          </span>
                          <ChevronDown
                            className="size-3.5 shrink-0 transition-transform duration-200 group-data-open:rotate-180"
                            aria-hidden="true"
                          />
                        </DisclosureButton>
                        <DisclosurePanel
                          className="mt-1 ml-4 space-y-1 border-l pl-3"
                          style={{ borderColor: "var(--border)" }}
                        >
                          {item.children.map((child) => {
                            const ChildIcon = child.icon;
                            const childActive = isActive(child.href);
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={onNavigate}
                                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors"
                                style={{
                                  background: childActive
                                    ? "color-mix(in oklab, var(--primary) 14%, transparent)"
                                    : "transparent",
                                  color: childActive
                                    ? "var(--primary)"
                                    : "var(--muted-foreground)",
                                }}
                              >
                                <ChildIcon className="size-3.5 shrink-0" aria-hidden="true" />
                                <span className="truncate">{child.name}</span>
                              </Link>
                            );
                          })}
                        </DisclosurePanel>
                      </Disclosure>
                    </li>
                  );
                }

                const highlight = item.children ? groupActive : active;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={!expanded ? item.name : undefined}
                      aria-current={highlight ? "page" : undefined}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                        expanded ? "" : "justify-center"
                      }`}
                      style={{
                        background: highlight
                          ? "color-mix(in oklab, var(--primary) 14%, transparent)"
                          : "transparent",
                        color: highlight
                          ? "var(--primary)"
                          : "var(--muted-foreground)",
                        border: highlight
                          ? "1px solid color-mix(in oklab, var(--primary) 28%, transparent)"
                          : "1px solid transparent",
                      }}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden="true" />
                      {expanded && <span className="truncate">{item.name}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Sign out */}
      <div
        className="shrink-0 border-t p-3"
        style={{ borderColor: "var(--border)" }}
      >
        <button
          type="button"
          onClick={handleLogout}
          title={!expanded ? "Sign out" : undefined}
          className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors hover:bg-rose-500/10 ${
            expanded ? "" : "justify-center"
          }`}
          style={{ color: "var(--field-dim)" }}
        >
          <LogOut className="size-4 shrink-0" aria-hidden="true" />
          {expanded && <span>Sign out</span>}
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const { open, width, mobileOpen, setMobileOpen } = useSidebar();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, setMobileOpen]);

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="fixed top-0 left-0 z-40 hidden h-dvh flex-col border-r transition-[width] duration-200 md:flex"
        style={{
          width: `${width}px`,
          background: "var(--card)",
          borderColor: "var(--border)",
        }}
      >
        <SidebarContent expanded={open} />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <aside
            className="fixed top-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col border-r shadow-2xl"
            style={{
              background: "var(--card)",
              borderColor: "var(--border-strong)",
            }}
          >
            <SidebarContent
              expanded
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}
    </>
  );
}
