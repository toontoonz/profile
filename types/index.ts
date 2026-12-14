// Project types
export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  demoAccounts?: {
    label: string;
    username: string;
    password: string;
  }[];
}

// Experience types
export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string[];
  logo?: string;
}

// Skill types
export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

// Navigation types
export interface NavLink {
  label: string;
  href: string;
}
