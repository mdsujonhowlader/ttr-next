import { getImages } from "@/actions/galleryAction";
import { getProjectsByTab } from "@/actions/projectsAction";
import { notFound } from "next/navigation";
import ManageTabProjects from "./_components/ManageTabProjects";

function serializeTab(tab) {
  if (!tab) return null;
  return {
    _id: tab.id || tab._id,
    tabName: tab.tabName,
    tabSlug: tab.tabSlug,
    tabShortDes: tab.tabShortDes,
    tabIcon: tab.tabIcon
      ? {
          _id: tab.tabIcon._id || tab.tabIcon.id || "",
          url: tab.tabIcon.url || "",
          filename: tab.tabIcon.filename || "Category icon",
        }
      : null,
    projects: (tab.projects || []).map((p) => ({
      slug: p.slug,
      projectImageId:
        typeof p.projectImage === "object" && p.projectImage
          ? p.projectImage._id || p.projectImage.id || ""
          : typeof p.projectImage === "string"
            ? p.projectImage
            : "",
      projectImageUrl:
        typeof p.projectImage === "object" && p.projectImage
          ? p.projectImage.url || ""
          : "",
      projectName: p.projectName,
      projectShortDesc: p.projectShortDesc,
      projectLongDesc: p.projectLongDesc || "",
      tags: p.tags || [],
    })),
  };
}

export default async function EditProjectPage({ params }) {
  const { tabId } = await params;
  const [tab, images] = await Promise.all([
    getProjectsByTab(tabId),
    getImages(),
  ]);

  const serializedTab = serializeTab(tab);
  if (!serializedTab) {
    notFound();
  }

  return <ManageTabProjects tab={serializedTab} safeImages={images} />;
}
