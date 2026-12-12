import { PrismaClient, AdminRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  FALLBACK_EDUCATION,
  FALLBACK_EXPERIENCES,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SKILLS,
  FALLBACK_SOCIALS,
} from "../src/lib/fallback-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const adminName = process.env.ADMIN_NAME || "Sokphal.site";

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: {
      email: adminEmail,
      passwordHash,
      name: adminName,
      role: AdminRole.SUPER_ADMIN,
    },
  });

  let profile = await prisma.profile.findFirst({
    where: { adminId: admin.id },
  });

  if (!profile) {
    profile = await prisma.profile.create({
      data: {
        adminId: admin.id,
        fullName: FALLBACK_PROFILE.fullName,
        headline: FALLBACK_PROFILE.headline,
        subheadline: FALLBACK_PROFILE.subheadline,
        bio: FALLBACK_PROFILE.bio,
        shortBio: FALLBACK_PROFILE.shortBio,
        avatarUrl: FALLBACK_PROFILE.avatarUrl ?? null,
        resumeUrl: FALLBACK_PROFILE.resumeUrl ?? null,
        location: FALLBACK_PROFILE.location,
        email: FALLBACK_PROFILE.email,
        phone: FALLBACK_PROFILE.phone ?? null,
        availabilityStatus: FALLBACK_PROFILE.availabilityStatus,
        yearsOfExperience: FALLBACK_PROFILE.yearsOfExperience,
        githubUsername: process.env.GITHUB_USERNAME || FALLBACK_PROFILE.githubUsername,
      },
    });
  }

  const skillCount = await prisma.skill.count({ where: { profileId: profile.id } });
  if (skillCount === 0) {
    await prisma.skill.createMany({
      data: FALLBACK_SKILLS.map((s) => ({
        profileId: profile.id,
        name: s.name,
        category: s.category,
        proficiency: s.proficiency,
        iconName: s.iconName ?? null,
        featured: s.featured,
        sortOrder: s.sortOrder,
      })),
    });
  }

  const expCount = await prisma.experience.count({ where: { profileId: profile.id } });
  if (expCount === 0) {
    await prisma.experience.createMany({
      data: FALLBACK_EXPERIENCES.map((e) => ({
        profileId: profile.id,
        company: e.company,
        role: e.role,
        location: e.location,
        employmentType: e.employmentType,
        startDate: new Date(e.startDate),
        endDate: e.endDate ? new Date(e.endDate) : null,
        isCurrent: e.isCurrent,
        description: e.description,
        highlights: e.highlights,
        techStack: e.techStack,
        companyUrl: e.companyUrl ?? null,
        sortOrder: e.sortOrder,
      })),
    });
  }

  const eduCount = await prisma.education.count({ where: { profileId: profile.id } });
  if (eduCount === 0) {
    await prisma.education.createMany({
      data: FALLBACK_EDUCATION.map((ed, idx) => ({
        profileId: profile.id,
        institution: ed.institution,
        degree: ed.degree,
        fieldOfStudy: ed.fieldOfStudy,
        location: ed.location ?? null,
        startDate: new Date(ed.startDate),
        endDate: ed.endDate ? new Date(ed.endDate) : null,
        isCurrent: ed.isCurrent,
        grade: ed.grade ?? null,
        description: ed.description ?? null,
        sortOrder: idx + 1,
      })),
    });
  }

  const projectCount = await prisma.project.count({ where: { profileId: profile.id } });
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: FALLBACK_PROJECTS.map((p) => ({
        profileId: profile.id,
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        description: p.description,
        coverImageUrl: p.coverImageUrl ?? null,
        galleryImages: p.galleryImages,
        techStack: p.techStack,
        category: p.category,
        liveUrl: p.liveUrl ?? null,
        githubUrl: p.githubUrl ?? null,
        featured: p.featured,
        published: p.published,
        sortOrder: p.sortOrder,
        views: p.views,
      })),
    });
  }

  const socialCount = await prisma.socialLink.count({ where: { profileId: profile.id } });
  if (socialCount === 0) {
    await prisma.socialLink.createMany({
      data: FALLBACK_SOCIALS.map((s) => ({
        profileId: profile.id,
        platform: s.platform,
        label: s.label,
        url: s.url,
        iconName: s.iconName ?? null,
        visible: s.visible,
        sortOrder: s.sortOrder,
      })),
    });
  }

  const settingsCount = await prisma.siteSettings.count();
  if (settingsCount === 0) {
    await prisma.siteSettings.create({
      data: {
        siteTitle: "Sokphal.site | Full-Stack Software Architect & UI/UX Engineer",
        siteDescription: FALLBACK_PROFILE.subheadline,
        seoKeywords: ["Next.js", "TypeScript", "Full-Stack", "PostgreSQL", "UI/UX"],
        showGithubStats: true,
        showServices: true,
        maintenanceMode: false,
        services: JSON.parse(JSON.stringify(FALLBACK_SERVICES)),
        footerText:
          "Designing and engineering resilient full-stack systems with refined interfaces.",
      },
    });
  }

  console.log(`Seed completed successfully for admin: ${admin.email}`);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
