import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { formatStackLine, type ProjectItem } from '../utils/profileData';
import { ExekuPreview } from './ExekuPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold text-orange-400">
              {project.code} · {project.category}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#F0F6FC]"
            >
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.name} details`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#30363D] bg-[#0D1117] text-[#C9D1D9] transition-colors duration-150 hover:border-orange-500 hover:text-orange-300 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <ExekuPreview />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#C9D1D9]">
          {project.description}
        </p>

        <div className="mt-5 border-t border-[#21262D] pt-5">
          <h3 className="font-display text-sm font-bold text-[#F0F6FC]">
            Key Capabilities
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#C9D1D9]">
            {project.capabilities.map((cap, index) => (
              <li key={cap} className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-orange-400 tabular-nums">
                  0{index + 1}.
                </span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 border-t border-[#21262D] pt-5">
          <h3 className="font-display text-sm font-bold text-[#F0F6FC]">
            Technology Stack
          </h3>
          <p className="mt-2 font-mono text-xs leading-relaxed text-orange-300">
            {formatStackLine(project.stack)}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#21262D] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center rounded-xl border border-[#30363D] bg-[#0D1117] px-4 py-2 text-xs font-semibold text-[#C9D1D9] transition-colors duration-150 hover:border-orange-500/60 hover:text-[#F0F6FC] cursor-pointer"
          >
            Close
          </button>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-[#0D1117] transition-colors duration-150 hover:bg-orange-400"
          >
            <span>Open {project.repoLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
