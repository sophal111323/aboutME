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

export const FALLBACK_PROFILE: ProfileData = {
  id: "default-profile",
  fullName: "Sokphal.site",
  headline: "Full-Stack Software Architect & UI/UX Engineer",
  subheadline:
    "ខ្ញុំរចនា និងអភិវឌ្ឍកម្មវិធីវេបដែលមានល្បឿនលឿន និងសុវត្ថិភាពខ្ពស់ ជាមួយនឹង Glassmorphism UI ទំនើប, PostgreSQL Backend ដែលអាចពង្រីកបាន និងស្តង់ដារ Production។",
  bio: "ខ្ញុំជា Full-Stack Software Architect & UI/UX Engineer ដែលផ្តោតលើការបង្កើតកម្មវិធីលឿន ងាយស្រួលប្រើ និងងាយថែទាំ ចាប់ពីការរចនា Database Schema រហូតដល់ចលនា UI ដ៏រលូន។ ក្នុងរយៈពេល 1+ ឆ្នាំកន្លងមកនេះ ខ្ញុំបានរចនា និងដឹកនាំការអភិវឌ្ឍប្រព័ន្ធ SaaS, Dashboard ទិន្នន័យផ្ទាល់ និងឧបករណ៍សម្រាប់អ្នកអភិវឌ្ឍ ដោយប្រើប្រាស់ Next.js, TypeScript, Node.js និង PostgreSQL។",
  shortBio:
    "ផ្សារភ្ជាប់ស្ថាបត្យកម្ម Backend ដ៏រឹងមាំ ជាមួយនឹងការរចនា UI/UX ដ៏ទំនើប និងប្រណីត។",
  avatarUrl: "/images/sophal.png",
  resumeUrl: "#contact",
  location: "ភ្នំពេញ, កម្ពុជា (UTC+7)",
  email: "kanhatepi2011@gmail.com",
  phone: null,
  availabilityStatus: "បើកទទួលគម្រោងថ្មី",
  yearsOfExperience: 1,
  githubUsername: "sophal-dev",
};

export const FALLBACK_SKILLS: SkillData[] = [
  { id: "sk-1", name: "Next.js & React", category: "Frontend", proficiency: 96, featured: true, sortOrder: 1 },
  { id: "sk-2", name: "TypeScript", category: "Frontend", proficiency: 95, featured: true, sortOrder: 2 },
  { id: "sk-3", name: "Tailwind CSS", category: "Frontend", proficiency: 94, featured: true, sortOrder: 3 },
  { id: "sk-4", name: "Framer Motion & Three.js", category: "Frontend", proficiency: 88, featured: true, sortOrder: 4 },
  { id: "sk-5", name: "Node.js & REST / GraphQL", category: "Backend", proficiency: 93, featured: true, sortOrder: 5 },
  { id: "sk-6", name: "Prisma ORM & Zod", category: "Backend", proficiency: 92, featured: true, sortOrder: 6 },
  { id: "sk-7", name: "Auth.js & Security", category: "Backend", proficiency: 90, featured: false, sortOrder: 7 },
  { id: "sk-8", name: "PostgreSQL", category: "Database", proficiency: 92, featured: true, sortOrder: 8 },
  { id: "sk-9", name: "Redis & Caching", category: "Database", proficiency: 86, featured: false, sortOrder: 9 },
  { id: "sk-10", name: "Docker & Linux VPS", category: "DevOps", proficiency: 88, featured: true, sortOrder: 10 },
  { id: "sk-11", name: "Nginx & CI/CD", category: "DevOps", proficiency: 85, featured: false, sortOrder: 11 },
  { id: "sk-12", name: "Figma & Design Systems", category: "Design", proficiency: 90, featured: true, sortOrder: 12 },
];

export const FALLBACK_EXPERIENCES: ExperienceData[] = [
  {
    id: "exp-1",
    company: "Sokphal.site Studio",
    role: "Founder & Full-Stack Developer",
    location: "ភ្នំពេញ, កម្ពុជា",
    employmentType: "Full-time",
    startDate: "2025-06-01",
    endDate: null,
    isCurrent: true,
    description:
      "រចនា អភិវឌ្ឍ និងដាក់ឱ្យដំណើរការប្រព័ន្ធ Payment Gateway (SakuraPay), Reseller API (SakuraAPI) និងវេបសាយបញ្ចូលលុយហ្គេមអនឡាញ 24/7 ជាច្រើនដូចជា TheziessStore, KiritoShop, RounMeow និង PrengChaTopup។",
    highlights: [
      "បង្កើតប្រព័ន្ធទូទាត់ប្រាក់ស្វ័យប្រវត្តិ KHQR, ABA និង Wing ជាមួយការផ្ទៀងផ្ទាត់ប្រតិបត្តិការ Real-Time។",
      "អភិវឌ្ឍ REST API & Webhook សម្រាប់ចែកចាយស្តុកហ្គេមស្វ័យប្រវត្តិ និងគ្រប់គ្រងការបញ្ជាទិញ 24/7។",
      "រចនាស្ថាបត្យកម្ម Next.js App Router + PostgreSQL ជាមួយ UI ល្បឿនលឿន និងសុវត្ថិភាពខ្ពស់។",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "KHQR API", "Tailwind CSS", "Docker"],
    companyUrl: "https://sakurapay.site",
    sortOrder: 1,
  },
  {
    id: "exp-2",
    company: "Freelance Web Development",
    role: "Full-Stack & UI/UX Developer",
    location: "ភ្នំពេញ / Remote",
    employmentType: "Freelance",
    startDate: "2024-10-01",
    endDate: "2025-05-31",
    isCurrent: false,
    description:
      "រចនា និងអភិវឌ្ឍវេបសាយ E-Commerce, ហាងអនឡាញ និងប្រព័ន្ធគ្រប់គ្រងទិន្នន័យសម្រាប់អាជីវកម្ម ដោយផ្តោតលើភាពងាយស្រួលប្រើលើទូរស័ព្ទដៃ និងការរចនាបែបទំនើប។",
    highlights: [
      "បង្កើតវេបសាយ Responsive ពេញលេញដោយប្រើ React, Next.js, Tailwind CSS និង Framer Motion។",
      "ភ្ជាប់ប្រព័ន្ធ Backend API, Authentication និង Database ដោយប្រើ Node.js & PostgreSQL។",
      "ដាក់ឱ្យដំណើរការ និងថែទាំវេបសាយលើ Ubuntu VPS, Nginx និង SSL (HTTPS)។",
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS", "Nginx"],
    companyUrl: null,
    sortOrder: 2,
  },
];

export const FALLBACK_EDUCATION: EducationData[] = [
  {
    id: "edu-1",
    institution: "សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ (RUPP)",
    degree: "B.Sc. in Computer Science",
    fieldOfStudy: "Software Engineering & Distributed Systems",
    location: "ភ្នំពេញ, កម្ពុជា",
    startDate: "2016-10-01",
    endDate: "2020-07-01",
    isCurrent: false,
    grade: "GPA 3.85 / 4.0",
    description:
      "ផ្តោតសំខាន់លើ Algorithms, ប្រព័ន្ធទិន្នន័យ (Database Systems) និង Human-Computer Interaction (HCI)។",
  },
];

export const FALLBACK_PROJECTS: ProjectData[] = [
  {
    id: "proj-1",
    title: "TheziessStore",
    slug: "theziessstore",
    summary:
      "ហាងបញ្ចូលលុយហ្គេមអនឡាញ 24/7 សម្រាប់ Free Fire, Mobile Legends, PUBG, Roblox និង Minecraft ទូទាត់តាម KHQR, ABA, Wing ដោយស្វ័យប្រវត្តិ។",
    description:
      "ប្រព័ន្ធ E-Commerce បញ្ចូលពេជ្រ និងលុយហ្គេមអនឡាញល្បឿនលឿននៅកម្ពុជា។ គាំទ្រការទូទាត់ស្វ័យប្រវត្តិតាម KHQR, ABA និង Wing ជាមួយការផ្ទៀងផ្ទាត់ប្រតិបត្តិការភ្លាមៗ និងប្រព័ន្ធគ្រប់គ្រងស្តុក 24/7។",
    coverImageUrl: "/images/projects/theziessstore.png",
    galleryImages: [],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "KHQR API", "Tailwind CSS"],
    category: "Game Top-Up",
    liveUrl: "https://theziessstore.store",
    githubUrl: null,
    featured: true,
    published: true,
    sortOrder: 1,
    views: 1540,
  },
  {
    id: "proj-2",
    title: "SakuraAPI",
    slug: "sakuraapi",
    summary:
      "ប្រព័ន្ធ Game Top-up Reseller API កម្រិតសហគ្រាស សម្រាប់ចែកចាយស្តុក និងបញ្ចូលលុយហ្គេមដោយស្វ័យប្រវត្តិល្បឿនលឿន។",
    description:
      "Enterprise Reseller API Platform ដែលផ្តល់ជូន REST API, Webhook ផ្ទាល់, ការគ្រប់គ្រង API Keys, Rate Limiting និងប្រព័ន្ធចែកចាយស្តុកហ្គេមស្វ័យប្រវត្តិសម្រាប់ដៃគូអាជីវកម្ម។",
    coverImageUrl: "/images/projects/sakuraapi.png",
    galleryImages: [],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "REST API", "Redis", "Docker"],
    category: "API Platform",
    liveUrl: "https://sakuraapi.lol/",
    githubUrl: null,
    featured: true,
    published: true,
    sortOrder: 2,
    views: 1320,
  },
  {
    id: "proj-3",
    title: "SakuraPay",
    slug: "sakurapay",
    summary:
      "ប្រព័ន្ធច្រកទូទាត់ប្រាក់ពហុអាជីវករ (Multi-Merchant Payment Gateway) ទំនើប រហ័ស និងអាចផ្ទៀងផ្ទាត់បានពិតប្រាកដនៅកម្ពុជា។",
    description:
      "ប្រព័ន្ធទូទាត់ប្រាក់សម្រាប់អាជីវករដែលគាំទ្រការបង្កើត KHQR ស្វ័យប្រវត្តិ, ការផ្ទៀងផ្ទាត់ប្រតិបត្តិការ Real-Time, Merchant Dashboard, Webhook Notifications និងប្រវត្តិប្រតិបត្តិការមានសុវត្ថិភាពខ្ពស់។",
    coverImageUrl: "/images/projects/sakurapay.svg",
    galleryImages: [],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "KHQR", "Auth.js"],
    category: "FinTech",
    liveUrl: "https://sakurapay.site",
    githubUrl: null,
    featured: true,
    published: true,
    sortOrder: 3,
    views: 1180,
  },
  {
    id: "proj-4",
    title: "KiritoShop",
    slug: "kiritoshop",
    summary:
      "វេបសាយបញ្ចូលលុយហ្គេមអនឡាញ Free Fire, Mobile Legends, PUBG Mobile UC និង Roblox ទូទាត់រហ័ស 24/7 តាម KHQR, ABA, Wing។",
    description:
      "ហាងបញ្ចូលលុយហ្គេមអនឡាញដែលរចនាឡើងសម្រាប់ល្បឿន និងបទពិសោធន៍អ្នកប្រើប្រាស់ល្អបំផុតលើទូរស័ព្ទដៃ គាំទ្រការបញ្ជាទិញភ្លាមៗ និងការផ្ទៀងផ្ទាត់ការទូទាត់ស្វ័យប្រវត្តិ។",
    coverImageUrl: "/images/projects/kiritoshop.png",
    galleryImages: [],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "KHQR", "PostgreSQL"],
    category: "Game Top-Up",
    liveUrl: "https://kiritoshop.store/",
    githubUrl: null,
    featured: false,
    published: true,
    sortOrder: 4,
    views: 960,
  },
  {
    id: "proj-5",
    title: "RounMeow",
    slug: "rounmeow",
    summary:
      "សេវាកម្មបញ្ចូលពេជ្រ Free Fire, Mobile Legends Diamonds និង PUBG Mobile UC យ៉ាងរហ័ស 24/7 ជាមួយការទូទាត់ KHQR សុវត្ថិភាពខ្ពស់។",
    description:
      "វេបសាយហាងហ្គេមអនឡាញ RounMeow ជាមួយការរចនា UI ទាក់ទាញ ប្រព័ន្ធបញ្ជាទិញស្វ័យប្រវត្តិរហ័សទាន់ចិត្ត និងការភ្ជាប់ API បញ្ចូលលុយហ្គេមដោយផ្ទាល់។",
    coverImageUrl: "/images/projects/rounmeow.png",
    galleryImages: [],
    techStack: ["Next.js", "React", "TypeScript", "KHQR", "REST API"],
    category: "Game Top-Up",
    liveUrl: "https://rounmeow.store/",
    githubUrl: null,
    featured: false,
    published: true,
    sortOrder: 5,
    views: 890,
  },
  {
    id: "proj-6",
    title: "PrengChaTopup",
    slug: "prengchatopup",
    summary:
      "ហាងបញ្ចូលលុយហ្គេមអនឡាញឈានមុខគេសម្រាប់ Free Fire, Mobile Legends និង PUBG ដំណើរការ 24/7 ទូទាត់តាម KHQR។",
    description:
      "ប្រព័ន្ធវេបសាយបញ្ចូលលុយហ្គេមស្វ័យប្រវត្តិ PrengChaTopup ដែលផ្តល់ភាពងាយស្រួលដល់អតិថិជនក្នុងការទិញពេជ្រ និង UC ភ្លាមៗ ដោយមានប្រព័ន្ធតាមដានការបញ្ជាទិញ និងសុវត្ថិភាពខ្ពស់។",
    coverImageUrl: "/images/projects/prengchatopup.png",
    galleryImages: [],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "KHQR", "Node.js"],
    category: "Game Top-Up",
    liveUrl: "https://prengchatopup.store/",
    githubUrl: null,
    featured: false,
    published: true,
    sortOrder: 6,
    views: 840,
  },
];

export const FALLBACK_SOCIALS: SocialLinkData[] = [
  { id: "soc-1", platform: "telegram", label: "Telegram (@thephal)", url: "https://t.me/thephal", visible: true, sortOrder: 1 },
];

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    title: "Full-Stack Web Architecture",
    description:
      "អភិវឌ្ឍកម្មវិធីវេប Next.js & TypeScript ពេញលេញ ដែលផ្តោតលើល្បឿន SEO និងភាពងាយស្រួលថែទាំរយៈពេលវែង។",
    icon: "layers",
    deliverables: ["App Router & RSC", "PostgreSQL & Prisma", "CI/CD & VPS Deployment"],
  },
  {
    id: "srv-2",
    title: "UI/UX & Design Systems",
    description:
      "រចនាផ្ទៃប្រើប្រាស់ដ៏ប្រណីត ងាយស្រួលប្រើ និងបណ្ណាល័យ Component ជាមួយចលនាទំនើបរលូន។",
    icon: "sparkles",
    deliverables: ["Component Libraries", "Interactive Prototypes", "Responsive Polish"],
  },
  {
    id: "srv-3",
    title: "Secure API & Backend Systems",
    description:
      "បង្កើតសេវាកម្ម REST/GraphQL API ដែលរឹងមាំ មានការផ្ទៀងផ្ទាត់ទិន្នន័យតឹងរឹង សុវត្ថិភាព Auth និង Rate Limiting។",
    icon: "shield",
    deliverables: ["Auth & RBAC", "Zod Validation", "Query Optimization"],
  },
  {
    id: "srv-4",
    title: "Performance & Technical Advisory",
    description:
      "បង្កើនប្រសិទ្ធភាព Core Web Vitals, ពិនិត្យស្ថាបត្យកម្មកូដ និងប្រឹក្សាបច្ចេកទេសសម្រាប់ផលិតផលកំពុងពង្រីកខ្លួន។",
    icon: "gauge",
    deliverables: ["CWV Audits", "Bundle Optimization", "Architecture Reviews"],
  },
];

export const FALLBACK_GITHUB_STATS: GitHubStatsData = {
  username: "sophal-dev",
  publicRepos: 42,
  totalStars: 318,
  followers: 185,
  following: 64,
  contributionsEstimate: 1480,
  topLanguages: [
    { name: "TypeScript", percentage: 52, color: "#7C3AED" },
    { name: "JavaScript", percentage: 21, color: "#9333EA" },
    { name: "SQL / Prisma", percentage: 14, color: "#C4B5FD" },
    { name: "CSS / Tailwind", percentage: 13, color: "#DDD6FE" },
  ],
  profileUrl: "https://github.com",
};
