import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Delivery Fulfilment App",
    description:
      "A delivery fulfilment system with separate admin and driver roles. Admins create orders, auto-assign them to drivers, track drivers live on a map, set delivery cost rules, and export order reports to Excel.",
    techStack: ["Nuxt 4", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/toontoonz/logistics-app",
    liveUrl: "https://www.sc-tech.site/login",
    demoAccounts: [
      { label: "admin", username: "demo", password: "password123" },
      { label: "driver", username: "demo_driver", password: "password123" },
    ],
  },
  {
    id: "2",
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard. Built for scalability and performance.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    githubUrl: "https://github.com/toontoonz/shop-app",
    liveUrl: "https://shop.sc-tech.site/login",
    demoAccounts: [
      { label: "demo1", username: "demo", password: "demo1234" },
      { label: "demo2", username: "demo2", password: "demo1234" },
    ],
  },
];
