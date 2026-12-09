import { ArrowLeft, Check, Copy, Download } from 'lucide-react';
import { BENTO_SVG_CARDS, parseReadmeSummary } from '../utils/profileData';

interface ReadmeViewerProps {
  mode: 'preview' | 'raw';
  rawMarkdown: string;
  copiedReadme: boolean;
  onCopyReadme: () => void;
  onDownloadReadme: () => void;
  onBackToDashboard: () => void;
}

export function ReadmeViewer({
  mode,
  rawMarkdown,
  copiedReadme,
  onCopyReadme,
  onDownloadReadme,
  onBackToDashboard,
}: ReadmeViewerProps) {
  const summary = parseReadmeSummary(rawMarkdown);

  return (
    <section
      aria-label={mode === 'preview' ? 'README.md GitHub Preview' : 'Raw README.md Markdown'}
      className="rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-[#21262D] pb-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-orange-400">
            /README.md · {summary.svgCardCount} Dark Bento SVG Cards · {summary.lineCount} lines
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
            {mode === 'preview'
              ? 'GitHub Dark Mode README.md Preview'
              : 'Raw README.md Source'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#30363D] bg-[#0D1117] px-3.5 py-2 text-xs font-semibold text-[#C9D1D9] transition-colors duration-150 hover:border-orange-500/60 hover:text-[#F0F6FC] whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </button>

          <button
            type="button"
            onClick={onCopyReadme}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-bold text-[#0D1117] transition-colors duration-150 hover:bg-orange-400 whitespace-nowrap cursor-pointer"
          >
            {copiedReadme ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadReadme}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#7C2D12] bg-[#1F150E] px-3.5 py-2 text-xs font-semibold text-orange-300 transition-colors duration-150 hover:border-orange-500 hover:text-orange-200 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download .md</span>
          </button>
        </div>
      </div>

      {mode === 'preview' ? (
        <div
          data-testid="readme-svg-preview"
          className="mx-auto mt-6 max-w-[900px] space-y-3 rounded-2xl bg-[#0D1117] p-4 md:p-6 border border-[#21262D]"
        >
          {BENTO_SVG_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl transition-opacity duration-150 hover:opacity-95"
            >
              <img
                src={card.src}
                alt={card.alt}
                className="w-full h-auto block"
              />
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#30363D] bg-[#0D1117] p-5">
          <pre
            data-testid="readme-raw-code"
            className="font-mono text-xs leading-relaxed text-orange-200"
          >
            <code>{rawMarkdown}</code>
          </pre>
        </div>
      )}
    </section>
  );
}
