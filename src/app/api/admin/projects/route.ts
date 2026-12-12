import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { projectCreateSchema } from "@/validations";
import { sanitizeStringArray, sanitizeText, slugify } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return apiSuccess(projects, 200, { total: projects.length });
  } catch (error) {
    return handleApiError(error, "GET /api/admin/projects");
  }
}

export async function POST(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = projectCreateSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const baseSlug = parsed.slug || slugify(parsed.title) || `project-${Date.now()}`;
    const existingSlug = await prisma.project.findUnique({
      where: { slug: baseSlug },
      select: { id: true },
    });
    const finalSlug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const project = await prisma.project.create({
      data: {
        profileId,
        title: sanitizeText(parsed.title),
        slug: finalSlug,
        summary: sanitizeText(parsed.summary),
        description: sanitizeText(parsed.description),
        coverImageUrl: parsed.coverImageUrl,
        galleryImages: parsed.galleryImages,
        techStack: sanitizeStringArray(parsed.techStack),
        category: sanitizeText(parsed.category),
        liveUrl: parsed.liveUrl,
        githubUrl: parsed.githubUrl,
        featured: parsed.featured,
        published: parsed.published,
        sortOrder: parsed.sortOrder,
      },
    });

    revalidateTag("projects");
    revalidateTag("portfolio");

    return apiSuccess(project, 201);
  } catch (error) {
    return handleApiError(error, "POST /api/admin/projects");
  }
}
