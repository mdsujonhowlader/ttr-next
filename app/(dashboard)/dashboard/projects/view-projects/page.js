import { getProjectTabs } from "@/actions/projectsAction";
import { Edit, FileImage, Folder, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BackfillButton from "./_components/BackfillButton";
import DeleteProjectTabButton from "./_components/DeleteProjectTabButton";

export default async function ViewProjectsPage() {
  const tabs = await getProjectTabs();

  return (
    <section className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="label-mono">Core CMS</span>
          <h1
            className="mt-1 font-sans text-2xl font-semibold tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            Projects ({tabs.length} categories)
          </h1>
          <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Manage portfolio categories and case studies shown on `/projects`.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <BackfillButton />
          <Link
            href="/dashboard/projects/add-project-to-tab"
            className="btn-ghost px-3.5 py-2 text-xs"
          >
            <FileImage className="size-3.5" aria-hidden="true" />
            Add Project
          </Link>
          <Link
            href="/dashboard/projects/add-project"
            className="btn-brand px-4 py-2 text-xs"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add Category
          </Link>
        </div>
      </div>

      {tabs.length > 0 ? (
        <div className="space-y-6">
          {tabs.map((tab) => {
            const tabId = tab.id || tab._id;
            return (
              <div key={tabId} className="panel overflow-hidden p-0">
                <div
                  className="flex flex-wrap items-center justify-between gap-4 border-b p-5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border"
                      style={{
                        borderColor: "var(--border-strong)",
                        background: "var(--muted)",
                      }}
                    >
                      {tab.tabIcon?.url ? (
                        <Image
                          src={tab.tabIcon.url}
                          alt={tab.tabName}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <Folder
                          className="size-5"
                          style={{ color: "var(--muted-foreground)" }}
                        />
                      )}
                    </div>
                    <div>
                      <h2
                        className="font-sans text-base font-semibold"
                        style={{ color: "var(--foreground)" }}
                      >
                        {tab.tabName}
                      </h2>
                      <p
                        className="font-mono text-xs"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {tab.projects?.length || 0} project
                        {tab.projects?.length === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/dashboard/projects/edit-project/${tabId}`}
                      className="btn-brand px-3.5 py-2 text-xs"
                    >
                      <Edit className="size-3.5" aria-hidden="true" />
                      Manage & Edit
                    </Link>
                    <DeleteProjectTabButton
                      tabId={tabId}
                      tabName={tab.tabName}
                    />
                  </div>
                </div>

                {tab.projects?.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {tab.projects.map((project, index) => {
                      const imgUrl =
                        typeof project.projectImage === "object"
                          ? project.projectImage?.url
                          : project.projectImage;
                      return (
                        <Link
                          key={project.slug || index}
                          href={`/dashboard/projects/edit-project/${tabId}`}
                          className="group relative aspect-square overflow-hidden rounded-xl border"
                          style={{
                            borderColor: "var(--border)",
                            background: "var(--muted)",
                          }}
                        >
                          {imgUrl ? (
                            <Image
                              src={imgUrl}
                              alt={project.projectName}
                              fill
                              sizes="(max-width: 640px) 45vw, 20vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className="flex h-full items-center justify-center text-xs"
                              style={{ color: "var(--muted-foreground)" }}
                            >
                              No Image
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                            <div className="absolute right-0 bottom-0 left-0 p-3">
                              <p className="truncate text-sm font-medium text-white">
                                {project.projectName}
                              </p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className="p-6 text-center text-sm"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    No projects in this category yet.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="panel flex flex-col items-center justify-center py-16 text-center">
          <Folder
            className="mb-3 size-10"
            style={{ color: "var(--muted-foreground)" }}
          />
          <h2
            className="font-sans text-base font-semibold"
            style={{ color: "var(--foreground)" }}
          >
            No project categories yet
          </h2>
          <p className="mt-1 mb-5 text-sm" style={{ color: "var(--muted-foreground)" }}>
            Create your first category, then add projects to showcase on `/projects`.
          </p>
          <Link
            href="/dashboard/projects/add-project"
            className="btn-brand px-4 py-2.5 text-sm"
          >
            <Plus className="size-4" />
            Add Category
          </Link>
        </div>
      )}
    </section>
  );
}
