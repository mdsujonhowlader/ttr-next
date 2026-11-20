"use client";

import { ArrowUpRight, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";

import { subscribeNewsletter } from "@/actions/newsletterAction";

export default function NewsletterForm() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData) {
    setLoading(true);
    try {
      const res = await subscribeNewsletter(formData);
      if (res.success) {
        toast.success(res.message);
        formRef.current?.reset();
      } else {
        toast.error(res.error || "Unable to subscribe. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex gap-2">
      <input
        name="email"
        type="email"
        autoComplete="email"
        required
        placeholder="you@company.com"
        aria-label="Email address"
        className="field-line min-w-0 flex-1 py-2.5"
      />
      <button
        type="submit"
        disabled={loading}
        className="btn-brand shrink-0 px-3.5 disabled:opacity-60"
        aria-label="Subscribe to newsletter"
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight className="size-4" aria-hidden="true" />
        )}
      </button>
    </form>
  );
}
