import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { projectUpdateSchema } from "@/validations";
import { sanitizeStringArray, sanitizeText } from "@/lib/sanitize";
import { apiError, apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) return apiError("NOT_FOUND", "Project not found.", 404);
    return apiSuccess(project);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/projects/[id]");
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = projectUpdateSchema.parse(body);

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...(parsed.title !== undefined && { title: sanitizeText(parsed.title) }),
        ...(parsed.slug !== undefined && { slug: parsed.slug }),
        ...(parsed.summary !== undefined && { summary: sanitizeText(parsed.summary) }),
        ...(parsed.description !== undefined && {
          description: sanitizeText(parsed.description),
        }),
        ...(parsed.coverImageUrl !== undefined && {
          coverImageUrl: parsed.coverImageUrl,
        }),
        ...(parsed.galleryImages !== undefined && {
          galleryImages: parsed.galleryImages,
        }),
        ...(parsed.techStack !== undefined && {
          techStack: sanitizeStringArray(parsed.techStack),
        }),
        ...(parsed.category !== undefined && {
          category: sanitizeText(parsed.category),
        }),
        ...(parsed.liveUrl !== undefined && { liveUrl: parsed.liveUrl }),
        ...(parsed.githubUrl !== undefined && { githubUrl: parsed.githubUrl }),
        ...(parsed.featured !== undefined && { featured: parsed.featured }),
        ...(parsed.published !== undefined && { published: parsed.published }),
        ...(parsed.sortOrder !== undefined && { sortOrder: parsed.sortOrder }),
      },
    });

    revalidateTag("projects");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/projects/[id]");
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    await prisma.project.delete({ where: { id } });

    revalidateTag("projects");
    revalidateTag("portfolio");

    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/projects/[id]");
  }
}
