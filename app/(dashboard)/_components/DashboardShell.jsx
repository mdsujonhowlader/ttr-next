"use client";

import HeaderDashboard from "./Header";
import Sidebar from "./Sidebar";
import { SidebarProvider, useSidebar } from "./SidebarContext";

function ShellContent({ children }) {
  const { open } = useSidebar();

  return (
    <div
      className="min-h-dvh"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <Sidebar />
      <div
        className={`flex min-h-dvh flex-col transition-[padding] duration-200 ${
          open ? "md:pl-64" : "md:pl-[76px]"
        }`}
      >
        <HeaderDashboard />
        <main
          id="dashboard-main"
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }) {
  return (
    <SidebarProvider>
      <ShellContent>{children}</ShellContent>
    </SidebarProvider>
  );
}
