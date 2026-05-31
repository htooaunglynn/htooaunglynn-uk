export type Project = {
  title: string;
  stack: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    title: "Full-Stack SaaS Platform (Capstone Project)",
    stack: "NestJS, Next.js, TypeScript, PostgreSQL, Redis, Docker, CI/CD, Cloud",
    highlights: [
      "Designed clean architecture with modular backend boundaries.",
      "Built JWT auth, refresh token flows, and role-based authorization.",
      "Shipped SSR public pages and secure client dashboards.",
      "Added Redis caching and async jobs for better runtime performance.",
    ],
  },
  {
    title: "Gym Management System",
    stack: "NestJS, Prisma, Next.js, Docker",
    highlights: [
      "Implemented role-specific flows for admin, trainer, and member.",
      "Designed permission-based access control and auth middleware.",
      "Separated domain logic from infrastructure for maintainability.",
      "Containerized environments for consistent local and production behavior.",
    ],
  },
  {
    title: "User Management API",
    stack: "Node.js, Express/Fastify, TypeScript",
    highlights: [
      "Built REST APIs from scratch to understand Node.js internals deeply.",
      "Implemented CRUD, validation, auth, and centralized error handling.",
      "Applied controller-service-repository architecture for testability.",
    ],
  },
  {
    title: "Admin Dashboard",
    stack: "Vanilla JavaScript, Vite",
    highlights: [
      "Created a lightweight dashboard optimized for browser rendering performance.",
      "Integrated REST APIs and implemented robust authentication flows.",
      "Improved client-side performance and state management patterns.",
    ],
  },
  {
    title: "CLI Tool & API",
    stack: "Node.js, TypeScript",
    highlights: [
      "Built CLI workflows that communicate with backend APIs.",
      "Implemented async flows with Promises and async/await.",
      "Shared TypeScript types between CLI and API for stronger consistency.",
    ],
  },
];
