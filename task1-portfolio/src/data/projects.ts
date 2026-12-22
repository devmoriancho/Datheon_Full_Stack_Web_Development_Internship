export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  isFeatured: boolean;
}

export const projectsData: Project[] = [
  {
    id: "feature-flag-guard",
    title: "Feature Flag Guard",
    description:
      "A React and Vite application with environment-controlled feature access and a maintenance-mode experience.",
    techStack: ["React", "Vite", "JavaScript", "CSS"],
    githubUrl: "https://github.com/devmoriancho/feature-flag-guard",
    liveUrl: "",
    isFeatured: true,
  },
  {
    id: "next-mart",
    title: "NexusMart",
    description:
      "A full-stack commerce platform using Neon PostgreSQL, with Cloudinary asset cleanup on database rollback, Better Auth role-based access control, and idempotent Stripe webhooks.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Neon PostgreSQL",
      "Prisma",
      "Cloudinary",
      "Better Auth",
      "Stripe",
    ],
    githubUrl: "https://github.com/devmoriancho/next-mart",
    liveUrl: "https://next-mart-beta.vercel.app/",
    isFeatured: true,
  },
  {
    id: "ecopulse-ai",
    title: "EcoPulse AI",
    description:
      "A climate analytics dashboard that streams structured environmental data with the Vercel AI SDK and defensive error handling.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Vercel AI SDK",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
    ],
    githubUrl: "https://github.com/devmoriancho/ecopulse-ai",
    liveUrl: "",
    isFeatured: true,
  },
  {
    id: "medical-missionary",
    title: "Medical Missionary",
    description:
      "A cross-platform web and React Native application backed by PostgreSQL pgvector similarity search, with M-Pesa STK Push and Stripe payment webhooks.",
    techStack: [
      "Next.js",
      "React Native",
      "PostgreSQL",
      "pgvector",
      "Drizzle ORM",
      "M-Pesa",
      "Stripe",
    ],
    githubUrl: "https://github.com/devmoriancho/medical-missionary",
    liveUrl: "",
    isFeatured: false,
  },
  {
    id: "datheon-internship",
    title: "Datheon Internship Projects",
    description:
      "A collection of internship projects, including a portfolio, weather application, and e-commerce application.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl:
      "https://github.com/devmoriancho/Datheon_Full_Stack_Web_Development_Internship",
    liveUrl: "",
    isFeatured: false,
  },
  {
    id: "lde-ecom",
    title: "CommerceHub",
    description:
      "A full-stack e-commerce platform with customer and admin accounts, inventory and order management, Stripe payments, and email notifications.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Stripe"],
    githubUrl: "https://github.com/devmoriancho/lde-ecom",
    liveUrl: "",
    isFeatured: false,
  },
];
