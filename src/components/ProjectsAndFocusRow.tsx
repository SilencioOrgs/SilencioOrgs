import { ArrowUpRight } from 'lucide-react';
import {
  CORE_FOCUS,
  FEATURED_PROJECTS,
  SELECTED_WORKS,
  formatStackLine,
  type ProjectItem,
} from '../utils/profileData';
import { ExekuPreview } from './ExekuPreview';

interface ProjectsAndFocusRowProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsAndFocusRow({
  onSelectProject,
}: ProjectsAndFocusRowProps) {
  const flagship = FEATURED_PROJECTS[0];

  return (
    <section
      id="projects"
      aria-label="Selected projects and core focus"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12 items-stretch"
    >
      {/* Left 7 Cols: Featured Build (Exeku) + Selected Work Deck */}
      <div className="lg:col-span-7 rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-7 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-orange-400">
              Selected Work · Flagship &amp; Portfolio Deck
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
              Featured Build &amp; Catalog
            </h2>
          </div>
          <a
            href="https://silencioorgs.dev/#projects"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#8B949E] hover:text-orange-400 whitespace-nowrap"
          >
            <span>All 9 builds</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Flagship Featured Card: Exeku */}
        <article className="rounded-2xl border border-[#30363D] bg-[#0D1117] p-5 transition-colors duration-150 hover:border-orange-500/60">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <ExekuPreview compact />
            </div>

            <div className="md:col-span-6 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] font-semibold text-orange-400">
                  {flagship.code} · {flagship.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
                  {flagship.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8B949E]">
                  {flagship.description}
                </p>
                <p className="mt-3 font-mono text-[11px] leading-relaxed text-orange-300">
                  {formatStackLine(flagship.stack)}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(flagship)}
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2 text-xs font-bold text-[#0D1117] transition-colors duration-150 hover:bg-orange-400 whitespace-nowrap cursor-pointer"
                >
                  <span>Inspect {flagship.name}</span>
                </button>
                <a
                  href={flagship.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${flagship.name} on GitHub`}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-[#30363D] bg-[#161B22] px-3 py-2 text-xs font-semibold text-[#E6EDF3] transition-colors duration-150 hover:border-orange-500 hover:text-orange-300 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Clean 2x2 Typographic Selected Work Deck */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SELECTED_WORKS.map((work) => (
            <a
              key={work.id}
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-[#30363D] bg-[#0D1117] p-4 transition-colors duration-150 hover:border-orange-500/60 hover:bg-[#191512]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-[#8B949E]">
                    {work.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-sm font-bold text-[#F0F6FC] group-hover:text-orange-300">
                    {work.name}
                  </h3>
                </div>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#6E7681] transition-colors group-hover:text-orange-400"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#8B949E]">
                {work.summary}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Right 5 Cols: Core Focus Bento Card (2x2 internal grid) */}
      <div className="lg:col-span-5 rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-7 flex flex-col justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-orange-400">
            Core Focus · 04 Disciplines
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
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
                    ? 'border-[#7C2D12] bg-[#1F150E]'
                    : 'border-[#30363D] bg-[#0D1117]'
                }`}
              >
                <div>
                  <span className="font-mono text-xs font-bold text-orange-400 tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#F0F6FC]">
                    {item.area}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8B949E]">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-3 font-mono text-[11px] font-medium text-[#C9D1D9]">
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
