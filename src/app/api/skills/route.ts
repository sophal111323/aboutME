import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    return apiSuccess(skills);
  } catch (error) {
    return handleApiError(error, "GET /api/skills");
  }
}
