import { getAllProjects } from "@/actions/projectsAction";
import ContactCta from "@/components/site/ContactCta";
import ProjectHero from "@/components/projects/ProjectHero";
import ProjectsClient from "./ProjectsClient";

export const metadata = {
  title: "Projects - The Tech Resolver",
  description:
    "A curated collection of work across digital products, web applications, and brand experiences.",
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
        title="Let's build the next one"
        description="Tell us what you're making. We'll bring the design, engineering and momentum."
      />
    </>
  );
}
