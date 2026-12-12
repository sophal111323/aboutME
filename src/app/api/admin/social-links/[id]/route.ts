import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { socialLinkSchema } from "@/validations";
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
    const parsed = socialLinkSchema.partial().parse(body);

    const updated = await prisma.socialLink.update({
      where: { id },
      data: {
        ...(parsed.platform !== undefined && {
          platform: sanitizeText(parsed.platform).toLowerCase(),
        }),
        ...(parsed.label !== undefined && { label: sanitizeText(parsed.label) }),
        ...(parsed.url !== undefined && { url: parsed.url }),
        ...(parsed.iconName !== undefined && {
          iconName: parsed.iconName ? sanitizeText(parsed.iconName) : null,
        }),
        ...(parsed.visible !== undefined && { visible: parsed.visible }),
        ...(parsed.sortOrder !== undefined && { sortOrder: parsed.sortOrder }),
      },
    });

    revalidateTag("social");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/social-links/[id]");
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
    await prisma.socialLink.delete({ where: { id } });

    revalidateTag("social");
    revalidateTag("portfolio");

    return apiSuccess({ deleted: true, id });
  } catch (error) {
    return handleApiError(error, "DELETE /api/admin/social-links/[id]");
  }
}
