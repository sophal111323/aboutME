import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const settings = await prisma.siteSettings.findFirst({
      select: {
        siteTitle: true,
        siteDescription: true,
        seoKeywords: true,
        ogImageUrl: true,
        showGithubStats: true,
        showServices: true,
        maintenanceMode: true,
        services: true,
        footerText: true,
      },
    });
    return apiSuccess(settings);
  } catch (error) {
    return handleApiError(error, "GET /api/settings");
  }
}
