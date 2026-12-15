import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Vue.js" },
      { name: "Nuxt" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Tailwind CSS" },
      { name: "HTML / CSS" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "PHP" },
      { name: "CodeIgniter" },
      { name: "RESTful APIs" },
      { name: "Payment Gateway Integration" },
    ],
  },
  {
    category: "Database & Tools",
    skills: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQL Query Optimization" },
      { name: "Git / GitHub" },
    ],
  },
];
