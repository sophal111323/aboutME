import { AmbientBackground } from "@/components/ui";
import { Footer, Navbar, ScrollProgress } from "@/components/layout";
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  GitHubStatsSection,
  HeroSection,
  ProjectsSection,
  ServicesSection,
  SkillsSection,
} from "@/components/sections";
import { getPortfolioData } from "@/lib/data";

export default async function HomePage() {
  const {
    profile,
    skills,
    experiences,
    education,
    projects,
    socials,
    services,
    githubStats,
    settings,
  } = await getPortfolioData();

  return (
    <div className="relative min-h-screen flex flex-col">
      <AmbientBackground />
      <ScrollProgress />
      <Navbar
        brandName={profile.fullName}
        avatarUrl={profile.avatarUrl || "/images/sophal.png"}
      />

      <main className="flex-1">
        <HeroSection
          profile={profile}
          socials={socials}
          projectCount={projects.length}
        />
        <AboutSection profile={profile} education={education} />
        <SkillsSection skills={skills} />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        {settings.showGithubStats && <GitHubStatsSection stats={githubStats} />}
        {settings.showServices && <ServicesSection services={services} />}
        <ContactSection profile={profile} socials={socials} />
      </main>

      <Footer
        brandName={profile.fullName}
        avatarUrl={profile.avatarUrl || "/images/sophal.png"}
        footerText={settings.footerText}
        socials={socials.map((s) => ({
          label: s.label,
          href: s.url,
          platform: s.platform,
        }))}
      />
    </div>
  );
}
