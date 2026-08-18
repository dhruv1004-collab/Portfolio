import { useLanguage } from "./LanguageContext";

export interface Project {
  id: number;
  title: string;
  name: string;
  description: string;
  image: string; 
  link: string;
  technologies: string[];
  techIcons: { name: string; icon: string }[];
}

export const useProjectsData = (): Project[] => {
  const { t } = useLanguage();

  return [
    {
      id: 1,
      name: "KANZIN",
      title: "JLPT Preparation Platform",
      image: "/kanzin.png", 
      link: "https://kanzin.vercel.app/",
      description: t("p1Description"),
      technologies: ["React", "JavaScript", "MongoDB", "Express", "Node.js", "Tailwind CSS"],
      techIcons: [
        { name: "React", icon: "https://skillicons.dev/icons?i=react" },
        { name: "JavaScript", icon: "https://skillicons.dev/icons?i=js" },
        { name: "MongoDB", icon: "https://skillicons.dev/icons?i=mongodb" },
        { name: "Node.js", icon: "https://skillicons.dev/icons?i=nodejs" },
        { name: "Tailwind", icon: "https://skillicons.dev/icons?i=tailwind" },
      ],
    },
    {
      id: 2,
      name: "Minimal n8n",
      title: "A lightweight, AI-first Next.js workflow automation canvas for building seamless model-switching pipelines",
      image: "/minimalN8N.png",
      link: "https://minimal-n8n.vercel.app/",
      description: t("p2Description"),
      technologies: ["Next.js", "ReactFlow", "Google Gemini", "Groq", "Tailwind CSS", "Lucide React"],
      techIcons: [
        { name: "Next.js", icon: "https://skillicons.dev/icons?i=nextjs" },
        { name: "ReactFlow", icon: "https://skillicons.dev/icons?i=react" },
        { name: "Tailwind CSS", icon: "https://skillicons.dev/icons?i=tailwind" },
      ],
    },
    {
      id: 3,
      name: "Codemeet",
      title: "Remote Interview Platform",
      image: "/codemeet.png",
      link: "https://codemeet-3.onrender.com/",
      description: t("p3Description"),
      technologies: ["React", "Node.js", "Express", "Clerk", "Stream", "Tailwind CSS", "DaisyUI"],
      techIcons: [
        { name: "Clerk", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnG6N_SAABvc99uhpvkvpXpVDZyuX0Nyaeag&s" },
        { name: "React", icon: "https://skillicons.dev/icons?i=react" },
        { name: "Node.js", icon: "https://skillicons.dev/icons?i=nodejs" },
        { name: "Tailwind", icon: "https://skillicons.dev/icons?i=tailwind" },
        { name: "Stream", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs0-JrbNv9LJANQkNHeot6ErdBRIbfTvmyng&s" },
      ],
    },
  ];
};