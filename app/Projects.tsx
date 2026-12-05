"use client";

import { useEffect, useState } from "react";
import { ParallaxLayer } from "@react-spring/parallax";
import Project from "./components/Project";
import { useOnScreen } from "./hooks/useOnScreen";
import { useLanguage } from "./contexts/language-context";

/** Projects section displaying all CV & GitHub projects adaptively across all screens. */
export default function Projects() {
  const { projectsData } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<number>(1);
  const { ref, isVisible } = useOnScreen<HTMLDivElement>({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (projectsData.length > 0 && !projectsData.some((p) => p.id === selectedProject)) {
      setSelectedProject(projectsData[0].id);
    }
  }, [projectsData, selectedProject]);

  return (
    <ParallaxLayer
      id="projects"
      offset={2}
      speed={0.5}
      factor={1.2}
      className="z-10 flex items-center justify-center px-3 py-6 sm:px-6 lg:px-10"
    >
      <div
        ref={ref}
        className={`mx-auto flex max-h-[88vh] w-full max-w-7xl flex-col gap-3 overflow-y-auto pr-1 transition-all duration-700 sm:gap-4 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <Project
              key={project.id}
              id={project.id}
              title={project.title}
              description={project.description}
              image_path={project.image_path}
              link={project.link}
              color={project.color}
              isSelected={selectedProject === project.id}
              onSelect={() => setSelectedProject(project.id)}
            />
          ))}
        </div>
      </div>
    </ParallaxLayer>
  );
}
