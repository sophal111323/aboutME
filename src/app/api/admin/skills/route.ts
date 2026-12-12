import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { skillSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    return apiSuccess(skills);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/skills");
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = skillSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const skill = await prisma.skill.create({
      data: {
        profileId,
        name: sanitizeText(parsed.name),
        category: sanitizeText(parsed.category),
        proficiency: parsed.proficiency,
        iconName: parsed.iconName ? sanitizeText(parsed.iconName) : null,
        featured: parsed.featured,
        sortOrder: parsed.sortOrder,
      },
    });

    revalidateTag("skills");
    revalidateTag("portfolio");

    return apiSuccess(skill, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/admin/skills");
  }
}
