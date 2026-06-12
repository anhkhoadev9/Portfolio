export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatar: string;
  resumeUrl: string;
  socialLinks: SocialLinks;
  stats: StatItem[];
  location?: string;
  phone?: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0 - 100
}

export interface SkillCategory {
  category: string;
  skills: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  category: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  challenge?: string;
  solution?: string;
  result?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Markdown content
  date: string;
  readTime: string;
  category: string;
}
