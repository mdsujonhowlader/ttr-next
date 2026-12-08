"use server";
import { isAdmin } from "@/lib/auth";
import connectMongo from "@/lib/mongoose";
import blogModel from "@/model/blogs";
import Contact from "@/model/contact";
import imageModel from "@/model/image";
import projectModel from "@/model/project";
import serviceModel from "@/model/service";
import Subscriber from "@/model/subscriber";
import Visitor from "@/model/visitor";

const EMPTY_STATS = {
  services: 0,
  projects: 0,
  projectCategories: 0,
  blogs: 0,
  images: 0,
  contacts: 0,
  unreadContacts: 0,
  subscribers: 0,
  visitors: 0,
  visitorsToday: 0,
  visitorsWeek: 0,
};

export async function getDashboardStats() {
  if (!(await isAdmin())) return EMPTY_STATS;
  try {
    await connectMongo();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [
      servicesCount,
      projectAgg,
      projectCategoriesCount,
      blogsCount,
      imagesCount,
      contactsCount,
      unreadContactsCount,
      subscribersCount,
      totalVisitors,
      todayVisitors,
      weekVisitors,
    ] = await Promise.all([
      serviceModel.countDocuments(),
      projectModel.aggregate([
        {
          $project: {
            count: { $size: { $ifNull: ["$projects", []] } },
          },
        },
        { $group: { _id: null, total: { $sum: "$count" } } },
      ]),
      projectModel.countDocuments(),
      blogModel.countDocuments(),
      imageModel.countDocuments(),
      Contact.countDocuments(),
      Contact.countDocuments({
        $or: [{ status: "new" }, { status: { $exists: false } }],
      }),
      Subscriber.countDocuments(),
      Visitor.countDocuments(),
      Visitor.countDocuments({ visitedAt: { $gte: today } }),
      Visitor.countDocuments({ visitedAt: { $gte: weekAgo } }),
    ]);

    return {
      services: servicesCount,
      projects: projectAgg[0]?.total || 0,
      projectCategories: projectCategoriesCount,
      blogs: blogsCount,
      images: imagesCount,
      contacts: contactsCount,
      unreadContacts: unreadContactsCount,
      subscribers: subscribersCount,
      visitors: totalVisitors,
      visitorsToday: todayVisitors,
      visitorsWeek: weekVisitors,
    };
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return EMPTY_STATS;
  }
}

export async function getAnalyticsSummary() {
  if (!(await isAdmin())) {
    return { topPages: [], dailyTrend: [], recentVisits: [] };
  }
  try {
    await connectMongo();

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [topPages, dailyTrend, recentVisits] = await Promise.all([
      Visitor.aggregate([
        { $group: { _id: { $ifNull: ["$page", "/"] }, visits: { $sum: 1 } } },
        { $sort: { visits: -1 } },
        { $limit: 10 },
      ]),
      Visitor.aggregate([
        { $match: { visitedAt: { $gte: weekAgo } } },
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$visitedAt" },
            },
            visits: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),
      Visitor.find({})
        .sort({ visitedAt: -1 })
        .limit(20)
        .lean(),
    ]);

    return {
      topPages: topPages.map((p) => ({ page: p._id, visits: p.visits })),
      dailyTrend: dailyTrend.map((d) => ({ day: d._id, visits: d.visits })),
      recentVisits: recentVisits.map((v) => ({
        id: v._id.toString(),
        page: v.page || "/",
        ip: v.ip || "unknown",
        userAgent: v.userAgent || "",
        visitedAt: v.visitedAt ? new Date(v.visitedAt).toISOString() : "",
      })),
    };
  } catch (error) {
    console.error("Analytics summary error:", error);
    return { topPages: [], dailyTrend: [], recentVisits: [] };
  }
}
