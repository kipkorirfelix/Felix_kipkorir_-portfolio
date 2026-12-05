"use client";

import Image, { StaticImageData } from "next/image";
import { useLanguage } from "../contexts/language-context";

interface ProjectProps {
  id: number;
  title: string;
  description: string;
  image_path: StaticImageData;
  link: string;
  color: string;
  isSelected: boolean;
  onSelect: () => void;
}

export default function Project({
  title,
  description,
  image_path,
  link,
  color,
  isSelected,
  onSelect,
}: ProjectProps) {
  const { texts } = useLanguage();

  return (
    <article
      onClick={onSelect}
      style={{ borderColor: isSelected ? "#38bdf8" : color }}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-opacity-60 bg-[#041e2b]/90 p-4 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-400 hover:shadow-sky-950/50"
    >
      <div>
        <div className="relative mb-3 h-36 w-full overflow-hidden rounded-xl sm:h-40">
          <Image
            src={image_path}
            alt={`${texts.projects.altProjects}: ${title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3 className="mb-2 text-base font-bold leading-snug text-sky-100 sm:text-lg">
          {title}
        </h3>
        <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
          {description || texts.projects.noDescription}
        </p>
      </div>

      <div className="mt-4 pt-2">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/40 transition hover:bg-sky-500/30 hover:text-white"
        >
          <span>{texts.projects.seeMore}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
