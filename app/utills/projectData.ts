import { projectsData as data } from "@/app/utills/templateData";

export type ProjectItem = (typeof data.projects)[number];

export const projectSection = data.section;
export const projectShowcaseLabels = data.showcase;
export const projectDetails = data.projects.map((project: any) => ({
  ...project,
  discription: project.description,
}));
