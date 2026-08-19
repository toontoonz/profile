import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard. Built for scalability and performance.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "2",
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, drag-and-drop boards, and team communication features.",
    techStack: ["React", "Node.js", "Socket.io", "MongoDB", "Redux"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "3",
    title: "AI Chat Assistant",
    description:
      "An intelligent chatbot powered by OpenAI with context-aware conversations, markdown rendering, and conversation history.",
    techStack: ["Next.js", "OpenAI API", "TypeScript", "Prisma", "Vercel AI SDK"],
    githubUrl: "https://github.com",
  },
  {
    id: "4",
    title: "Real-time Analytics Dashboard",
    description:
      "A data visualization dashboard with real-time charts, custom widgets, and exportable reports for business intelligence.",
    techStack: ["Vue.js", "D3.js", "Python", "FastAPI", "WebSocket"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
  {
    id: "5",
    title: "DevOps Monitoring Tool",
    description:
      "A comprehensive monitoring solution for microservices with alerting, log aggregation, and performance metrics.",
    techStack: ["React", "Go", "Docker", "Prometheus", "Grafana"],
    githubUrl: "https://github.com",
  },
  {
    id: "6",
    title: "Social Media API",
    description:
      "A RESTful API for a social media platform with authentication, media uploads, feed algorithms, and rate limiting.",
    techStack: ["Node.js", "Express", "Redis", "PostgreSQL", "JWT"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];
