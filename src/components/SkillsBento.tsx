import { Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  SKILL_GROUPS,
  SKILL_TRACKS,
  countSkills,
  filterSkillGroups,
  type SkillTrack,
} from '../utils/profileData';

export function SkillsBento() {
  const [selectedTrack, setSelectedTrack] = useState<SkillTrack>('all');
  const [query, setQuery] = useState('');

  const totalCount = countSkills(SKILL_GROUPS);
  const visibleGroups = filterSkillGroups(SKILL_GROUPS, selectedTrack, query);
  const visibleCount = countSkills(visibleGroups);

  const handleReset = () => {
    setSelectedTrack('all');
    setQuery('');
  };

  return (
    <section
      id="stack"
      aria-label="Technical stack"
      className="rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-orange-400">
            Technical Stack · {totalCount} Tools
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
            Languages, Frameworks &amp; Operations
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <label htmlFor="skill-search" className="sr-only">
              Filter technologies
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7681]"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools (e.g. Rust, FastAPI)"
              className="min-h-[40px] w-full sm:w-64 rounded-xl border border-[#30363D] bg-[#0D1117] pl-9 pr-9 text-xs text-[#F0F6FC] placeholder:text-[#6E7681] focus:border-orange-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8B949E] hover:text-[#F0F6FC] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <span
            data-testid="skill-count"
            className="font-mono text-xs font-medium text-[#8B949E] tabular-nums whitespace-nowrap"
          >
            Showing {visibleCount} of {totalCount}
          </span>
        </div>
      </div>

      {/* Interactive Filter Segmented Control */}
      <div
        role="tablist"
        aria-label="Filter stack by track"
        className="mt-5 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#21262D] bg-[#0D1117] p-1.5"
      >
        {SKILL_TRACKS.map((track) => {
          const isActive = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedTrack(track.id)}
              className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-orange-500 text-[#0D1117] font-bold'
                  : 'text-[#8B949E] hover:text-[#F0F6FC]'
              }`}
            >
              {track.label}
            </button>
          );
        })}
      </div>

      {/* Clean Typographic Matrix */}
      {visibleGroups.length > 0 ? (
        <div className="mt-6 divide-y divide-[#21262D]">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-2 py-4 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-sm font-bold text-[#F0F6FC]">
                  {group.title}
                </h3>
                <p className="text-xs text-[#8B949E]">{group.pillar}</p>
              </div>
              <div className="md:col-span-8 flex flex-wrap items-center gap-y-1 font-mono text-xs md:text-sm leading-relaxed text-[#E6EDF3]">
                {group.items.map((item, index) => (
                  <span key={item} className="inline-flex items-center">
                    <span className="font-medium text-[#F0F6FC]">{item}</span>
                    {index < group.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2 text-orange-400"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-[#30363D] bg-[#0D1117] p-8 text-center">
          <p className="font-display text-base font-bold text-[#F0F6FC]">
            No matching technologies found
          </p>
          <p className="mt-1 text-xs text-[#8B949E]">
            Try another keyword or reset the active track filter to view all{' '}
            {totalCount} tools.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-[#0D1117] transition-colors duration-150 hover:bg-orange-400 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
