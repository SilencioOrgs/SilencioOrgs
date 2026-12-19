import { useState } from 'react';
import readmeRaw from '../README.md?raw';

const BENTO_CARDS = [
  {
    id: 'dashboard-hero',
    src: '/assets/bento/dashboard-hero.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Asnor Sumdad — Black and White Pixel ASCII Bento Dashboard',
    aspectClass: 'aspect-[880/260]',
  },
  {
    id: 'github-activity-bar',
    src: '/assets/bento/github-activity-bar.svg',
    href: 'https://github.com/SilencioOrgs',
    alt: 'Full-Year GitHub Activity Calendar and Weekly Trend Graph',
    aspectClass: 'aspect-[880/364]',
  },
  {
    id: 'bento-focus-projects',
    src: '/assets/bento/bento-focus-projects.svg',
    href: 'https://exeku.tech',
    alt: 'Core Focus and Featured Builds Bento Grid',
    aspectClass: 'aspect-[880/268]',
  },
  {
    id: 'bento-stack-connect',
    src: '/assets/bento/bento-stack-connect.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Technical Stack and Open for Work Bento Card',
    aspectClass: 'aspect-[880/236]',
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
    <div className="min-h-screen bg-black font-mono text-white">
      <header className="sticky top-0 z-30 border-b border-neutral-800 bg-black/95">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 md:px-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0">
              SILENCIOORGS/README.MD
            </span>
            <div
              role="tablist"
              aria-label="README view"
              className="inline-flex border border-neutral-700 bg-[#0A0A0A] p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'preview'}
                onClick={() => setView('preview')}
                className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  view === 'preview'
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'raw'}
                onClick={() => setView('raw')}
                className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  view === 'raw'
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Raw .md
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="border border-white bg-white px-3.5 py-2 text-xs font-bold text-black transition-colors hover:bg-neutral-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? 'Copied' : 'Copy README.md'}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="border border-neutral-700 bg-[#0A0A0A] px-3.5 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-white hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              Download
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 md:px-6">
        {view === 'preview' ? (
          <div className="mx-auto max-w-[920px] border border-neutral-800 bg-black p-4 md:p-6">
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
                    className={`pointer-events-none block w-full overflow-hidden ${card.aspectClass}`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      className="block w-full"
                    />
                  </object>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[920px] overflow-x-auto border border-neutral-800 bg-[#0A0A0A] p-5 md:p-6">
            <pre className="font-mono text-xs leading-relaxed text-neutral-200 whitespace-pre">
              <code>{readmeRaw}</code>
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
