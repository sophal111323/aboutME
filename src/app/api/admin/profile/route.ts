import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPrimaryProfileId, requireAdmin } from "@/lib/auth";
import { profileUpdateSchema } from "@/validations";
import { sanitizeText } from "@/lib/sanitize";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const profileId = await getPrimaryProfileId(guard.admin.id);
    const profile = await prisma.profile.findUnique({
      where: { id: profileId },
    });
    return apiSuccess(profile);
  } catch (error) {
    return handleApiError(error, "GET /api/admin/profile");
  }
}

export async function PATCH(request: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.authorized) return guard.response;

  try {
    const body = await request.json();
    const parsed = profileUpdateSchema.parse(body);
    const profileId = await getPrimaryProfileId(guard.admin.id);

    const updated = await prisma.profile.update({
      where: { id: profileId },
      data: {
        fullName: sanitizeText(parsed.fullName),
        headline: sanitizeText(parsed.headline),
        subheadline: sanitizeText(parsed.subheadline),
        bio: sanitizeText(parsed.bio),
        shortBio: sanitizeText(parsed.shortBio),
        avatarUrl: parsed.avatarUrl,
        resumeUrl: parsed.resumeUrl,
        location: sanitizeText(parsed.location),
        email: parsed.email.toLowerCase(),
        phone: parsed.phone ? sanitizeText(parsed.phone) : null,
        availabilityStatus: sanitizeText(parsed.availabilityStatus),
        yearsOfExperience: parsed.yearsOfExperience,
        githubUsername: sanitizeText(parsed.githubUsername),
      },
    });

    revalidateTag("profile");
    revalidateTag("portfolio");

    return apiSuccess(updated);
  } catch (error) {
    return handleApiError(error, "PATCH /api/admin/profile");
  }
}
