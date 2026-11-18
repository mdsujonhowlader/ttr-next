"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { toast } from "react-hot-toast";

import { subscribeNewsletter } from "@/actions/newsletterAction";

export default function NewsletterForm() {
  const formRef = useRef(null);

  async function handleSubmit(formData) {
    const res = await subscribeNewsletter(formData);
    if (res.success) {
      toast.success(res.message);
      formRef.current?.reset();
    } else {
      toast.error(res.error);
    }
  }

  return (
    <form ref={formRef} action={handleSubmit} className="flex gap-2">
      <input
        name="email"
        type="email"
        required
        placeholder="you@company.com"
        aria-label="Email address"
        className="field-line flex-1"
      />
      <button type="submit" className="btn-brand" aria-label="Subscribe to newsletter">
        <ArrowUpRight className="size-4" />
      </button>
    </form>
  );
}
