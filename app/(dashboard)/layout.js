import ThemeProvider from "@/components/ui/ThemeProvider";
import { getAdminSession } from "@/lib/auth";
import { Geist, JetBrains_Mono } from "next/font/google";
import { redirect } from "next/navigation";
import { Toaster } from "react-hot-toast";
import "../globals.css";
import DashboardShell from "./_components/DashboardShell";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

export const viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const metadata = {
  title: {
    default: "Admin Console · The Tech Resolver",
    template: "%s · Admin Console",
  },
  description:
    "Content, settings, and operations console for The Tech Resolver.",
};

export default async function DashboardRootLayout({ children }) {
  const session = await getAdminSession();
  if (!session) redirect("/login");

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${mono.variable} bg-background text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="site-theme min-h-dvh">
            <a href="#dashboard-main" className="skip-link">
              Skip to main content
            </a>
            <DashboardShell>{children}</DashboardShell>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "var(--popover)",
                  color: "var(--popover-foreground)",
                  border: "1px solid var(--border-strong)",
                  fontSize: "0.875rem",
                },
              }}
            />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
