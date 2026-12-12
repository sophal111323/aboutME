import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const project = await prisma.project.findFirst({
      where: {
        published: true,
        OR: [{ id }, { slug: id }],
      },
    });

    if (!project) {
      return apiError("NOT_FOUND", "Project not found.", 404);
    }

    // Increment view count without blocking response
    prisma.project
      .update({
        where: { id: project.id },
        data: { views: { increment: 1 } },
      })
      .catch(() => {});

    return apiSuccess(project);
  } catch (error) {
    return handleApiError(error, "GET /api/projects/[id]");
  }
}
