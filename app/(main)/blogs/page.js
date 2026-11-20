import { getBlogs } from "@/actions/BlogAction";
import BlogHeroSection from "@/components/blog/BlogHeroSection";
import BlogList from "@/components/blog/BlogList";
import ContactCta from "@/components/site/ContactCta";
import SectionHeading from "@/components/site/SectionHeading";
import { Suspense } from "react";
import LoadingFullApp from "./loading";

export const metadata = {
  title: "Field Notes & Blog",
  description:
    "Engineering notes, architecture breakdowns, and growth strategies from the senior team at The Tech Resolver.",
};

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return (
    <>
      <BlogHeroSection />

      <section className="section-block">
        <div className="site-container">
          <SectionHeading
            eyebrow="Latest articles"
            title="Fresh from the engineering team."
            description="Practical writing on product architecture, design systems, AI engineering, and measurable growth."
          />
          <div className="mt-12">
            <Suspense fallback={<LoadingFullApp />}>
              <BlogList blogs={blogs} />
            </Suspense>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Work with us"
        title="Want to build with the team behind these notes?"
        description="Tell us what you're shipping next and we'll bring senior design and engineering momentum."
        href="/contacts"
        label="Start a project"
      />
    </>
  );
}
