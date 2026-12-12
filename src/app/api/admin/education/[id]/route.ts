import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { educationSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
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
    const parsed = educationSchema.partial().parse(body);

    const updated = await prisma.education.update({
      where: { id },
      data: {
        ...(parsed.institution !== undefined && {
          institution: sanitizeText(parsed.institution),
        }),
        ...(parsed.degree !== undefined && { degree: sanitizeText(parsed.degree) }),
        ...(parsed.fieldOfStudy !== undefined && {
          fieldOfStudy: sanitizeText(parsed.fieldOfStudy),
        }),
        ...(parsed.location !== undefined && {
          location: parsed.location ? sanitizeText(parsed.location) : null,
        }),
        ...(parsed.startDate !== undefined && { startDate: new Date(parsed.startDate) }),
        ...(parsed.endDate !== undefined && {
          endDate: parsed.endDate ? new Date(parsed.endDate) : null,
        }),
        ...(parsed.isCurrent !== undefined && {
          isCurrent: parsed.isCurrent,
          ...(parsed.isCurrent ? { endDate: null } : {}),
        }),
        ...(parsed.grade !== undefined && {
          grade: parsed.grade ? sanitizeText(parsed.grade) : null,
        }),
        ...(parsed.description !== undefined && {
          description: parsed.description ? sanitizeText(parsed.description) : null,
        }),
        ...(parsed.sortOrder !== undefined && { sortOrder: parsed.sortOrder }),
      },
    });

    revalidateTag("education");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/education/[id]");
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
    await prisma.education.delete({ where: { id } });

    revalidateTag("education");
    revalidateTag("portfolio");

    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/education/[id]");
  }
}
