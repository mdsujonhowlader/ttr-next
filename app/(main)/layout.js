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

export const metadata = {
  title: {
    default: "The Tech Resolver — Digital product studio",
    template: "%s · The Tech Resolver",
  },
  description:
    "The digital product studio for ambitious businesses. Beautiful software, considered design, and systems that scale.",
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
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster position="bottom-right" />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
