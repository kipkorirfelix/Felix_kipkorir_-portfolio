/**
 * Skills & Tools (English) — matched directly with CV & GitHub stack
 */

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

const skills = [
  // Programming Languages (CV: Java, C++, Python, Rust)
  { id: 1, name: "Java", image_path: javaIcon },
  { id: 2, name: "C++", image_path: cppIcon },
  { id: 3, name: "Python", image_path: pythonIcon },
  { id: 4, name: "Rust", image_path: cIcon },

  // Web Development (CV: HTML, JavaScript, CSS, PHP)
  { id: 5, name: "HTML / CSS", image_path: webTechIcon },
  { id: 6, name: "JavaScript", image_path: jsIcon },
  { id: 7, name: "PHP", image_path: phpIcon },

  // Databases (CV: SQL, MySQL, PostgreSQL)
  { id: 8, name: "SQL", image_path: sqliteIcon },
  { id: 9, name: "MySQL", image_path: mysqlIcon },
  { id: 10, name: "PostgreSQL", image_path: postgresIcon },

  // Frameworks (CV: React, Vue.js, Django, Bootstrap, Node.js, Laravel)
  { id: 11, name: "React", image_path: reactIcon },
  { id: 12, name: "Vue.js", image_path: astroIcon },
  { id: 13, name: "Django", image_path: djangoIcon },
  { id: 14, name: "Bootstrap", image_path: bootstrapIcon },
  { id: 15, name: "Node.js", image_path: nodeIcon },
  { id: 16, name: "Laravel", image_path: flaskIcon },

  // Artificial Intelligence (CV: Jupyter, Scikit-learn, PyTorch, TensorFlow, WatsonX/LangChain)
  { id: 17, name: "Jupyter", image_path: jupyterIcon },
  { id: 18, name: "Scikit-learn", image_path: sklearnIcon },
  { id: 19, name: "PyTorch", image_path: pytorchIcon },
  { id: 20, name: "TensorFlow", image_path: tensorflowIcon },
  { id: 21, name: "IBM WatsonX AI", image_path: aiIcon },
  { id: 22, name: "LangChain Agents", image_path: llmsIcon },

  // DevOps, Networking & Security (CV: Git, Docker, Linux, Kubernetes, Networking, Security)
  { id: 23, name: "Git", image_path: gitIcon },
  { id: 24, name: "Docker", image_path: dockerIcon },
  { id: 25, name: "Linux", image_path: linuxIcon },
  { id: 26, name: "Kubernetes", image_path: kubernetesIcon },
  { id: 27, name: "Networking", image_path: networkingIcon },
  { id: 28, name: "Network Security", image_path: securityIcon },
];

export default skills;
