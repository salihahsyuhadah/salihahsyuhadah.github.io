export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: "BudgetKu",
    description:
      "Aplikasi pengurusan bajet peribadi untuk track perbelanjaan dan simpanan harian.",
    techStack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    githubUrl: "https://github.com/salihahsyuhadah/budgetku",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website dibina dengan Next.js dan di-deploy ke GitHub Pages.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/salihahsyuhadah/salihahsyuhadah.github.io",
    liveUrl: "https://salihahsyuhadah.github.io",
  },
];
