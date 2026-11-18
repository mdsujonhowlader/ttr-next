"use client";

import { Button, Field, Input, Textarea } from "@headlessui/react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";

import { submitContact } from "@/actions/contactAction";
import SectionHeading from "@/components/site/SectionHeading";

export default function SmallContactSection() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData) {
    setLoading(true);
    const result = await submitContact(formData);
    setLoading(false);

    if (result.success) {
      toast.success(result.message);
      formRef.current?.reset();
    } else if (result.errors) {
      toast.error(Object.values(result.errors).join(", "));
    } else {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <section className="section-block">
      <div className="site-container">
        <SectionHeading
          eyebrow="05 / Let's talk"
          title="Have a project in mind?"
          description="Tell us what you're building. We'll come back with ideas, a clear scope and a realistic timeline."
        />

        <div className="mt-10 grid border lg:grid-cols-2" style={{ borderColor: "var(--border)" }}>
          <div className="border-b p-6 sm:p-8 lg:border-b-0 lg:border-r" style={{ borderColor: "var(--border)" }}>
            <span className="label-mono">/ brief</span>
            <h3 className="section-title mt-5 text-balance">
              Your idea, engineered for real users.
            </h3>
            <p className="section-subtitle">
              We work as an extension of your team — from the first sketch to
              launch and beyond. No fluff, just focused delivery.
            </p>
            <ul className="mt-8 space-y-3 font-mono text-xs" style={{ color: "var(--muted-foreground)" }}>
              {[
                "Dedicated senior team",
                "Transparent weekly updates",
                "Built to scale from day one",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="size-1.5" style={{ background: "var(--primary)" }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <form ref={formRef} action={handleSubmit} className="space-y-3 p-6 sm:p-8">
            <Field>
              <Input name="name" placeholder="Your name" aria-label="Your name" required className="field-line" />
            </Field>
            <Field>
              <Input name="email" type="email" placeholder="you@company.com" aria-label="Email address" required className="field-line" />
            </Field>
            <Field>
              <Textarea name="message" rows={5} placeholder="Tell us about your project" aria-label="Message" required className="field-line resize-none" />
            </Field>
            <Button type="submit" disabled={loading} className="btn-brand w-full disabled:opacity-60">
              {loading ? <Loader2 className="size-4 animate-spin" /> : <>Send brief <ArrowUpRight className="size-3.5" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
