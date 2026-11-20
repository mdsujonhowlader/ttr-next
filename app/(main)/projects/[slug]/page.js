import { getAllProjects, getProjectBySlug } from "@/actions/projectsAction";
import ContactCta from "@/components/site/ContactCta";
import ReadingProgress from "@/components/site/ReadingProgress";
import SpotlightCard from "@/components/site/SpotlightCard";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.projectName,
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
      <ReadingProgress />

      <div className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="site-container flex min-h-12 flex-wrap items-center justify-between gap-4 py-2 font-mono text-xs">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 transition-colors hover:text-[var(--primary)]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All projects
          </Link>
          <div className="flex items-center gap-5" style={{ color: "var(--muted-foreground)" }}>
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="transition-colors hover:text-[var(--primary)]"
              >
                &larr; Previous
              </Link>
            ) : null}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="transition-colors hover:text-[var(--primary)]"
              >
                Next &rarr;
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <section
        className="relative isolate overflow-hidden border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          aria-hidden="true"
          className="studio-grid-bg pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, var(--primary) 13%, transparent), transparent 70%)",
          }}
        />

        <div className="site-container relative py-14 sm:py-20">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1"
            style={{
              borderColor: "var(--border-strong)",
              background: "color-mix(in oklab, var(--card) 80%, transparent)",
            }}
          >
            <span className="size-1.5 rounded-full" style={{ background: "var(--primary)" }} aria-hidden="true" />
            <span className="label-mono">Case study / {project.category}</span>
          </div>

          <h1
            className="max-w-4xl font-sans text-[clamp(2rem,1.4rem+2.8vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.04em] text-balance"
            style={{ color: "var(--foreground)" }}
          >
            {project.projectName}
          </h1>
          <p className="section-subtitle max-w-[60ch]">{project.projectShortDesc}</p>

          <div
            className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border sm:mt-10 sm:aspect-[21/10]"
            style={{
              borderColor: "var(--border-strong)",
              background: "var(--muted)",
              boxShadow: "var(--shadow-elevated)",
            }}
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
                No preview image available
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="site-container grid gap-10 md:grid-cols-[1fr_280px] md:items-start lg:gap-14">
          <div className="min-w-0 space-y-8">
            <div className="grid gap-3 sm:grid-cols-2">
              <div
                className="flex items-center gap-3 rounded-xl border px-4 py-3.5"
                style={{ borderColor: "var(--border)", background: "var(--card)" }}
              >
                <Layers className="size-4 shrink-0" style={{ color: "var(--primary)" }} aria-hidden="true" />
                <div>
                  <p className="label-mono">Category</p>
                  <p className="mt-0.5 font-sans text-sm font-medium" style={{ color: "var(--foreground)" }}>
                    {project.category}
                  </p>
                </div>
              </div>
              <div
                className="flex items-center gap-3 rounded-xl border px-4 py-3.5"
                style={{ borderColor: "var(--border)", background: "var(--card)" }}
              >
                <Tag className="size-4 shrink-0" style={{ color: "var(--primary)" }} aria-hidden="true" />
                <div>
                  <p className="label-mono">Technologies</p>
                  <p className="mt-0.5 font-sans text-sm font-medium tabular-nums" style={{ color: "var(--foreground)" }}>
                    {project.tags?.length || 0} core tools
                  </p>
                </div>
              </div>
            </div>

            <div>
              <span className="label-mono">Project overview</span>
              <p
                className="mt-4 max-w-[62ch] font-sans text-lg leading-relaxed font-medium text-pretty"
                style={{ color: "var(--foreground)" }}
              >
                {project.projectShortDesc}
              </p>
            </div>

            {project.projectLongDesc ? (
              <div className="space-y-5 border-t pt-8" style={{ borderColor: "var(--border)" }}>
                <div
                  className="max-w-[64ch] space-y-4 font-sans text-base leading-relaxed text-pretty"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {project.projectLongDesc
                    .split("\n")
                    .filter((line) => line.trim())
                    .map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            {project.tags?.length > 0 ? (
              <SpotlightCard className="p-6">
                <span className="label-mono">Tech stack</span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs"
                      style={{
                        borderColor: "var(--border)",
                        background: "var(--muted)",
                        color: "var(--foreground)",
                      }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ background: "var(--primary)" }}
                        aria-hidden="true"
                      />
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ) : null}

            <SpotlightCard className="p-6">
              <span className="label-mono">Similar challenge?</span>
              <p
                className="mt-3 font-sans text-base font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Let&apos;s architect your version.
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                Tell us your requirements and timeline for a direct technical walkthrough.
              </p>
              <Link href="/contacts" className="btn-brand mt-5 w-full">
                Start a project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </SpotlightCard>
          </aside>
        </div>
      </section>

      {prevProject || nextProject ? (
        <section className="border-b py-12" style={{ borderColor: "var(--border)" }}>
          <div className="site-container grid gap-4 sm:grid-cols-2">
            {prevProject ? (
              <Link href={`/projects/${prevProject.slug}`} className="group block">
                <SpotlightCard className="p-6">
                  <span className="label-mono">Previous project</span>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <span
                      className="font-sans text-base font-semibold transition-colors group-hover:text-[var(--primary)]"
                      style={{ color: "var(--foreground)" }}
                    >
                      {prevProject.projectName}
                    </span>
                    <ArrowLeft className="size-4 shrink-0" style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
                  </div>
                </SpotlightCard>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link href={`/projects/${nextProject.slug}`} className="group block">
                <SpotlightCard className="p-6 text-right">
                  <span className="label-mono">Next project</span>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <ArrowRight className="size-4 shrink-0" style={{ color: "var(--muted-foreground)" }} aria-hidden="true" />
                    <span
                      className="font-sans text-base font-semibold transition-colors group-hover:text-[var(--primary)]"
                      style={{ color: "var(--foreground)" }}
                    >
                      {nextProject.projectName}
                    </span>
                  </div>
                </SpotlightCard>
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
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/projects/${item.slug}`} className="group block">
                  <SpotlightCard className="overflow-hidden">
                    <div
                      className="relative aspect-[16/11] border-b"
                      style={{ borderColor: "var(--border)", background: "var(--muted)" }}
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
                    <div className="p-5">
                      <span className="label-mono">{item.category}</span>
                      <h3
                        className="mt-2 font-sans text-base font-semibold transition-colors group-hover:text-[var(--primary)]"
                        style={{ color: "var(--foreground)" }}
                      >
                        {item.projectName}
                      </h3>
                    </div>
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCta
        eyebrow="Let's talk"
        title="Have something similar in mind?"
        description="We'd love to hear what you're building and where our senior team can accelerate delivery."
      />
    </>
  );
}
