import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { experienceSchema } from "@/validations";
import { sanitizeStringArray, sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = experienceSchema.partial().parse(body);

    const updated = await prisma.experience.update({
      where: { id },
      data: {
        ...(parsed.company !== undefined && { company: sanitizeText(parsed.company) }),
        ...(parsed.role !== undefined && { role: sanitizeText(parsed.role) }),
        ...(parsed.location !== undefined && { location: sanitizeText(parsed.location) }),
        ...(parsed.employmentType !== undefined && {
          employmentType: sanitizeText(parsed.employmentType),
        }),
        ...(parsed.startDate !== undefined && { startDate: new Date(parsed.startDate) }),
        ...(parsed.endDate !== undefined && {
          endDate: parsed.endDate ? new Date(parsed.endDate) : null,
        }),
        ...(parsed.isCurrent !== undefined && {
          isCurrent: parsed.isCurrent,
          ...(parsed.isCurrent ? { endDate: null } : {}),
        }),
        ...(parsed.description !== undefined && {
          description: sanitizeText(parsed.description),
        }),
        ...(parsed.highlights !== undefined && {
          highlights: sanitizeStringArray(parsed.highlights),
        }),
        ...(parsed.techStack !== undefined && {
          techStack: sanitizeStringArray(parsed.techStack),
        }),
        ...(parsed.companyUrl !== undefined && { companyUrl: parsed.companyUrl }),
        ...(parsed.sortOrder !== undefined && { sortOrder: parsed.sortOrder }),
      },
    });

    revalidateTag("experience");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/experience/[id]");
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
    await prisma.experience.delete({ where: { id } });

    revalidateTag("experience");
    revalidateTag("portfolio");

    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/experience/[id]");
  }
}
