import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ThemeProvider from "@/components/ui/ThemeProvider";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "../globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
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
    default: "The Tech Resolver — Digital Product & AI Engineering Studio",
    template: "%s · The Tech Resolver",
  },
  description:
    "Senior product engineering studio crafting AI-native software, high-velocity web platforms, and scalable growth systems for ambitious teams.",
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
          <div className="site-theme relative flex min-h-screen flex-col overflow-x-clip">
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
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
