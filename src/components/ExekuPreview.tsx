interface ExekuPreviewProps {
  compact?: boolean;
}

export function ExekuPreview({ compact = false }: ExekuPreviewProps) {
  return (
    <div
      data-testid="exeku-ui-preview"
      className={`flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-gradient-to-br from-[#FFFBF7] via-white to-[#FFF4E8] ${
        compact ? 'p-3.5' : 'p-5'
      }`}
    >
      {/* Clean browser / arena top chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-stone-200/70 pb-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-900 font-mono text-[10px] font-bold text-orange-400">
            E
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-zinc-700 truncate">
            exeku.dev
          </span>
        </div>
        <span className="font-mono text-[9.5px] font-semibold text-orange-700 whitespace-nowrap shrink-0">
          Py3 · Java · C++ · C
        </span>
      </div>

      {/* Main arena preview content */}
      <div
        className={`grid gap-3 ${
          compact
            ? 'my-3 grid-cols-1'
            : 'my-5 grid-cols-1 sm:grid-cols-12 sm:items-center'
        }`}
      >
        <div className={compact ? '' : 'sm:col-span-7'}>
          <p className="font-display text-lg font-bold leading-tight tracking-tight text-zinc-950">
            Out-code your{' '}
            <span className="rounded-md bg-orange-500/20 px-1.5 py-0.5 text-orange-700">
              rival.
            </span>
          </p>
          <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-600">
            Built-in code editor, isolated sandbox execution, and deterministic
            auto-judging verdicts.
          </p>
        </div>

        {/* Clean code / verdict mini-panel */}
        <div
          className={`rounded-xl border border-stone-200 bg-zinc-950 p-3 font-mono text-[10px] leading-relaxed text-zinc-200 ${
            compact ? '' : 'sm:col-span-5'
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-[9.5px] text-zinc-400">
            <span className="whitespace-nowrap">judge.py</span>
            <span className="text-orange-400 whitespace-nowrap">
              AC · 24ms
            </span>
          </div>
          <div className="mt-1.5 space-y-0.5 text-[10px]">
            <p className="text-orange-300">def solve(n):</p>
            <p className="pl-2 text-zinc-300">return n * (n + 1) // 2</p>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-zinc-800 pt-1.5 text-[9.5px]">
            <span className="text-zinc-400 whitespace-nowrap">Verdict</span>
            <span className="font-semibold text-orange-300 tabular-nums whitespace-nowrap">
              12 / 12 passed
            </span>
          </div>
        </div>
      </div>

      {/* Bottom runtime strip */}
      <div className="flex items-center justify-between gap-2 border-t border-stone-200/70 pt-2 font-mono text-[9.5px] text-zinc-500">
        <span className="truncate">Classroom Contests</span>
        <span className="font-semibold text-zinc-800 whitespace-nowrap shrink-0">
          Auto-Judge
        </span>
      </div>
    </div>
  );
}
