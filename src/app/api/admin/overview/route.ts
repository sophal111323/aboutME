import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const [
      totalProjects,
      publishedProjects,
      totalSkills,
      totalExperiences,
      totalEducation,
      unreadMessages,
      totalMessages,
      viewsAgg,
      recentMessages,
      recentProjects,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { published: true } }),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.education.count(),
      prisma.contactMessage.count({ where: { status: "UNREAD" } }),
      prisma.contactMessage.count(),
      prisma.project.aggregate({ _sum: { views: true } }),
      prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          email: true,
          subject: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.project.findMany({
        orderBy: { updatedAt: "desc" },
        take: 5,
        select: {
          id: true,
          title: true,
          category: true,
          published: true,
          featured: true,
          views: true,
          updatedAt: true,
        },
      }),
    ]);

    return apiSuccess({
      stats: {
        totalProjects,
        publishedProjects,
        totalSkills,
        totalExperiences,
        totalEducation,
        unreadMessages,
        totalMessages,
        totalViews: viewsAgg._sum.views ?? 0,
      },
      recentMessages,
      recentProjects,
    });
  } catch (error) {
    return handleApiError(error, "GET /api/admin/overview");
  }
}
