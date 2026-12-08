import { getSiteSettings } from "@/actions/siteSettingsAction";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SiteSettingsProvider } from "@/components/site/SiteSettingsContext";
import WhatsAppWidget from "@/components/site/WhatsAppWidget";
import ThemeProvider from "@/components/ui/ThemeProvider";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-defaults";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "../globals.css";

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

export async function generateMetadata() {
  const settings = await getSiteSettings();
  const siteName = settings.siteName || DEFAULT_SITE_SETTINGS.siteName;
  return {
    title: {
      default: settings.seoTitle || DEFAULT_SITE_SETTINGS.seoTitle,
      template: `%s · ${siteName}`,
    },
    description:
      settings.seoDescription || DEFAULT_SITE_SETTINGS.seoDescription,
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();
  const customThemeVars =
    settings.primaryColor &&
    settings.primaryColor !== DEFAULT_SITE_SETTINGS.primaryColor
      ? {
          "--primary": settings.primaryColor,
          "--primary-strong": settings.accentColor || settings.primaryColor,
          "--ring": settings.primaryColor,
        }
      : undefined;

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
          <SiteSettingsProvider settings={settings}>
            <div
              className="site-theme relative flex min-h-dvh flex-col"
              style={customThemeVars}
            >
              <a href="#main-content" className="skip-link">
                Skip to main content
              </a>
              <Header settings={settings} />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer settings={settings} />
              <WhatsAppWidget settings={settings} />
              <Toaster
                position="bottom-right"
                containerStyle={{ bottom: 88, right: 20 }}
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
          </SiteSettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
