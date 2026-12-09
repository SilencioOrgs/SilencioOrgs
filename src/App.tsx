import { useState } from 'react';
import readmeRaw from '../README.md?raw';
import { GitHubActivityBento } from './components/GitHubActivityBento';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsAndFocusRow } from './components/ProjectsAndFocusRow';
import { ReadmeViewer } from './components/ReadmeViewer';
import { SkillsBento } from './components/SkillsBento';
import { TopBentoRow } from './components/TopBentoRow';
import { PROFILE, type ProjectItem } from './utils/profileData';

type WorkspaceMode = 'dashboard' | 'preview' | 'raw';

export function App() {
  const [mode, setMode] = useState<WorkspaceMode>('dashboard');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [copiedReadme, setCopiedReadme] = useState(false);

  const handleCopyReadme = async () => {
    try {
      await navigator.clipboard.writeText(readmeRaw);
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 2200);
    } catch {
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 2200);
    }
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([readmeRaw], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleNavigateSection = (sectionId: string) => {
    if (mode !== 'dashboard') {
      setMode('dashboard');
      window.setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F6F5F3] text-zinc-900">
      <Header
        copiedReadme={copiedReadme}
        onCopyReadme={handleCopyReadme}
        onNavigateSection={handleNavigateSection}
      />

      <main className="mx-auto max-w-[1280px] px-5 py-6 md:px-8 md:py-8">
        {/* Workspace View Switcher (keeps Header strictly 3-zone) */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Workspace view"
            className="grid w-full grid-cols-3 items-center gap-1 rounded-2xl border border-stone-200 bg-white p-1 sm:inline-flex sm:w-auto sm:self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'dashboard'}
              onClick={() => setMode('dashboard')}
              className={`min-h-[38px] rounded-xl px-2 py-1.5 text-center text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap sm:px-3.5 sm:text-xs cursor-pointer ${
                mode === 'dashboard'
                  ? 'bg-orange-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Dashboard
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'preview'}
              onClick={() => setMode('preview')}
              className={`min-h-[38px] rounded-xl px-2 py-1.5 text-center text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap sm:px-3.5 sm:text-xs cursor-pointer ${
                mode === 'preview'
                  ? 'bg-orange-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              README.md
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'raw'}
              onClick={() => setMode('raw')}
              className={`min-h-[38px] rounded-xl px-2 py-1.5 text-center text-[11px] font-semibold transition-colors duration-150 whitespace-nowrap sm:px-3.5 sm:text-xs cursor-pointer ${
                mode === 'raw'
                  ? 'bg-orange-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Raw .md
            </button>
          </div>

          <p className="text-xs text-zinc-500">
            Orange Bento Profile · Modeled on{' '}
            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-800"
            >
              {PROFILE.links.portfolioLabel}
            </a>
          </p>
        </div>

        {mode === 'dashboard' ? (
          <div className="space-y-4">
            <TopBentoRow
              onSelectProject={setSelectedProject}
              onOpenReadmePreview={() => setMode('preview')}
            />
            <GitHubActivityBento />
            <ProjectsAndFocusRow onSelectProject={setSelectedProject} />
            <SkillsBento />
          </div>
        ) : (
          <ReadmeViewer
            mode={mode}
            rawMarkdown={readmeRaw}
            copiedReadme={copiedReadme}
            onCopyReadme={handleCopyReadme}
            onDownloadReadme={handleDownloadReadme}
            onBackToDashboard={() => setMode('dashboard')}
          />
        )}
      </main>

      <footer className="mt-8 border-t border-stone-200/80 py-6">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>
            {PROFILE.name} · {PROFILE.institution}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={PROFILE.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 hover:text-orange-600"
            >
              {PROFILE.links.portfolioLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-700 hover:text-orange-600"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="font-mono font-medium text-zinc-700 hover:text-orange-600"
            >
              {PROFILE.links.email}
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
