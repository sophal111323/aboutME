import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { skillSchema } from "@/validations";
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
    const parsed = skillSchema.partial().parse(body);

    const updated = await prisma.skill.update({
      where: { id },
      data: {
        ...(parsed.name !== undefined && { name: sanitizeText(parsed.name) }),
        ...(parsed.category !== undefined && {
          category: sanitizeText(parsed.category),
        }),
        ...(parsed.proficiency !== undefined && {
          proficiency: parsed.proficiency,
        }),
        ...(parsed.iconName !== undefined && {
          iconName: parsed.iconName ? sanitizeText(parsed.iconName) : null,
        }),
        ...(parsed.featured !== undefined && { featured: parsed.featured }),
        ...(parsed.sortOrder !== undefined && { sortOrder: parsed.sortOrder }),
      },
    });

    revalidateTag("skills");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/skills/[id]");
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
    await prisma.skill.delete({ where: { id } });

    revalidateTag("skills");
    revalidateTag("portfolio");

    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/skills/[id]");
  }
}
