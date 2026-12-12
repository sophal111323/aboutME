import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { socialLinkSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const items = await prisma.socialLink.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return apiSuccess(items);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/social-links");
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = socialLinkSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const created = await prisma.socialLink.create({
      data: {
        profileId,
        platform: sanitizeText(parsed.platform).toLowerCase(),
        label: sanitizeText(parsed.label),
        url: parsed.url,
        iconName: parsed.iconName ? sanitizeText(parsed.iconName) : null,
        visible: parsed.visible,
        sortOrder: parsed.sortOrder,
      },
    });

    revalidateTag("social");
    revalidateTag("portfolio");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/admin/social-links");
  }
}
