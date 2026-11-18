import { getAllProjects, getProjectBySlug } from "@/actions/projectsAction";
import ContactCta from "@/components/site/ContactCta";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found - The Tech Resolver" };
  }

  return {
    title: `${project.projectName} - The Tech Resolver`,
    description: project.projectShortDesc,
    openGraph: project.projectImage
      ? { images: [project.projectImage] }
      : undefined,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getAllProjects();
  const related = allProjects
    .filter(
      (p) =>
        p.slug !== slug &&
        (p.category === project.category ||
          p.tags?.some((t) => project.tags?.includes(t)))
    )
    .slice(0, 3);

  const projectIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = projectIndex > 0 ? allProjects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < allProjects.length - 1
      ? allProjects[projectIndex + 1]
      : null;

  return (
    <>
      <div className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="site-container flex h-12 items-center justify-between font-mono text-xs">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 transition-colors hover:text-[var(--primary)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <ArrowLeft className="size-3.5" />
            All projects
          </Link>
          <div className="flex items-center gap-5" style={{ color: "var(--muted-foreground)" }}>
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="transition-colors hover:text-[var(--primary)]"
              >
                Previous
              </Link>
            ) : null}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="transition-colors hover:text-[var(--primary)]"
              >
                Next
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden border-b" style={{ borderColor: "var(--border)" }}>
        <div className="pixel-field hero-pixels pointer-events-none absolute inset-0 opacity-60" />
        <div className="site-container relative py-12 sm:py-16">
          <div className="mb-4 flex items-center gap-2">
            <span className="size-1.5" style={{ background: "var(--primary)" }} />
            <span className="label-mono">Case study / {project.category}</span>
          </div>
          <h1
            className="max-w-4xl font-sans text-[clamp(2rem,7vw,4rem)] leading-[1] font-semibold tracking-[-0.05em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            {project.projectName}
          </h1>
          <p className="section-subtitle max-w-2xl">{project.projectShortDesc}</p>

          <div
            className="relative mt-10 aspect-[21/9] overflow-hidden border"
            style={{ borderColor: "var(--border)", background: "var(--muted)" }}
          >
            {project.projectImage ? (
              <Image
                src={project.projectImage}
                alt={project.projectName}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div
                className="flex h-full items-center justify-center font-mono text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                No image available
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="site-container grid gap-px sm:grid-cols-2" style={{ background: "var(--border)" }}>
          <div className="flex items-center gap-3 px-4 py-4" style={{ background: "var(--background)" }}>
            <Layers className="size-4" style={{ color: "var(--primary)" }} />
            <span className="label-mono">Category</span>
            <span className="font-mono text-xs" style={{ color: "var(--foreground)" }}>
              {project.category}
            </span>
          </div>
          <div className="flex items-center gap-3 px-4 py-4" style={{ background: "var(--background)" }}>
            <Tag className="size-4" style={{ color: "var(--primary)" }} />
            <span className="label-mono">Technologies</span>
            <span className="font-mono text-xs" style={{ color: "var(--foreground)" }}>
              {project.tags?.length || 0}
            </span>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-16">
          <div className="min-w-0 space-y-8">
            <div>
              <span className="label-mono">Overview</span>
              <p
                className="mt-4 font-sans text-lg leading-relaxed font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {project.projectShortDesc}
              </p>
            </div>

            {project.projectLongDesc ? (
              <div className="space-y-5">
                <div className="h-px w-12" style={{ background: "var(--primary)" }} />
                <div
                  className="space-y-4 font-mono text-xs leading-7"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {project.projectLongDesc.split("\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            {project.tags?.length > 0 ? (
              <div>
                <span className="label-mono">Tech stack</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs"
                      style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                    >
                      <span className="size-1.5" style={{ background: "var(--primary)" }} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="panel">
              <span className="label-mono">Similar challenge?</span>
              <p
                className="mt-4 font-sans text-base font-medium"
                style={{ color: "var(--foreground)" }}
              >
                Let&apos;s talk through it.
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Start a project
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {prevProject || nextProject ? (
        <section className="border-t" style={{ borderColor: "var(--border)" }}>
          <div className="site-container grid gap-4 py-12 sm:grid-cols-2">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group border p-5 transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="label-mono">Previous project</span>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <span
                    className="font-sans text-base font-semibold transition-colors group-hover:text-[var(--primary)]"
                    style={{ color: "var(--foreground)" }}
                  >
                    {prevProject.projectName}
                  </span>
                  <ArrowLeft className="size-4" style={{ color: "var(--muted-foreground)" }} />
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group border p-5 text-right transition-colors"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="label-mono">Next project</span>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <ArrowRight className="size-4" style={{ color: "var(--muted-foreground)" }} />
                  <span
                    className="font-sans text-base font-semibold transition-colors group-hover:text-[var(--primary)]"
                    style={{ color: "var(--foreground)" }}
                  >
                    {nextProject.projectName}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="section-block">
          <div className="site-container">
            <span className="label-mono">Related work</span>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border transition-colors"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="relative aspect-[4/3]"
                    style={{ background: "var(--muted)" }}
                  >
                    {item.projectImage ? (
                      <Image
                        src={item.projectImage}
                        alt={item.projectName}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <div className="p-4">
                    <span className="label-mono">{item.category}</span>
                    <h3
                      className="mt-2 font-sans text-sm font-semibold transition-colors group-hover:text-[var(--primary)]"
                      style={{ color: "var(--foreground)" }}
                    >
                      {item.projectName}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCta
        eyebrow="Let's talk"
        title="Have something similar in mind?"
        description="We'd love to hear what you're building and where we can help."
      />
    </>
  );
}
