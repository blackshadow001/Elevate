export interface IllustrativeLearningStory {
  id: string;
  subject: string;
  role: string;
  content: string;
}

// Examples for the homepage, not reviews submitted by Elevate learners.
export const illustrativeLearningStories: IllustrativeLearningStory[] = [
  {
    id: "full-stack",
    subject: "Full stack development",
    role: "Aspiring developer",
    content: "Build realistic projects, explain your decisions, and feel more prepared to discuss your work in interviews.",
  },
  {
    id: "data-science",
    subject: "Python & data science",
    role: "Aspiring data analyst",
    content: "Move beyond theory with practical Python and data projects you can add to a portfolio.",
  },
  {
    id: "design",
    subject: "UI/UX design",
    role: "Aspiring product designer",
    content: "Practice Figma auto layout and design systems through examples inspired by everyday product work.",
  },
  {
    id: "cloud",
    subject: "Cloud & DevOps",
    role: "Aspiring cloud engineer",
    content: "Take Docker and Kubernetes one step at a time, with clear explanations and hands-on exercises.",
  },
];
