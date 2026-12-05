/**
 * Skills & Tools (English) — categorized to match CV 1.1 & Skill.tsx
 */

import type { StaticImageData } from "next/image";

import javaIcon from "../public/img/skills/java.svg";
import cppIcon from "../public/img/skills/cpp.svg";
import pythonIcon from "../public/img/skills/python.svg";
import cIcon from "../public/img/skills/c.svg";
import webTechIcon from "../public/img/skills/web-tech.svg";
import jsIcon from "../public/img/skills/javascript.svg";
import phpIcon from "../public/img/skills/php.svg";
import mysqlIcon from "../public/img/skills/mysql.svg";
import postgresIcon from "../public/img/skills/postgresql.svg";
import sqliteIcon from "../public/img/skills/sqlite.svg";
import reactIcon from "../public/img/skills/react.svg";
import astroIcon from "../public/img/skills/astro.svg";
import djangoIcon from "../public/img/skills/django-rest.svg";
import bootstrapIcon from "../public/img/skills/bootstrap.svg";
import nodeIcon from "../public/img/skills/node.svg";
import flaskIcon from "../public/img/skills/flask.svg";
import jupyterIcon from "../public/img/skills/jupyter.svg";
import sklearnIcon from "../public/img/skills/scikitlearn.svg";
import pytorchIcon from "../public/img/skills/pytorch.svg";
import tensorflowIcon from "../public/img/skills/tensorflow.svg";
import aiIcon from "../public/img/skills/ai.svg";
import llmsIcon from "../public/img/skills/llms.svg";
import gitIcon from "../public/img/skills/git.svg";
import dockerIcon from "../public/img/skills/docker.svg";
import linuxIcon from "../public/img/skills/linux.svg";
import kubernetesIcon from "../public/img/skills/kubernetes.svg";
import networkingIcon from "../public/img/skills/networking.svg";
import securityIcon from "../public/img/skills/cybersecurity.svg";

export interface SubSkillItem {
  name: string;
  image: StaticImageData;
  image_path: StaticImageData;
}

export interface SkillCategoryItem {
  id: number;
  title: string;
  name: string;
  image: StaticImageData;
  image_path: StaticImageData;
  subSkills: SubSkillItem[];
}

const skills: SkillCategoryItem[] = [
  {
    id: 1,
    title: "Languages",
    name: "Languages",
    image: pythonIcon, image_path: pythonIcon,
    subSkills: [
      { name: "Java", image: javaIcon , image_path: javaIcon  },
      { name: "C++", image: cppIcon , image_path: cppIcon  },
      { name: "Python", image: pythonIcon , image_path: pythonIcon  },
      { name: "Rust", image: cIcon , image_path: cIcon  },
    ],
  },
  {
    id: 2,
    title: "Web Dev",
    name: "Web Dev",
    image: webTechIcon, image_path: webTechIcon,
    subSkills: [
      { name: "HTML / CSS", image: webTechIcon , image_path: webTechIcon  },
      { name: "JavaScript", image: jsIcon , image_path: jsIcon  },
      { name: "PHP", image: phpIcon , image_path: phpIcon  },
    ],
  },
  {
    id: 3,
    title: "Databases",
    name: "Databases",
    image: postgresIcon, image_path: postgresIcon,
    subSkills: [
      { name: "SQL", image: sqliteIcon , image_path: sqliteIcon  },
      { name: "MySQL", image: mysqlIcon , image_path: mysqlIcon  },
      { name: "PostgreSQL", image: postgresIcon , image_path: postgresIcon  },
    ],
  },
  {
    id: 4,
    title: "Frameworks",
    name: "Frameworks",
    image: reactIcon, image_path: reactIcon,
    subSkills: [
      { name: "React", image: reactIcon , image_path: reactIcon  },
      { name: "Vue.js", image: astroIcon , image_path: astroIcon  },
      { name: "Django", image: djangoIcon , image_path: djangoIcon  },
      { name: "Bootstrap", image: bootstrapIcon , image_path: bootstrapIcon  },
      { name: "Node.js", image: nodeIcon , image_path: nodeIcon  },
      { name: "Laravel", image: flaskIcon , image_path: flaskIcon  },
    ],
  },
  {
    id: 5,
    title: "AI & ML",
    name: "AI & ML",
    image: aiIcon, image_path: aiIcon,
    subSkills: [
      { name: "Jupyter", image: jupyterIcon , image_path: jupyterIcon  },
      { name: "Scikit-learn", image: sklearnIcon , image_path: sklearnIcon  },
      { name: "PyTorch", image: pytorchIcon , image_path: pytorchIcon  },
      { name: "TensorFlow", image: tensorflowIcon , image_path: tensorflowIcon  },
      { name: "IBM WatsonX AI", image: aiIcon , image_path: aiIcon  },
      { name: "LangChain Agents", image: llmsIcon , image_path: llmsIcon  },
    ],
  },
  {
    id: 6,
    title: "DevOps & Net",
    name: "DevOps & Net",
    image: dockerIcon, image_path: dockerIcon,
    subSkills: [
      { name: "Git", image: gitIcon , image_path: gitIcon  },
      { name: "Docker", image: dockerIcon , image_path: dockerIcon  },
      { name: "Linux", image: linuxIcon , image_path: linuxIcon  },
      { name: "Kubernetes", image: kubernetesIcon , image_path: kubernetesIcon  },
      { name: "Networking", image: networkingIcon , image_path: networkingIcon  },
      { name: "Network Security", image: securityIcon , image_path: securityIcon  },
    ],
  },
];

export default skills;

