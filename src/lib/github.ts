import { FALLBACK_GITHUB_STATS } from "@/lib/fallback-data";
import type { GitHubStatsData } from "@/types/portfolio";

interface GitHubUserResponse {
  login: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepoResponse {
  stargazers_count: number;
  language: string | null;
  fork: boolean;
}

const LANGUAGE_PALETTE = ["#7C3AED", "#9333EA", "#C4B5FD", "#DDD6FE"];

export async function fetchGitHubStats(username: string): Promise<GitHubStatsData> {
  if (!username) return FALLBACK_GITHUB_STATS;

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-sophal-app",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return { ...FALLBACK_GITHUB_STATS, username };
    }

    const user: GitHubUserResponse = await userRes.json();
    const repos: GitHubRepoResponse[] = await reposRes.json();

    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

    const langCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }

    const sortedLangs = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    const totalLangCount = sortedLangs.reduce((acc, [, c]) => acc + c, 0) || 1;
    const topLanguages =
      sortedLangs.length > 0
        ? sortedLangs.map(([name, count], idx) => ({
            name,
            percentage: Math.max(1, Math.round((count / totalLangCount) * 100)),
            color: LANGUAGE_PALETTE[idx % LANGUAGE_PALETTE.length],
          }))
        : FALLBACK_GITHUB_STATS.topLanguages;

    return {
      username: user.login || username,
      publicRepos: user.public_repos ?? FALLBACK_GITHUB_STATS.publicRepos,
      totalStars,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      contributionsEstimate: Math.max(ownRepos.length * 32, 420),
      topLanguages,
      profileUrl: user.html_url || `https://github.com/${username}`,
    };
  } catch {
    return { ...FALLBACK_GITHUB_STATS, username };
  }
}
