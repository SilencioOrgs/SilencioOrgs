import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  CORE_FOCUS,
  FEATURED_PROJECTS,
  formatStackLine,
  type ProjectItem,
} from '../utils/profileData';

interface ProjectsAndFocusRowProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsAndFocusRow({
  onSelectProject,
}: ProjectsAndFocusRowProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      aria-label="Selected projects and core focus"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch"
    >
      {/* Left 7 Cols: Featured Builds Bento Card */}
      <div className="lg:col-span-7 rounded-3xl border border-stone-200 bg-white p-6 md:p-7 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-orange-600">
              Selected Work · Featured Repositories
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900">
              Featured Builds
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            02 pinned
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F7] p-4 transition-colors duration-150 hover:border-orange-300"
            >
              <div>
                <div className="overflow-hidden rounded-xl border border-stone-200/80 bg-stone-100 aspect-[4/3]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-orange-50 p-4">
                      <span className="font-display text-lg font-bold text-orange-900">
                        {project.name}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-3.5 text-xs font-medium text-zinc-500">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-zinc-900">
                  {project.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {project.description}
                </p>
                <p className="mt-3 font-mono text-[11px] leading-relaxed text-orange-700">
                  {formatStackLine(project.stack)}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-stone-200/80 pt-3.5">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-orange-600 whitespace-nowrap cursor-pointer"
                >
                  <span>Inspect {project.name}</span>
                </button>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} on GitHub`}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-800 transition-colors duration-150 hover:border-orange-300 hover:text-orange-700 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Right 5 Cols: Core Focus Bento Card (2x2 internal grid) */}
      <div className="lg:col-span-5 rounded-3xl border border-stone-200 bg-white p-6 md:p-7 flex flex-col justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-orange-600">
            Core Focus · 04 Disciplines
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-900">
            Engineering Areas
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 flex-1">
          {CORE_FOCUS.map((item, idx) => {
            const isWarm = idx === 0 || idx === 3;
            return (
              <article
                key={item.number}
                className={`flex flex-col justify-between rounded-2xl border p-4 ${
                  isWarm
                    ? 'border-orange-200 bg-[#FFF7ED]'
                    : 'border-stone-200 bg-[#FAF9F7]'
                }`}
              >
                <div>
                  <span className="font-mono text-xs font-bold text-orange-600 tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-zinc-900">
                    {item.area}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-3 font-mono text-[11px] font-medium text-zinc-700">
                  {item.highlights.join(' · ')}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
