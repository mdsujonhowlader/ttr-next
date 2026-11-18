import { getBlogs } from "@/actions/BlogAction";
import BlogHeroSection from "@/components/blog/BlogHeroSection";
import BlogList from "@/components/blog/BlogList";
import ContactCta from "@/components/site/ContactCta";
import SectionHeading from "@/components/site/SectionHeading";
import { Suspense } from "react";
import LoadingFullApp from "./loading";

export const metadata = {
  title: "Blog - The Tech Resolver",
  description:
    "Read our latest articles on web development, digital marketing, and technology trends.",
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
            title="Fresh from the team"
            description="Practical writing on design, engineering and the systems behind both."
          />
          <div className="mt-10">
            <Suspense fallback={<LoadingFullApp />}>
              <BlogList blogs={blogs} />
            </Suspense>
          </div>
        </div>
      </section>

      <ContactCta
        eyebrow="Subscribe"
        title="Get the next one in your inbox"
        description="We share occasional notes on building better products. No noise."
        href="/contacts"
        label="Get in touch"
      />
    </>
  );
}
