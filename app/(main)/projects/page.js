import { getAllProjects } from "@/actions/projectsAction";
import ContactCta from "@/components/site/ContactCta";
import ProjectHero from "@/components/projects/ProjectHero";
import ProjectsClient from "./ProjectsClient";

export const metadata = {
  title: "Projects",
  description:
    "A curated collection of case studies across SaaS products, web platforms, AI workflows, and brand experiences.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const categories = [...new Set(projects.map((p) => p.category))];
  const allTags = [...new Set(projects.flatMap((p) => p.tags || []))].sort();

  return (
    <>
      <ProjectHero
        totalProjects={projects.length}
        totalCategories={categories.length}
      />

      <section className="section-block">
        <div className="site-container">
          <ProjectsClient
            projects={projects}
            categories={categories}
            allTags={allTags}
          />
        </div>
      </section>

      <ContactCta
        eyebrow="Your project"
        title="Let's engineer the next flagship launch."
        description="Tell us what you're building. We'll bring senior product design, architecture, and weekly shipping momentum."
      />
    </>
  );
}
