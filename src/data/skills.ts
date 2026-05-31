export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "C# (basics)", "Python (basics)", "C++ (basics)"],
  },
  {
    title: "Backend Development",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Laravel",
      "REST API Development",
      "API Design",
      "MVC",
      "JWT & Refresh Tokens",
      "Role-Based Access Control (RBAC)",
      "Clean Architecture",
      "Dependency Injection",
      "Service Layer",
      "Repository Pattern",
    ],
  },
  {
    title: "Frontend Development",
    items: ["React", "Next.js (SSR, CSR, SEO)", "Vue.js", "Angular", "HTML5", "CSS3"],
  },
  {
    title: "Databases & Data Management",
    items: [
      "PostgreSQL",
      "MySQL",
      "MSSQL",
      "Prisma",
      "TypeORM",
      "Eloquent ORM",
      "Database Design",
      "Indexing",
      "Query Optimization",
      "Transactions",
    ],
  },
  {
    title: "DevOps & Cloud",
    items: ["CI/CD (GitHub Actions, GitLab CI)", "Linux", "DigitalOcean", "Environment Configuration"],
  },
  {
    title: "Performance & Scalability",
    items: ["Background Jobs", "Queues", "API Performance Optimization"],
  },
];
