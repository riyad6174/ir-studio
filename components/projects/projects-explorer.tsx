"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "./project-card";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectsExplorer() {
  const [category, setCategory] = useState<(typeof PROJECT_CATEGORIES)[number]>("All");

  const projects = useMemo(
    () => (category === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category],
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-3"
      >
        {PROJECT_CATEGORIES.map((c) => {
          const active = c === category;
          const count = c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-6 py-2.5 font-sans text-nav uppercase font-medium transition-all duration-300 ease-luxe",
                active
                  ? "border-moss bg-moss text-white"
                  : "border-line bg-transparent text-ink-soft hover:border-moss hover:text-moss",
              )}
            >
              {c}
              <span aria-hidden="true" className={cn("text-caption", active ? "text-leaf" : "text-stone")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-y-14 md:mt-16 md:grid-cols-2 md:gap-x-gutter md:gap-y-20">
        {projects.map((project) => (
          <div key={project.slug} className="animate-fade-up">
            <ProjectCard
              project={project}
              aspect="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 46vw"
            />
          </div>
        ))}
      </div>
    </>
  );
}
