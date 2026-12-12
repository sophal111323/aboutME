import { prisma } from "@/lib/prisma";
import { fetchGitHubStats } from "@/lib/github";
import { apiSuccess, handleApiError } from "@/lib/api-response";

export async function GET() {
  try {
    let username = process.env.GITHUB_USERNAME || "sophal-dev";
    try {
      const profile = await prisma.profile.findFirst({
        select: { githubUsername: true },
      });
      if (profile?.githubUsername) {
        username = profile.githubUsername;
      }
    } catch {
      // Fallback to env username if DB is not yet migrated
    }

    const stats = await fetchGitHubStats(username);
    return apiSuccess(stats);
  } catch (error) {
    return handleApiError(error, "GET /api/github");
  }
}
