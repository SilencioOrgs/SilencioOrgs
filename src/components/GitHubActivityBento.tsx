import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PROFILE,
  buildTrendSvgPaths,
  getOrangeIntensityLevel,
  getPeakWeeklyTrend,
  type OrangeIntensity,
} from '../utils/profileData';
import {
  getBaselineGitHubActivity,
  type GitHubActivityPayload,
} from '../utils/githubActivity';

const DARK_ORANGE_SQUARE_CLASSES: Record<OrangeIntensity, string> = {
  0: 'bg-[#1C2128] border-[#30363D] text-[#6E7681] hover:border-orange-500/60',
  1: 'bg-[#431407] border-[#7C2D12] text-orange-200 hover:border-orange-400',
  2: 'bg-[#9A3412] border-[#C2410C] text-orange-50 hover:border-orange-300',
  3: 'bg-[#EA580C] border-[#F97316] text-white hover:border-orange-200',
  4: 'bg-[#FB923C] border-[#FDBA74] text-[#0D1117] font-extrabold hover:border-white',
};

const DAY_ROWS = [0, 1, 2, 3, 4, 5, 6];
const DAY_LABELS: Record<number, string> = {
  1: 'Mon',
  3: 'Wed',
  5: 'Fri',
};

export function GitHubActivityBento() {
  const [activity, setActivity] = useState<GitHubActivityPayload>(() =>
    getBaselineGitHubActivity()
  );
  const [selectedCellId, setSelectedCellId] = useState<string>('w13-d2');

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/github-activity', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) return null;
        return res.json() as Promise<GitHubActivityPayload>;
      })
      .then((data) => {
        if (
          !data ||
          !Array.isArray(data.cells) ||
          data.cells.length === 0 ||
          !Array.isArray(data.weeklyPoints) ||
          data.weeklyPoints.length === 0
        ) {
          return;
        }
        setActivity(data);
        if (data.source === 'github-live') {
          const peakCell = data.cells.reduce((best, cell) =>
            cell.count > best.count ? cell : best
          );
          setSelectedCellId(peakCell.id);
        }
      })
      .catch(() => {
        // Keep baseline calendar on network cancellation or offline state
      });

    return () => controller.abort();
  }, []);

  const {
    annualContributions,
    weeksCount,
    cells,
    weeklyPoints,
    monthMarkers,
    username,
  } = activity;

  const peakWeek = getPeakWeeklyTrend(weeklyPoints);
  const maxDayCount = Math.max(...cells.map((c) => c.count), 1);

  const selectedCell =
    cells.find((c) => c.id === selectedCellId) ?? cells[0];
  const activeWeek =
    weeklyPoints[selectedCell.weekIndex] ?? weeklyPoints[0];

  // Build responsive SVG trend graph geometry below the calendar
  const graphW = 860;
  const graphH = 128;
  const { linePath, areaPath, coords } = buildTrendSvgPaths(
    weeklyPoints,
    graphW,
    graphH,
    18,
    20,
    24
  );

  // Organize cells by week column for crisp GitHub calendar rendering
  const weeks = Array.from({ length: weeksCount }, (_, weekIdx) =>
    DAY_ROWS.map((dayIdx) => cells[weekIdx * 7 + dayIdx]).filter(Boolean)
  );

  const profileHandle = `@${username}`;
  const profileUrl = `https://github.com/${encodeURIComponent(username)}`;

  return (
    <section
      id="activity"
      aria-label="GitHub activity calendar and graph"
      className="rounded-3xl border border-[#30363D] bg-[#161B22] p-6 md:p-8"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#F0F6FC]">
              GitHub Activity
            </h2>
            <span className="font-mono text-sm font-semibold tabular-nums text-orange-400">
              {annualContributions.toLocaleString()} contributions in the past
              year
            </span>
          </div>
          <p className="mt-1 text-xs text-[#8B949E]">
            GitHub-style 7-day calendar with exact activity count inside every
            square and weekly trend graph below.
          </p>
        </div>

        <a
          href={profileUrl || PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] self-start items-center gap-1.5 rounded-xl border border-[#30363D] bg-[#0D1117] px-3.5 py-2 font-mono text-xs font-semibold text-orange-300 transition-colors duration-150 hover:border-orange-500 hover:text-orange-200 whitespace-nowrap shrink-0 md:self-auto"
        >
          <span>{profileHandle}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* GitHub-Style Calendar Grid (7 rows x 22 weeks — every square shows exact count) */}
      <div className="mt-6 overflow-x-auto pb-2">
        <div className="min-w-[760px]">
          {/* Month labels row */}
          <div className="mb-2 flex items-center pl-10">
            <div
              className="grid flex-1 gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${weeksCount}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: weeksCount }, (_, weekIdx) => {
                const marker = monthMarkers.find(
                  (m) => m.weekIndex === weekIdx
                );
                return (
                  <span
                    key={weekIdx}
                    className="font-mono text-[10px] font-semibold text-[#8B949E]"
                  >
                    {marker ? marker.month : ''}
                  </span>
                );
              })}
            </div>
          </div>

          {/* 7-Row Grid with Mon/Wed/Fri labels */}
          <div className="flex items-stretch gap-2">
            <div className="grid w-8 shrink-0 grid-rows-7 gap-1.5 py-0.5 text-right font-mono text-[10px] font-medium text-[#8B949E]">
              {DAY_ROWS.map((row) => (
                <span
                  key={row}
                  className="flex items-center justify-end leading-none"
                >
                  {DAY_LABELS[row] ?? ''}
                </span>
              ))}
            </div>

            <div
              data-testid="github-calendar-grid"
              className="grid flex-1 gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${weeksCount}, minmax(0, 1fr))`,
              }}
            >
              {weeks.map((weekCells, weekIdx) => {
                const isWeekActive = weekIdx === selectedCell.weekIndex;
                return (
                  <div
                    key={weekIdx}
                    className={`grid grid-rows-7 gap-1.5 rounded-lg p-0.5 transition-colors ${
                      isWeekActive ? 'bg-orange-500/10' : ''
                    }`}
                  >
                    {weekCells.map((cell) => {
                      const level = getOrangeIntensityLevel(
                        cell.count,
                        maxDayCount
                      );
                      const isSelected = cell.id === selectedCell.id;
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          onClick={() => setSelectedCellId(cell.id)}
                          aria-pressed={isSelected}
                          aria-label={`${cell.dateLabel}: ${cell.count} activities`}
                          className={`flex h-7 w-full items-center justify-center rounded-md border font-mono text-[10px] font-bold tabular-nums transition-transform duration-150 hover:scale-105 cursor-pointer ${
                            DARK_ORANGE_SQUARE_CLASSES[level]
                          } ${
                            isSelected
                              ? 'ring-2 ring-white ring-offset-1 ring-offset-[#161B22]'
                              : ''
                          }`}
                        >
                          {cell.count}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Square Inspector + Orange Scale Legend */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[#21262D] pt-4 md:flex-row md:items-center md:justify-between">
        <div
          data-testid="activity-inspector"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C9D1D9]"
        >
          <span className="font-mono font-bold text-orange-400">
            {selectedCell.dateLabel} · {selectedCell.count} activities
          </span>
          <span aria-hidden="true" className="text-[#30363D]">
            /
          </span>
          <span className="font-mono tabular-nums text-[#8B949E]">
            Week total: {activeWeek.total}
          </span>
          <span aria-hidden="true" className="text-[#30363D]">
            ·
          </span>
          <span className="font-medium text-[#F0F6FC]">
            {selectedCell.note}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#8B949E] shrink-0">
          <span>Less</span>
          <span
            className="inline-block h-3.5 w-3.5 rounded bg-[#1C2128] border border-[#30363D]"
            title="0 activities"
          />
          <span
            className="inline-block h-3.5 w-3.5 rounded bg-[#431407] border border-[#7C2D12]"
            title="1–4 activities"
          />
          <span
            className="inline-block h-3.5 w-3.5 rounded bg-[#9A3412]"
            title="5–9 activities"
          />
          <span
            className="inline-block h-3.5 w-3.5 rounded bg-[#EA580C]"
            title="10–15 activities"
          />
          <span
            className="inline-block h-3.5 w-3.5 rounded bg-[#FB923C]"
            title="16+ activities"
          />
          <span>More</span>
        </div>
      </div>

      {/* Below Calendar: Orange Weekly Activity Trend Graph */}
      <div className="mt-5 rounded-2xl border border-[#30363D] bg-[#0D1117] p-4 md:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-semibold text-[#C9D1D9]">
            Weekly Activity Graph
          </p>
          <p className="font-mono text-[11px] text-orange-400 tabular-nums">
            Peak week: {peakWeek?.label} ({peakWeek?.total} activities) ·
            Selected: {activeWeek.label} ({activeWeek.total})
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            data-testid="github-activity-graph"
            viewBox={`0 0 ${graphW} ${graphH}`}
            className="h-32 w-full min-w-[540px]"
            role="img"
            aria-label="Weekly GitHub activity trend graph"
          >
            <defs>
              <linearGradient
                id="dashboardOrangeArea"
                x1="0"
                y1="0"
                x2="0"
                y2={graphH}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal reference gridlines */}
            <line
              x1="18"
              y1="20"
              x2={graphW - 18}
              y2="20"
              stroke="#21262D"
              strokeDasharray="4 4"
            />
            <line
              x1="18"
              y1="62"
              x2={graphW - 18}
              y2="62"
              stroke="#21262D"
              strokeDasharray="4 4"
            />
            <line
              x1="18"
              y1={graphH - 24}
              x2={graphW - 18}
              y2={graphH - 24}
              stroke="#30363D"
            />

            {/* Area + Line */}
            <path d={areaPath} fill="url(#dashboardOrangeArea)" />
            <path
              d={linePath}
              fill="none"
              stroke="#F97316"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Clickable weekly trend nodes */}
            {coords.map(({ x, y, point }) => {
              const isSelectedWeek =
                point.weekIndex === selectedCell.weekIndex;
              const isPeak = point.weekIndex === peakWeek?.weekIndex;
              return (
                <g key={point.weekIndex}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelectedWeek ? 6 : isPeak ? 4.5 : 3.2}
                    fill={isSelectedWeek ? '#FFFFFF' : '#FB923C'}
                    stroke={isSelectedWeek ? '#F97316' : '#0D1117'}
                    strokeWidth={isSelectedWeek ? 2.5 : 1.5}
                    className="cursor-pointer"
                    onClick={() =>
                      setSelectedCellId(`w${point.weekIndex}-d2`)
                    }
                  >
                    <title>
                      {point.label}: {point.total} activities
                    </title>
                  </circle>
                  {isSelectedWeek && (
                    <text
                      x={x}
                      y={Math.max(13, y - 10)}
                      textAnchor="middle"
                      fill="#FDBA74"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {point.total}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Month markers on X-axis */}
            {monthMarkers.map((marker) => {
              const coord = coords[marker.weekIndex];
              if (!coord) return null;
              return (
                <text
                  key={marker.month}
                  x={coord.x}
                  y={graphH - 6}
                  textAnchor="middle"
                  fill="#8B949E"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {marker.month}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
