"use client";

import {
  changeAdminPassword,
  revokeOtherSessions,
  revokeSessionById,
  updateAdminEmail,
} from "@/actions/accountAction";
import { KeyRound, Loader2, Mail, ShieldCheck, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AccountManager({ account }) {
  const router = useRouter();
  const [email, setEmail] = useState(account.email || "");
  const [emailPassword, setEmailPassword] = useState("");
  const [savingEmail, setSavingEmail] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  async function handleEmailUpdate(e) {
    e.preventDefault();
    setSavingEmail(true);
    const res = await updateAdminEmail(email, emailPassword);
    setSavingEmail(false);
    if (res?.success) {
      toast.success(res.msg);
      setEmailPassword("");
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to update email");
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setSavingPassword(true);
    const res = await changeAdminPassword(currentPassword, newPassword);
    setSavingPassword(false);
    if (res?.success) {
      toast.success(res.msg);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      router.refresh();
    } else {
      toast.error(res?.error || res?.msg || "Failed to change password");
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <span className="label-mono">System & Security</span>
        <h1
          className="mt-1 font-sans text-2xl font-semibold tracking-tight"
          style={{ color: "var(--foreground)" }}
        >
          Account & Active Sessions
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Update your admin login email, rotate your password, or revoke active dashboard sessions.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Email Form */}
        <form onSubmit={handleEmailUpdate} className="panel space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="size-4" style={{ color: "var(--primary)" }} />
            <span className="label-mono">Admin Email</span>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="admin-email" className="label-mono block">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="field-line"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="email-confirm-pass" className="label-mono block">
              Current Password
            </label>
            <input
              id="email-confirm-pass"
              type="password"
              autoComplete="current-password"
              value={emailPassword}
              onChange={(e) => setEmailPassword(e.target.value)}
              required
              className="field-line"
            />
          </div>
          <button
            type="submit"
            disabled={savingEmail}
            className="btn-brand w-full py-2.5 text-sm disabled:opacity-60"
          >
            {savingEmail ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              "Update Email"
            )}
          </button>
        </form>

        {/* Password Form */}
        <form onSubmit={handlePasswordChange} className="panel space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="size-4" style={{ color: "var(--primary)" }} />
            <span className="label-mono">Change Password</span>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="cur-pass" className="label-mono block">
              Current Password
            </label>
            <input
              id="cur-pass"
              type="password"
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="field-line"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="new-pass" className="label-mono block">
              New Password (min 8 chars)
            </label>
            <input
              id="new-pass"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="field-line"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="conf-pass" className="label-mono block">
              Confirm New Password
            </label>
            <input
              id="conf-pass"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="field-line"
            />
          </div>
          <button
            type="submit"
            disabled={savingPassword}
            className="btn-brand w-full py-2.5 text-sm disabled:opacity-60"
          >
            {savingPassword ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>

      {/* Active Sessions */}
      <div className="panel space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4" style={{ color: "var(--primary)" }} />
            <span className="label-mono">
              Active Sessions ({account.sessions.length})
            </span>
          </div>
          {account.sessions.length > 1 && (
            <button
              type="button"
              onClick={async () => {
                const res = await revokeOtherSessions();
                if (res?.success) {
                  toast.success(res.msg);
                  router.refresh();
                } else {
                  toast.error(res?.error || "Failed");
                }
              }}
              className="btn-ghost px-3 py-1.5 text-xs"
              style={{ color: "var(--field-dim)" }}
            >
              Revoke All Other Sessions
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {account.sessions.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm"
              style={{
                borderColor: "var(--border)",
                background: "var(--muted)",
              }}
            >
              <div>
                <p className="font-mono text-xs font-medium">
                  Session {s.id.slice(-8)}{" "}
                  {s.isCurrent && (
                    <span
                      className="ml-2 rounded-full border px-2 py-0.5 text-[10px] uppercase"
                      style={{
                        borderColor:
                          "color-mix(in oklab, var(--primary) 35%, transparent)",
                        color: "var(--primary)",
                      }}
                    >
                      Current
                    </span>
                  )}
                </p>
                <p
                  className="mt-0.5 font-mono text-[11px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Expires:{" "}
                  {s.expiresAt ? new Date(s.expiresAt).toLocaleString() : "—"}
                </p>
              </div>

              {!s.isCurrent && (
                <button
                  type="button"
                  onClick={async () => {
                    const res = await revokeSessionById(s.id);
                    if (res?.success) {
                      toast.success(res.msg);
                      router.refresh();
                    } else {
                      toast.error(res?.error || "Failed");
                    }
                  }}
                  aria-label="Revoke session"
                  className="btn-ghost px-2.5 py-1.5 text-xs"
                  style={{ color: "var(--field-dim)" }}
                >
                  <Trash2 className="size-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
