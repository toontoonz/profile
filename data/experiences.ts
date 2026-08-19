import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "1",
    company: "Tech Corp",
    role: "Senior Software Engineer",
    duration: "2023 - Present",
    description: [
      "Lead development of microservices architecture serving 1M+ daily users",
      "Mentored a team of 5 junior developers and conducted code reviews",
      "Reduced API response time by 40% through performance optimization",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
    ],
  },
  {
    id: "2",
    company: "StartupXYZ",
    role: "Full-Stack Developer",
    duration: "2021 - 2023",
    description: [
      "Built and maintained customer-facing web applications using React and Node.js",
      "Designed and implemented RESTful APIs handling 500K+ requests/day",
      "Collaborated with product team to ship 15+ major features",
      "Integrated third-party services including payment gateways and analytics",
    ],
  },
  {
    id: "3",
    company: "Digital Agency Co.",
    role: "Frontend Developer",
    duration: "2019 - 2021",
    description: [
      "Developed responsive web applications for 20+ clients across industries",
      "Implemented pixel-perfect designs from Figma to production code",
      "Improved website performance scores from 60 to 95+ on Lighthouse",
      "Built reusable component libraries reducing development time by 30%",
    ],
  },
  {
    id: "4",
    company: "University Lab",
    role: "Software Engineering Intern",
    duration: "2018 - 2019",
    description: [
      "Developed data visualization tools for research teams",
      "Contributed to open-source projects in the machine learning space",
      "Built automated testing suite achieving 85% code coverage",
    ],
  },
];
