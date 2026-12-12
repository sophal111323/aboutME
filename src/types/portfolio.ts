export interface ProfileData {
  id: string;
  fullName: string;
  headline: string;
  subheadline: string;
  bio: string;
  shortBio: string;
  avatarUrl?: string | null;
  resumeUrl?: string | null;
  location: string;
  email: string;
  phone?: string | null;
  availabilityStatus: string;
  yearsOfExperience: number;
  githubUsername: string;
}

export interface SkillData {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  iconName?: string | null;
  featured: boolean;
  sortOrder: number;
}

export interface ExperienceData {
  id: string;
  company: string;
  role: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  companyUrl?: string | null;
  sortOrder: number;
}

export interface EducationData {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  location?: string | null;
  startDate: string;
  endDate?: string | null;
  isCurrent: boolean;
  grade?: string | null;
  description?: string | null;
}

export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  coverImageUrl?: string | null;
  galleryImages: string[];
  techStack: string[];
  category: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  views: number;
}

export interface SocialLinkData {
  id: string;
  platform: string;
  label: string;
  url: string;
  iconName?: string | null;
  visible: boolean;
  sortOrder: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface GitHubLanguage {
  name: string;
  percentage: number;
  color: string;
}

export interface GitHubStatsData {
  username: string;
  publicRepos: number;
  totalStars: number;
  followers: number;
  following: number;
  contributionsEstimate: number;
  topLanguages: GitHubLanguage[];
  profileUrl: string;
}
