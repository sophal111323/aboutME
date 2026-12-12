import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { siteSettingsUpdateSchema } from "@/validations";
import { sanitizeStringArray, sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    let settings = await prisma.siteSettings.findFirst();
    if (!settings) {
      settings = await prisma.siteSettings.create({ data: {} });
    }
    return apiSuccess(settings);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/settings");
  }
}

export async function PATCH(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = siteSettingsUpdateSchema.parse(body);

    let existing = await prisma.siteSettings.findFirst();
    if (!existing) {
      existing = await prisma.siteSettings.create({ data: {} });
    }

    const updated = await prisma.siteSettings.update({
      where: { id: existing.id },
      data: {
        siteTitle: sanitizeText(parsed.siteTitle),
        siteDescription: sanitizeText(parsed.siteDescription),
        seoKeywords: sanitizeStringArray(parsed.seoKeywords),
        ogImageUrl: parsed.ogImageUrl,
        showGithubStats: parsed.showGithubStats,
        showServices: parsed.showServices,
        maintenanceMode: parsed.maintenanceMode,
        ...(parsed.services !== undefined && {
          services: JSON.parse(JSON.stringify(parsed.services)),
        }),
        footerText: sanitizeText(parsed.footerText),
        analyticsId: parsed.analyticsId ? sanitizeText(parsed.analyticsId) : null,
      },
    });

    revalidateTag("settings");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/settings");
  }
}
