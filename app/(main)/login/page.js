"use client";

import { loginAdmin } from "@/actions/loginAction";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Field, Input, Label } from "@headlessui/react";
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
      toast.success("Login successfully");
      const requested = new URLSearchParams(window.location.search).get("redirect");
      const destination =
        requested && requested.startsWith("/dashboard")
          ? requested
          : "/dashboard";
      window.location.href = destination;
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-50" />

      <div className="site-container relative flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mb-5 flex items-center justify-center gap-2">
              <span className="size-1.5" style={{ background: "var(--primary)" }} />
              <span className="label-mono">Protected area</span>
            </div>
            <h1
              className="font-sans text-3xl font-semibold tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Admin sign in
            </h1>
            <p className="section-subtitle mx-auto text-center">
              Sign in to access the dashboard.
            </p>
          </div>

          <div className="panel p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field className="space-y-2">
                <Label className="label-mono">Email address</Label>
                <Input
                  name="email"
                  type="email"
                  placeholder="admin@example.com"
                  autoComplete="email"
                  className="field-line"
                  required
                />
              </Field>

              <Field className="space-y-2">
                <Label className="label-mono">Password</Label>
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
                    className="absolute top-1/2 right-3 -translate-y-1/2"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </button>
                </div>
              </Field>

              <button
                type="submit"
                disabled={loading}
                className="btn-brand w-full disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="size-3 animate-spin border border-current border-t-transparent" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="size-3.5" />
                    Sign in
                  </>
                )}
              </button>
            </form>
          </div>

          <p
            className="mt-6 text-center font-mono text-[11px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            Authorized access only.
          </p>
        </div>
      </div>
    </section>
  );
}
