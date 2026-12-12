import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    });
    return apiSuccess(experiences);
  } catch (error) {
    return handleApiError(error, "GET /api/experience");
  }
}
