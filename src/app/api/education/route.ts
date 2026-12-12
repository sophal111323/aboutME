import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const education = await prisma.education.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    });
    return apiSuccess(education);
  } catch (error) {
    return handleApiError(error, "GET /api/education");
  }
}
