import { prisma } from "@/lib/prisma";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst({
      select: {
        id: true,
        fullName: true,
        headline: true,
        subheadline: true,
        bio: true,
        shortBio: true,
        avatarUrl: true,
        resumeUrl: true,
        location: true,
        email: true,
        availabilityStatus: true,
        yearsOfExperience: true,
        githubUsername: true,
        updatedAt: true,
      },
    });

    return apiSuccess(profile);
  } catch (error) {
    return handleApiError(error, "GET /api/profile");
  }
}
