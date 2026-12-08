"use server";
import connectMongo from "@/lib/mongoose";
import "@/model/image";
import projectModel from "@/model/project";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-utils";
import { generateSlug } from "@/utils/slugUtils";
import { projectSchema, projectTabSchema } from "@/validation/validationSchema";
import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { unauthorized, failed } from "@/lib/action-result";
import { isValidId } from "@/lib/validate-id";

function revalidateProjectRoutes(tabId, slugs = []) {
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/projects/view-projects");
  revalidatePath("/projects");
  if (tabId) {
    revalidatePath(`/dashboard/projects/edit-project/${tabId}`);
  }
  for (const slug of slugs) {
    if (slug) revalidatePath(`/projects/${slug}`);
  }
}

export async function getProjectTabs() {
  try {
    await connectMongo();
    const tabs = await projectModel
      .find({})
      .populate("tabIcon", "url filename")
      .populate("projects.projectImage", "url filename")
      .lean();
    return replaceMongoIdInArray(tabs);
  } catch (error) {
    console.error("Error fetching project tabs:", error);
    return [];
  }
}

export async function getProjectsByTab(tabId) {
  if (!isValidId(tabId)) return null;
  try {
    await connectMongo();
    const tab = await projectModel
      .findById(tabId)
      .populate("tabIcon", "url filename")
      .populate("projects.projectImage", "url filename")
      .lean();
    return tab ? replaceMongoIdInObject(tab) : null;
  } catch (error) {
    console.error("Error fetching projects by tab:", error);
    return null;
  }
}

function ensureSlug(project) {
  if (project.slug) return project.slug;
  const id = project._id?.toString();
  const suffix = id ? id.slice(-6) : Math.random().toString(36).slice(2, 8);
  return generateSlug(project.projectName || "project") + "-" + suffix;
}

export async function getAllProjects() {
  try {
    await connectMongo();
    const tabs = await projectModel
      .find({})
      .populate("tabIcon", "url")
      .populate("projects.projectImage", "url")
      .lean();

    const all = [];
    for (const tab of tabs) {
      for (const project of tab.projects || []) {
        all.push({
          id: project._id?.toString(),
          projectImage: project.projectImage?.url,
          projectName: project.projectName,
          slug: ensureSlug(project),
          tags: project.tags || [],
          projectShortDesc: project.projectShortDesc,
          projectLongDesc: project.projectLongDesc || "",
          category: tab.tabName,
          categorySlug: tab.tabSlug || generateSlug(tab.tabName),
          tabId: tab._id?.toString(),
        });
      }
    }
    return all;
  } catch (error) {
    console.error("Error fetching all projects:", error);
    return [];
  }
}

export async function getProjectBySlug(slug) {
  try {
    await connectMongo();
    const tabs = await projectModel
      .find({})
      .populate("tabIcon", "url")
      .populate("projects.projectImage", "url")
      .lean();

    for (const tab of tabs) {
      for (const project of tab.projects || []) {
        const projectSlug = ensureSlug(project);
        if (projectSlug === slug) {
          return {
            id: project._id?.toString(),
            projectImage: project.projectImage?.url,
            projectName: project.projectName,
            slug: projectSlug,
            tags: project.tags || [],
            projectShortDesc: project.projectShortDesc,
            projectLongDesc: project.projectLongDesc || "",
            category: tab.tabName,
            categorySlug: tab.tabSlug || generateSlug(tab.tabName),
            tabId: tab._id?.toString(),
          };
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Error fetching project by slug:", error);
    return null;
  }
}

export async function createProjectTab(formData) {
  if (!(await isAdmin())) return unauthorized();

  const tabName = formData.get("tabName");
  const tabIcon = formData.get("tabIcon");
  if (!isValidId(tabIcon)) {
    return failed("Please select a valid category icon");
  }

  const data = {
    tabName,
    tabSlug: generateSlug(typeof tabName === "string" ? tabName : ""),
    tabIcon,
    tabShortDes: formData.get("tabShortDes"),
  };

  const validation = projectTabSchema.safeParse(data);
  if (!validation.success) {
    return failed(validation.error.issues[0].message);
  }

  try {
    await connectMongo();
    const existing = await projectModel.findOne({ tabSlug: data.tabSlug });
    if (existing) {
      return failed("A category with this name already exists");
    }
    await projectModel.create({ ...validation.data, projects: [] });
    revalidateProjectRoutes();
    return { success: true, msg: "Project category created successfully" };
  } catch (error) {
    console.error("Error creating project category:", error);
    return failed("Failed to create category");
  }
}

export async function updateProjectTab(tabId, formData) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(tabId)) return failed("Invalid category id");

  const tabName = formData.get("tabName");
  const tabIcon = formData.get("tabIcon");
  if (!isValidId(tabIcon)) {
    return failed("Please select a valid category icon");
  }

  const data = {
    tabName,
    tabSlug: generateSlug(typeof tabName === "string" ? tabName : ""),
    tabIcon,
    tabShortDes: formData.get("tabShortDes"),
  };

  const validation = projectTabSchema.safeParse(data);
  if (!validation.success) {
    return failed(validation.error.issues[0].message);
  }

  try {
    await connectMongo();
    const duplicate = await projectModel.findOne({
      tabSlug: validation.data.tabSlug,
      _id: { $ne: tabId },
    });
    if (duplicate) {
      return failed("Another category with this name already exists");
    }

    const updated = await projectModel.findByIdAndUpdate(
      tabId,
      { $set: validation.data },
      { new: true }
    );
    if (!updated) return failed("Category not found");

    revalidateProjectRoutes(tabId);
    return { success: true, msg: "Category updated successfully" };
  } catch (error) {
    console.error("Error updating project category:", error);
    return failed("Failed to update category");
  }
}

function generateUniqueSlug(baseSlug) {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 6);
  return `${baseSlug}-${timestamp}${random}`;
}

export async function addProjectToTab(tabId, formData) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(tabId)) return failed("Invalid category id");

  const projectName = formData.get("projectName");
  if (typeof projectName !== "string") return failed("Project name is required");
  const baseSlug = generateSlug(projectName);
  const projectImage = formData.get("projectImage");
  if (!isValidId(projectImage)) {
    return failed("Please select a valid thumbnail image");
  }
  const tagsRaw = formData.get("tags");
  const projectShortDesc = formData.get("projectShortDesc");
  const projectLongDesc = formData.get("projectLongDesc") || "";

  const tags = tagsRaw
    ? String(tagsRaw)
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  try {
    await connectMongo();

    let slug = baseSlug;
    const tabs = await projectModel.find({ "projects.slug": baseSlug });
    const slugExists = tabs.some((tab) =>
      (tab.projects || []).some((p) => p.slug === baseSlug)
    );
    if (slugExists) {
      slug = generateUniqueSlug(baseSlug);
    }

    const projectData = {
      projectName,
      slug,
      projectImage,
      tags,
      projectShortDesc,
      projectLongDesc,
    };

    const validation = projectSchema.safeParse(projectData);
    if (!validation.success) {
      return failed(validation.error.issues[0].message);
    }

    const result = await projectModel.findByIdAndUpdate(tabId, {
      $push: { projects: validation.data },
    });
    if (!result) return failed("Category not found");

    revalidateProjectRoutes(tabId, [slug]);
    return { success: true, msg: "Project added successfully", slug };
  } catch (error) {
    console.error("Error adding project:", error);
    return failed("Failed to add project");
  }
}

export async function updateProject(tabId, projectSlug, formData) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(tabId)) return failed("Invalid category id");

  const projectName = formData.get("projectName");
  if (typeof projectName !== "string") return failed("Project name is required");

  const projectImage = formData.get("projectImage");
  if (!isValidId(projectImage)) {
    return failed("Please select a valid thumbnail image");
  }

  const nextSlug = generateSlug(
    String(formData.get("slug") || projectName || "")
  );

  const projectData = {
    projectName,
    slug: nextSlug,
    projectImage,
    tags: String(formData.get("tags") || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    projectShortDesc: formData.get("projectShortDesc"),
    projectLongDesc: formData.get("projectLongDesc") || "",
  };

  const validation = projectSchema.safeParse(projectData);
  if (!validation.success) {
    return failed(validation.error.issues[0].message);
  }

  try {
    await connectMongo();

    if (validation.data.slug !== projectSlug) {
      const collision = await projectModel.findOne({
        "projects.slug": validation.data.slug,
      });
      if (collision) {
        return failed("Another project already uses this slug");
      }
    }

    const result = await projectModel.findOneAndUpdate(
      { _id: tabId, "projects.slug": projectSlug },
      {
        $set: {
          "projects.$.projectName": validation.data.projectName,
          "projects.$.slug": validation.data.slug,
          "projects.$.projectImage": validation.data.projectImage,
          "projects.$.tags": validation.data.tags,
          "projects.$.projectShortDesc": validation.data.projectShortDesc,
          "projects.$.projectLongDesc": validation.data.projectLongDesc,
        },
      }
    );
    if (!result) return failed("Project not found");

    revalidateProjectRoutes(tabId, [projectSlug, validation.data.slug]);
    return { success: true, msg: "Project updated successfully" };
  } catch (error) {
    console.error("Error updating project:", error);
    return failed("Failed to update project");
  }
}

export async function deleteProjectTab(tabId) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(tabId)) return failed("Invalid category id");

  try {
    await connectMongo();
    const deleted = await projectModel.findByIdAndDelete(tabId);
    if (!deleted) return failed("Category not found");
    revalidateProjectRoutes(tabId);
    return { success: true, msg: "Category deleted successfully" };
  } catch (error) {
    console.error("Error deleting project category:", error);
    return failed("Delete failed");
  }
}

export async function deleteProject(tabId, projectSlug) {
  if (!(await isAdmin())) return unauthorized();
  if (!isValidId(tabId)) return failed("Invalid category id");
  if (typeof projectSlug !== "string") return failed("Invalid project slug");

  try {
    await connectMongo();
    const result = await projectModel.updateOne(
      { _id: tabId, "projects.slug": projectSlug },
      { $pull: { projects: { slug: projectSlug } } }
    );
    if (!result.matchedCount) return failed("Project not found");
    revalidateProjectRoutes(tabId, [projectSlug]);
    return { success: true, msg: "Project removed successfully" };
  } catch (error) {
    console.error("Error removing project:", error);
    return failed("Delete failed");
  }
}

export async function backfillProjectSlugs() {
  if (!(await isAdmin())) return unauthorized();
  try {
    await connectMongo();
    const tabs = await projectModel.find({}).lean();
    let updated = 0;

    for (const tab of tabs) {
      let changed = false;
      const tabUpdates = [];
      for (const [i, project] of (tab.projects || []).entries()) {
        const updates = {};
        if (!project.slug) {
          updates.slug =
            generateSlug(project.projectName || "project") +
            "-" +
            Date.now().toString(36).slice(-4);
        }
        if (!project.tags) {
          updates.tags = [];
        }
        if (!project.projectLongDesc && project.projectLongDesc !== "") {
          updates.projectLongDesc = "";
        }
        if (Object.keys(updates).length > 0) {
          tabUpdates.push({ index: i, updates });
          changed = true;
        }
      }
      if (changed) {
        const setFields = {};
        for (const { index, updates } of tabUpdates) {
          for (const [key, value] of Object.entries(updates)) {
            setFields[`projects.${index}.${key}`] = value;
          }
        }
        await projectModel.findByIdAndUpdate(tab._id, { $set: setFields });
        updated += tabUpdates.length;
      }
    }

    revalidateProjectRoutes();
    return { success: true, msg: `Updated ${updated} projects` };
  } catch (error) {
    console.error("Error backfilling project data:", error);
    return failed("Backfill failed");
  }
}
