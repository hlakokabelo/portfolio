
export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Data Engineering",
    items: [
      "Data Engineering",
      "ETL / ELT",
      "Data Ingestion",
      "Data Transformation",
      "Matillion",
      "Snowflake",
      "SQL",
      "Python",
    ],
  },
  {
    label: "Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "Java",
      "C#",
      "C++",
      "SQL",
    ],
  },
  {
    label: "Databases",
    items: [
      "Snowflake",
      "PostgreSQL",
      "MySQL",
      "Microsoft SQL Server",
      "MongoDB",
      "Supabase",
    ],
  },
  {
    label: "Cloud & AI",
    items: [
      "Microsoft Azure",
      "Azure Functions",
      "Azure Storage",
      "Azure App Service",
      "Azure Container Apps",
      "Azure AI Foundry",
      "Generative AI",
      "AI Agents",
    ],
  },
  {
    label: "Backend Development",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "Prisma",
      "Mongoose",
    ],
  },
  {
    label: "Frontend Development",
    items: [
      "React.js",
      "TanStack Query",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    label: "Testing",
    items: [
      "Vitest",
      "React Testing Library",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "VS Code",
      "Eclipse",
      "npm",
      "Vite",
    ],
  },
];
