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
      "A full-stack tech-commerce platform with product discovery, customer accounts, shopping cart, checkout, and admin tools.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe"],
    githubUrl: "https://github.com/devmoriancho/next-mart",
    liveUrl: "https://next-mart-beta.vercel.app/",
    isFeatured: true,
  },
  {
    id: "ecopulse-ai",
    title: "EcoPulse AI",
    description:
      "A climate and energy intelligence application with a responsive dashboard, AI-assisted workflows, and environmental data tools.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/devmoriancho/ecopulse-ai",
    liveUrl: "",
    isFeatured: true,
  },
  {
    id: "medical-missionary",
    title: "Medical Missionary",
    description:
      "A full-stack e-commerce application for health products, with transactional checkout, inventory management, and order workflows.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Zod"],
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
