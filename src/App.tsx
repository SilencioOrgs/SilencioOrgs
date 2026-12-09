import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import readmeRaw from '../README.md?raw';

const BENTO_CARDS = [
  {
    id: 'dashboard-hero',
    src: '/assets/bento/dashboard-hero.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Asnor Sumdad — Minimal Dark Bento Dashboard',
    aspectClass: 'aspect-[880/252]',
  },
  {
    id: 'github-activity-bar',
    src: '/assets/bento/github-activity-bar.svg',
    href: 'https://github.com/SilencioOrgs',
    alt: 'Full-Year GitHub Activity Calendar with Count per Square and Trend Graph',
    aspectClass: 'aspect-[880/364]',
  },
  {
    id: 'bento-focus-projects',
    src: '/assets/bento/bento-focus-projects.svg',
    href: 'https://github.com/SilencioOrgs/exeku',
    alt: 'Core Focus and Featured Builds Bento Grid',
    aspectClass: 'aspect-[880/264]',
  },
  {
    id: 'bento-stack-connect',
    src: '/assets/bento/bento-stack-connect.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Technical Stack and Open for Work Bento Card',
    aspectClass: 'aspect-[880/232]',
  },
];

export function App() {
  const [view, setView] = useState<'preview' | 'raw'>('preview');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(readmeRaw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([readmeRaw], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-[#E6EDF3]">
      <header className="sticky top-0 z-30 border-b border-[#21262D] bg-[#0D1117]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#F0F6FC]">
              SilencioOrgs/README.md
            </span>
            <div
              role="tablist"
              aria-label="README view"
              className="inline-flex rounded-xl border border-[#30363D] bg-[#161B22] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'preview'}
                onClick={() => setView('preview')}
                className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                  view === 'preview'
                    ? 'bg-[#2D6A4F] text-[#F0F6FC]'
                    : 'text-[#8B949E] hover:text-[#F0F6FC]'
                }`}
              >
                Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'raw'}
                onClick={() => setView('raw')}
                className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                  view === 'raw'
                    ? 'bg-[#2D6A4F] text-[#F0F6FC]'
                    : 'text-[#8B949E] hover:text-[#F0F6FC]'
                }`}
              >
                Raw .md
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D6A4F] px-3.5 py-2 text-xs font-bold text-[#F0F6FC] transition-colors hover:bg-[#40916C] cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied README.md' : 'Copy README.md'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#30363D] bg-[#161B22] px-3.5 py-2 text-xs font-semibold text-[#C9D1D9] transition-colors hover:border-[#40916C] hover:text-white cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        {view === 'preview' ? (
          <div className="mx-auto max-w-[920px] rounded-2xl border border-[#30363D] bg-[#0D1117] p-4 md:p-7">
            <div className="space-y-4">
              {BENTO_CARDS.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <object
                    data={card.src}
                    type="image/svg+xml"
                    aria-label={card.alt}
                    className={`pointer-events-none block w-full overflow-hidden rounded-2xl ${card.aspectClass}`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      className="block w-full rounded-2xl"
                    />
                  </object>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[920px] overflow-x-auto rounded-2xl border border-[#30363D] bg-[#161B22] p-5 md:p-6">
            <pre className="font-mono text-xs leading-relaxed text-[#E6EDF3] whitespace-pre">
              <code>{readmeRaw}</code>
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
