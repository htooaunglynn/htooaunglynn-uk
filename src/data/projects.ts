export type Project = {
  title: string;
  stack: string;
  url: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    title: "SkillSprint",
    stack: "Django, Django REST Framework, JavaScript, CSS, SQLite/PostgreSQL, Docker",
    url: "https://skillsprint.htooaunglynn.uk/",
    highlights: [
      "Built a mobile-responsive learning planner for goals, milestones, practice sessions, and progress notes.",
      "Protected private user-owned records across authenticated pages, CRUD workflows, forms, and API endpoints.",
      "Added dashboard summaries for active goals, upcoming sessions, overdue milestones, recent notes, and completion progress.",
      "Implemented progressive JavaScript enhancements, search and filtering, JWT-backed API endpoints, automated tests, and deployment scaffolding.",
    ],
  },
];
