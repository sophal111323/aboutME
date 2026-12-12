import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { experienceSchema } from "@/validations";
import { sanitizeStringArray, sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const items = await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    });
    return apiSuccess(items);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/experience");
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = experienceSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const created = await prisma.experience.create({
      data: {
        profileId,
        company: sanitizeText(parsed.company),
        role: sanitizeText(parsed.role),
        location: sanitizeText(parsed.location),
        employmentType: sanitizeText(parsed.employmentType),
        startDate: new Date(parsed.startDate),
        endDate: parsed.isCurrent || !parsed.endDate ? null : new Date(parsed.endDate),
        isCurrent: parsed.isCurrent,
        description: sanitizeText(parsed.description),
        highlights: sanitizeStringArray(parsed.highlights),
        techStack: sanitizeStringArray(parsed.techStack),
        companyUrl: parsed.companyUrl,
        sortOrder: parsed.sortOrder,
      },
    });

    revalidateTag("experience");
    revalidateTag("portfolio");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/admin/experience");
  }
}
