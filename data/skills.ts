import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Vue.js / Nuxt.js", level: 80 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML / CSS", level: 95 },
      { name: "JavaScript", level: 93 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express JS", level: 75 },
      { name: "PostgreSQL", level: 82 },
      // { name: "Nest JS", level: 38 },
      { name: "REST APIs", level: 90 },
      // { name: "GraphQL", level: 72 },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git / GitHub", level: 82 },
      { name: "Docker", level: 78 },
      { name: "CI/CD", level: 75 },
      { name: "AWS", level: 60 },
      // { name: "Linux", level: 80 },
      // { name: "Figma", level: 68 },
    ],
  },
];
