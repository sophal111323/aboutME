import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/") ||
      val.startsWith("#") ||
      val.startsWith("mailto:") ||
      /^https?:\/\/.+/.test(val),
    "Must be a valid URL, path, or mailto link"
  )
  .optional()
  .nullable()
  .transform((v) => (v === "" ? null : v ?? null));

export const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  headline: z.string().trim().min(5).max(160),
  subheadline: z.string().trim().min(10).max(400),
  bio: z.string().trim().min(20).max(4000),
  shortBio: z.string().trim().min(10).max(240),
  avatarUrl: optionalUrl,
  resumeUrl: optionalUrl,
  location: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().max(40).optional().nullable(),
  availabilityStatus: z.string().trim().min(2).max(80),
  yearsOfExperience: z.coerce.number().int().min(0).max(60),
  githubUsername: z.string().trim().min(1).max(60),
});

export const projectCreateSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens")
    .optional(),
  summary: z.string().trim().min(10, "Summary is required").max(320),
  description: z.string().trim().min(15, "Description is required").max(8000),
  coverImageUrl: optionalUrl,
  galleryImages: z.array(z.string().trim().min(1)).max(10).default([]),
  techStack: z.array(z.string().trim().min(1).max(40)).min(1, "Add at least one technology").max(20),
  category: z.string().trim().min(2).max(50).default("Full-Stack"),
  liveUrl: optionalUrl,
  githubUrl: optionalUrl,
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const projectUpdateSchema = projectCreateSchema.partial();

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(60),
  category: z.string().trim().min(2, "Category is required").max(40),
  proficiency: z.coerce.number().int().min(0).max(100),
  iconName: z.string().trim().max(40).optional().nullable(),
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(2).max(100),
  role: z.string().trim().min(2).max(120),
  location: z.string().trim().min(2).max(100),
  employmentType: z.string().trim().min(2).max(40).default("Full-time"),
  startDate: z.string().refine((d) => !Number.isNaN(Date.parse(d)), "Valid start date required"),
  endDate: z
    .string()
    .optional()
    .nullable()
    .refine((d) => !d || !Number.isNaN(Date.parse(d)), "Valid end date required"),
  isCurrent: z.boolean().default(false),
  description: z.string().trim().min(10).max(2000),
  highlights: z.array(z.string().trim().min(2).max(300)).max(10).default([]),
  techStack: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  companyUrl: optionalUrl,
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const educationSchema = z.object({
  institution: z.string().trim().min(2).max(140),
  degree: z.string().trim().min(2).max(140),
  fieldOfStudy: z.string().trim().min(2).max(140),
  location: z.string().trim().max(120).optional().nullable(),
  startDate: z.string().refine((d) => !Number.isNaN(Date.parse(d)), "Valid start date required"),
  endDate: z
    .string()
    .optional()
    .nullable()
    .refine((d) => !d || !Number.isNaN(Date.parse(d)), "Valid end date required"),
  isCurrent: z.boolean().default(false),
  grade: z.string().trim().max(60).optional().nullable(),
  description: z.string().trim().max(1000).optional().nullable(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const socialLinkSchema = z.object({
  platform: z.string().trim().min(2).max(40),
  label: z.string().trim().min(2).max(60),
  url: z
    .string()
    .trim()
    .refine(
      (v) => /^https?:\/\/.+/.test(v) || v.startsWith("mailto:"),
      "Must be an http(s) or mailto URL"
    ),
  iconName: z.string().trim().max(40).optional().nullable(),
  visible: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(140),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
});

export const messageStatusUpdateSchema = z.object({
  status: z.enum(["UNREAD", "READ", "REPLIED", "ARCHIVED"]),
});

export const serviceItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10).max(400),
  icon: z.string().trim().min(1).max(40),
  deliverables: z.array(z.string().trim().min(1).max(60)).max(8),
});

export const siteSettingsUpdateSchema = z.object({
  siteTitle: z.string().trim().min(2).max(120),
  siteDescription: z.string().trim().min(10).max(320),
  seoKeywords: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  ogImageUrl: optionalUrl,
  showGithubStats: z.boolean(),
  showServices: z.boolean(),
  maintenanceMode: z.boolean(),
  services: z.array(serviceItemSchema).max(8).optional(),
  footerText: z.string().trim().min(2).max(240),
  analyticsId: z.string().trim().max(60).optional().nullable(),
});
