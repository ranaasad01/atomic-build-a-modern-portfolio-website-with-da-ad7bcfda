export interface Skill {
  name: string;
  level: number; // 1-5
  icon?: string;
}

export interface SkillCategory {
  category: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    color: "indigo",
    skills: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: "Tailwind CSS", level: 5 },
      { name: "Framer Motion", level: 4 },
      { name: "Vue.js", level: 4 },
      { name: "GraphQL", level: 4 },
      { name: "Redux", level: 4 },
    ],
  },
  {
    category: "Backend",
    color: "violet",
    skills: [
      { name: "Node.js", level: 5 },
      { name: "Python", level: 4 },
      { name: "PostgreSQL", level: 5 },
      { name: "Redis", level: 4 },
      { name: "REST APIs", level: 5 },
      { name: "GraphQL API", level: 4 },
      { name: "Prisma", level: 4 },
      { name: "MongoDB", level: 3 },
    ],
  },
  {
    category: "DevOps & Cloud",
    color: "blue",
    skills: [
      { name: "Docker", level: 4 },
      { name: "Kubernetes", level: 3 },
      { name: "AWS", level: 4 },
      { name: "Vercel", level: 5 },
      { name: "CI/CD", level: 4 },
      { name: "GitHub Actions", level: 4 },
      { name: "Terraform", level: 3 },
      { name: "Linux", level: 4 },
    ],
  },
  {
    category: "Tools & Other",
    color: "emerald",
    skills: [
      { name: "Git", level: 5 },
      { name: "Figma", level: 4 },
      { name: "Jest", level: 4 },
      { name: "Playwright", level: 4 },
      { name: "Storybook", level: 4 },
      { name: "Webpack", level: 3 },
      { name: "Vite", level: 4 },
      { name: "Agile/Scrum", level: 5 },
    ],
  },
];

export const colorMap: Record<string, { bg: string; text: string; border: string; darkBg: string; darkText: string; darkBorder: string }> = {
  indigo: {
    bg: "bg-indigo-100",
    text: "text-indigo-700",
    border: "border-indigo-200",
    darkBg: "dark:bg-indigo-500/10",
    darkText: "dark:text-indigo-400",
    darkBorder: "dark:border-indigo-500/30",
  },
  violet: {
    bg: "bg-violet-100",
    text: "text-violet-700",
    border: "border-violet-200",
    darkBg: "dark:bg-violet-500/10",
    darkText: "dark:text-violet-400",
    darkBorder: "dark:border-violet-500/30",
  },
  blue: {
    bg: "bg-blue-100",
    text: "text-blue-700",
    border: "border-blue-200",
    darkBg: "dark:bg-blue-500/10",
    darkText: "dark:text-blue-400",
    darkBorder: "dark:border-blue-500/30",
  },
  emerald: {
    bg: "bg-emerald-100",
    text: "text-emerald-700",
    border: "border-emerald-200",
    darkBg: "dark:bg-emerald-500/10",
    darkText: "dark:text-emerald-400",
    darkBorder: "dark:border-emerald-500/30",
  },
};
