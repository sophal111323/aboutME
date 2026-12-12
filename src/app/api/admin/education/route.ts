import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { educationSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const items = await prisma.education.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    });
    return apiSuccess(items);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/education");
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = educationSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const created = await prisma.education.create({
      data: {
        profileId,
        institution: sanitizeText(parsed.institution),
        degree: sanitizeText(parsed.degree),
        fieldOfStudy: sanitizeText(parsed.fieldOfStudy),
        location: parsed.location ? sanitizeText(parsed.location) : null,
        startDate: new Date(parsed.startDate),
        endDate: parsed.isCurrent || !parsed.endDate ? null : new Date(parsed.endDate),
        isCurrent: parsed.isCurrent,
        grade: parsed.grade ? sanitizeText(parsed.grade) : null,
        description: parsed.description ? sanitizeText(parsed.description) : null,
        sortOrder: parsed.sortOrder,
      },
    });

    revalidateTag("education");
    revalidateTag("portfolio");

    return apiSuccess(created, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/admin/education");
  }
}
