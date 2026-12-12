import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const links = await prisma.socialLink.findMany({
      where: { visible: true },
      orderBy: { sortOrder: "asc" },
    });
    return apiSuccess(links);
  } catch (error) {
    return handleApiError(error, "GET /api/social-links");
  }
}
