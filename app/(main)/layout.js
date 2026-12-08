import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppWidget from "@/components/site/WhatsAppWidget";
import ThemeProvider from "@/components/ui/ThemeProvider";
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

export const metadata = {
  title: {
    default: "The Tech Resolver — Software & AI Engineering Company",
    template: "%s · The Tech Resolver",
  },
  description:
    "Full-cycle software engineering company building enterprise web applications, AI systems, cloud architecture, and digital growth solutions.",
};

export default function RootLayout({ children }) {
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
          <div className="site-theme relative flex min-h-dvh flex-col">
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppWidget />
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
        </ThemeProvider>
      </body>
    </html>
  );
}
