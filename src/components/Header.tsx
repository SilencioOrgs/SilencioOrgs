import { Check, Copy } from 'lucide-react';

interface HeaderProps {
  copiedReadme: boolean;
  onCopyReadme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'activity', label: 'Activity' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
];

export function Header({
  copiedReadme,
  onCopyReadme,
  onNavigateSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#30363D] bg-[#0D1117]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 md:px-8">
        <a
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('dashboard');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#F0F6FC] whitespace-nowrap shrink-0"
        >
          Asnor Sumdad
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#8B949E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(link.id);
              }}
              className="py-1 transition-colors duration-150 hover:text-orange-400 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onCopyReadme}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-[#0D1117] transition-colors duration-150 hover:bg-orange-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedReadme ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied README.md</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy README.md</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
