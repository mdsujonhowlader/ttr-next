"use client";

import { logoutAdmin } from "@/actions/loginAction";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LogoutAdminButton() {
  const router = useRouter();

  async function handleLogout() {
    const result = await logoutAdmin();
    if (result.success) router.push("/login");
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-rose-500/10"
      style={{ color: "var(--field-dim)" }}
    >
      <LogOut className="size-4" aria-hidden="true" />
      <span>Sign out</span>
    </button>
  );
}
