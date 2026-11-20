"use client";

import { loginAdmin } from "@/actions/loginAction";
import SpotlightCard from "@/components/site/SpotlightCard";
import { Field, Input, Label } from "@headlessui/react";
import { Eye, EyeOff, Loader2, Lock, LogIn } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await loginAdmin(formData);
    setLoading(false);
    if (!res.success) {
      toast.error(res.error);
    } else {
      toast.success("Signed in successfully");
      const requested = new URLSearchParams(window.location.search).get("redirect");
      const destination =
        requested && requested.startsWith("/dashboard")
          ? requested
          : "/dashboard";
      window.location.href = destination;
    }
  }

  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 45% at 50% 0%, color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%)",
        }}
      />

      <div className="site-container relative flex min-h-[75vh] items-center justify-center py-20">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
              style={{
                borderColor: "var(--border-strong)",
                background: "color-mix(in oklab, var(--card) 80%, transparent)",
              }}
            >
              <Lock className="size-3" style={{ color: "var(--primary)" }} aria-hidden="true" />
              <span className="label-mono">Protected area</span>
            </div>
            <h1
              className="font-sans text-3xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Admin sign in
            </h1>
            <p className="section-subtitle mx-auto mt-2 text-center text-sm">
              Authenticate to access The Tech Resolver company dashboard.
            </p>
          </div>

          <SpotlightCard className="p-7 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field className="space-y-2">
                <Label className="label-mono block">Email address</Label>
                <Input
                  name="email"
                  type="email"
                  placeholder="admin@techresolver.com"
                  autoComplete="email"
                  className="field-line"
                  required
                />
              </Field>

              <Field className="space-y-2">
                <Label className="label-mono block">Password</Label>
                <div className="relative">
                  <Input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="field-line pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded p-1 transition-colors hover:text-[var(--foreground)]"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="btn-brand w-full py-3 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="size-4" aria-hidden="true" />
                    Sign in
                  </>
                )}
              </button>
            </form>
          </SpotlightCard>

          <p
            className="mt-6 text-center font-mono text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            Authorized company personnel only.
          </p>
        </div>
      </div>
    </section>
  );
}
