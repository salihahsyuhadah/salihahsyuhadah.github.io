export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "REST API"],
  },
  {
    category: "Database",
    skills: ["Supabase", "PostgreSQL", "MySQL"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "npm"],
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    role: "Full Stack Developer",
    company: "Freelance",
    period: "2024 - Present",
    description:
      "Membina web applications menggunakan Next.js, React, dan Supabase untuk pelbagai klien.",
  },
];
