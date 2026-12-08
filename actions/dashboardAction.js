"use server";
import connectMongo from "@/lib/mongoose";
import serviceModel from "@/model/service";
import projectModel from "@/model/project";
import blogModel from "@/model/blogs";
import imageModel from "@/model/image";
import Contact from "@/model/contact";
import Subscriber from "@/model/subscriber";
import Visitor from "@/model/visitor";
import { isAdmin } from "@/lib/auth";

const EMPTY_STATS = {
  services: 0,
  projects: 0,
  projectCategories: 0,
  blogs: 0,
  images: 0,
  contacts: 0,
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
