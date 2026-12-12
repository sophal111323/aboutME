import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  FALLBACK_EDUCATION,
  FALLBACK_EXPERIENCES,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SKILLS,
  FALLBACK_SOCIALS,
} from "@/lib/fallback-data";
import { fetchGitHubStats } from "@/lib/github";
import type {
  EducationData,
  ExperienceData,
  GitHubStatsData,
  ProfileData,
  ProjectData,
  ServiceItem,
  SkillData,
  SocialLinkData,
} from "@/types/portfolio";

export interface PortfolioPayload {
  profile: ProfileData;
  skills: SkillData[];
  experiences: ExperienceData[];
  education: EducationData[];
  projects: ProjectData[];
  socials: SocialLinkData[];
  services: ServiceItem[];
  githubStats: GitHubStatsData;
  settings: {
    siteTitle: string;
    siteDescription: string;
    showGithubStats: boolean;
    showServices: boolean;
    maintenanceMode: boolean;
    footerText: string;
  };
  source: "database" | "fallback";
}

async function fetchPortfolioBase(): Promise<Omit<PortfolioPayload, "githubStats">> {
    try {
      const [profile, settings] = await Promise.all([
        prisma.profile.findFirst({
          include: {
            skills: { orderBy: [{ sortOrder: "asc" }, { name: "asc" }] },
            experiences: { orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }] },
            educations: { orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }] },
            projects: {
              where: { published: true },
              orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
            },
            socialLinks: {
              where: { visible: true },
              orderBy: { sortOrder: "asc" },
            },
          },
        }),
        prisma.siteSettings.findFirst(),
      ]);

      if (!profile) {
        return {
          profile: FALLBACK_PROFILE,
          skills: FALLBACK_SKILLS,
          experiences: FALLBACK_EXPERIENCES,
          education: FALLBACK_EDUCATION,
          projects: FALLBACK_PROJECTS,
          socials: FALLBACK_SOCIALS,
          services: FALLBACK_SERVICES,
          settings: {
            siteTitle: "Sokphal.site | Full-Stack Software Architect & UI/UX Engineer",
            siteDescription: FALLBACK_PROFILE.subheadline,
            showGithubStats: true,
            showServices: true,
            maintenanceMode: false,
            footerText:
              "រចនា និងអភិវឌ្ឍប្រព័ន្ធ Full-Stack ដ៏រឹងមាំ ជាមួយផ្ទៃប្រើប្រាស់ដ៏ប្រណីត។",
          },
          source: "fallback",
        };
      }

      const parsedServices =
        Array.isArray(settings?.services) && settings.services.length > 0
          ? (settings.services as unknown as ServiceItem[])
          : FALLBACK_SERVICES;

      return {
        profile: {
          id: profile.id,
          fullName: profile.fullName,
          headline: profile.headline,
          subheadline: profile.subheadline,
          bio: profile.bio,
          shortBio: profile.shortBio,
          avatarUrl: profile.avatarUrl,
          resumeUrl: profile.resumeUrl,
          location: profile.location,
          email: profile.email,
          phone: profile.phone,
          availabilityStatus: profile.availabilityStatus,
          yearsOfExperience: profile.yearsOfExperience,
          githubUsername: profile.githubUsername,
        },
        skills: profile.skills.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category,
          proficiency: s.proficiency,
          iconName: s.iconName,
          featured: s.featured,
          sortOrder: s.sortOrder,
        })),
        experiences: profile.experiences.map((e) => ({
          id: e.id,
          company: e.company,
          role: e.role,
          location: e.location,
          employmentType: e.employmentType,
          startDate: e.startDate.toISOString(),
          endDate: e.endDate ? e.endDate.toISOString() : null,
          isCurrent: e.isCurrent,
          description: e.description,
          highlights: e.highlights,
          techStack: e.techStack,
          companyUrl: e.companyUrl,
          sortOrder: e.sortOrder,
        })),
        education: profile.educations.map((ed) => ({
          id: ed.id,
          institution: ed.institution,
          degree: ed.degree,
          fieldOfStudy: ed.fieldOfStudy,
          location: ed.location,
          startDate: ed.startDate.toISOString(),
          endDate: ed.endDate ? ed.endDate.toISOString() : null,
          isCurrent: ed.isCurrent,
          grade: ed.grade,
          description: ed.description,
        })),
        projects: profile.projects.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          summary: p.summary,
          description: p.description,
          coverImageUrl: p.coverImageUrl,
          galleryImages: p.galleryImages,
          techStack: p.techStack,
          category: p.category,
          liveUrl: p.liveUrl,
          githubUrl: p.githubUrl,
          featured: p.featured,
          published: p.published,
          sortOrder: p.sortOrder,
          views: p.views,
        })),
        socials: profile.socialLinks.map((s) => ({
          id: s.id,
          platform: s.platform,
          label: s.label,
          url: s.url,
          iconName: s.iconName,
          visible: s.visible,
          sortOrder: s.sortOrder,
        })),
        services: parsedServices,
        settings: {
          siteTitle:
            settings?.siteTitle ||
            "Sokphal.site | Full-Stack Software Architect & UI/UX Engineer",
          siteDescription: settings?.siteDescription || profile.subheadline,
          showGithubStats: settings?.showGithubStats ?? true,
          showServices: settings?.showServices ?? true,
          maintenanceMode: settings?.maintenanceMode ?? false,
          footerText:
            settings?.footerText ||
            "រចនា និងអភិវឌ្ឍប្រព័ន្ធ Full-Stack ដ៏រឹងមាំ ជាមួយផ្ទៃប្រើប្រាស់ដ៏ប្រណីត។",
        },
        source: "database",
      };
    } catch {
      return {
        profile: FALLBACK_PROFILE,
        skills: FALLBACK_SKILLS,
        experiences: FALLBACK_EXPERIENCES,
        education: FALLBACK_EDUCATION,
        projects: FALLBACK_PROJECTS,
        socials: FALLBACK_SOCIALS,
        services: FALLBACK_SERVICES,
        settings: {
          siteTitle: "Sokphal.site | Full-Stack Software Architect & UI/UX Engineer",
          siteDescription: FALLBACK_PROFILE.subheadline,
          showGithubStats: true,
          showServices: true,
          maintenanceMode: false,
          footerText:
            "រចនា និងអភិវឌ្ឍប្រព័ន្ធ Full-Stack ដ៏រឹងមាំ ជាមួយផ្ទៃប្រើប្រាស់ដ៏ប្រណីត។",
        },
        source: "fallback",
      };
    }
}

const queryPortfolioFromDB = unstable_cache(
  fetchPortfolioBase,
  ["portfolio-public-data"],
  {
    revalidate: 300,
    tags: [
      "portfolio",
      "profile",
      "projects",
      "skills",
      "experience",
      "education",
      "social",
      "settings",
    ],
  }
);

export async function getPortfolioData(): Promise<PortfolioPayload> {
  const base =
    process.env.NODE_ENV === "development"
      ? await fetchPortfolioBase()
      : await queryPortfolioFromDB();
  const githubStats = await fetchGitHubStats(base.profile.githubUsername);
  return { ...base, githubStats };
}
