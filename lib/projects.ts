export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description:
      "A responsive portfolio website that introduces me, my skills, and my web development journey.",
  },
  {
    slug: "student-task-dashboard",
    name: "Student Task Dashboard",
    description:
      "A dashboard concept for organizing assignments, deadlines, and study progress.",
  },
  {
    slug: "weather-companion",
    name: "Weather Companion",
    description:
      "A clean weather app concept that presents forecasts and daily conditions in an easy-to-read interface.",
  },
];
