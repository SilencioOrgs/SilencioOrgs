import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  DAILY_ACTIVITY,
  MONTHLY_ACTIVITY,
  PROFILE,
  getOrangeIntensityLevel,
  getPeakMonthlyActivity,
  sumMonthlyActivity,
  type OrangeIntensity,
} from '../utils/profileData';

type ActivityView = 'monthly' | 'daily';

const ORANGE_BOX_CLASSES: Record<OrangeIntensity, string> = {
  0: 'bg-[#FFF7ED] border-stone-200 text-zinc-400 hover:border-orange-300',
  1: 'bg-[#FFEDD5] border-orange-200 text-orange-950 hover:border-orange-400',
  2: 'bg-[#FDBA74] border-orange-400 text-zinc-950 hover:border-orange-600',
  3: 'bg-[#F97316] border-orange-600 text-white hover:border-orange-800',
  4: 'bg-[#C2410C] border-orange-900 text-white hover:border-zinc-950',
};

const BAR_FILL_CLASSES: Record<OrangeIntensity, string> = {
  0: 'bg-stone-300',
  1: 'bg-orange-500',
  2: 'bg-orange-900',
  3: 'bg-white',
  4: 'bg-white',
};

export function GitHubActivityBento() {
  const [view, setView] = useState<ActivityView>('monthly');
  const [selectedMonthId, setSelectedMonthId] = useState<string>('oct');
  const [selectedDayId, setSelectedDayId] = useState<string>('d17');

  const totalAnnual = sumMonthlyActivity(MONTHLY_ACTIVITY);
  const peakMonth = getPeakMonthlyActivity(MONTHLY_ACTIVITY);
  const maxMonthCount = peakMonth ? peakMonth.count : 1;
  const maxDayCount = Math.max(...DAILY_ACTIVITY.map((d) => d.count), 1);

  const activeMonth =
    MONTHLY_ACTIVITY.find((m) => m.id === selectedMonthId) ??
    MONTHLY_ACTIVITY[0];
  const activeDay =
    DAILY_ACTIVITY.find((d) => d.id === selectedDayId) ?? DAILY_ACTIVITY[0];

  return (
    <section
      id="activity"
      aria-label="GitHub activity bar"
      className="rounded-3xl border border-stone-200 bg-white p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
              GitHub Activity Bar
            </h2>
            <span className="font-mono text-sm font-semibold tabular-nums text-orange-600">
              {totalAnnual.toLocaleString()} contributions in the past year
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            Orange bento contribution matrix with exact activity count displayed
            inside every box. Select any box to inspect details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="GitHub activity granularity"
            className="inline-flex items-center gap-1 rounded-xl bg-stone-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'monthly'}
              onClick={() => setView('monthly')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'monthly'
                  ? 'bg-orange-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Monthly Bar (12)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'daily'}
              onClick={() => setView('daily')}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'daily'
                  ? 'bg-orange-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Daily Boxes (20)
            </button>
          </div>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-orange-200 bg-[#FFF7ED] px-3.5 py-2 font-mono text-xs font-semibold text-orange-800 transition-colors duration-150 hover:bg-orange-100 whitespace-nowrap shrink-0"
          >
            <span>{PROFILE.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Activity Bar Boxes */}
      {view === 'monthly' ? (
        <div
          data-testid="monthly-activity-bar"
          className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12"
        >
          {MONTHLY_ACTIVITY.map((item) => {
            const level = getOrangeIntensityLevel(item.count, maxMonthCount);
            const isSelected = item.id === activeMonth.id;
            const barWidthPercent = Math.max(
              14,
              Math.round((item.count / maxMonthCount) * 100)
            );

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedMonthId(item.id)}
                aria-pressed={isSelected}
                aria-label={`${item.month}: ${item.count} contributions`}
                className={`group flex flex-col items-center justify-between rounded-2xl border p-3 text-center transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                  ORANGE_BOX_CLASSES[level]
                } ${
                  isSelected
                    ? 'ring-2 ring-zinc-900 ring-offset-2 ring-offset-white'
                    : ''
                }`}
              >
                <span className="font-mono text-[10px] font-bold tracking-wider opacity-85">
                  {item.month}
                </span>
                <span className="my-2 font-mono text-xl font-bold tabular-nums leading-none">
                  {item.count}
                </span>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/15">
                  <div
                    className={`h-full rounded-full ${BAR_FILL_CLASSES[level]}`}
                    style={{ width: `${barWidthPercent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          data-testid="daily-activity-grid"
          className="mt-6 grid grid-cols-5 gap-2 sm:grid-cols-10"
        >
          {DAILY_ACTIVITY.map((day) => {
            const level = getOrangeIntensityLevel(day.count, maxDayCount);
            const isSelected = day.id === activeDay.id;

            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                aria-pressed={isSelected}
                aria-label={`${day.label}: ${day.count} contributions`}
                className={`flex min-h-[60px] flex-col items-center justify-center rounded-xl border px-2 py-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                  ORANGE_BOX_CLASSES[level]
                } ${
                  isSelected
                    ? 'ring-2 ring-zinc-900 ring-offset-2 ring-offset-white'
                    : ''
                }`}
              >
                <span className="font-mono text-[10px] font-semibold opacity-75">
                  {day.label.replace('Day ', 'D')}
                </span>
                <span className="mt-0.5 font-mono text-base font-bold tabular-nums leading-none">
                  {day.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Box Detail Inspector + Orange Scale Legend */}
      <div className="mt-5 flex flex-col gap-4 border-t border-stone-100 pt-5 md:flex-row md:items-center md:justify-between">
        {view === 'monthly' ? (
          <div
            data-testid="activity-inspector"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-700"
          >
            <span className="font-mono font-bold text-orange-700">
              {activeMonth.month} · {activeMonth.count} activities
            </span>
            <span aria-hidden="true" className="text-stone-300">
              /
            </span>
            <span className="font-mono tabular-nums">
              {activeMonth.commits} commits
            </span>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {activeMonth.pullRequests} PRs
            </span>
            <span aria-hidden="true" className="text-stone-300">
              ·
            </span>
            <span className="font-medium text-zinc-900">
              Focus: {activeMonth.focus}
            </span>
          </div>
        ) : (
          <div
            data-testid="activity-inspector"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-700"
          >
            <span className="font-mono font-bold text-orange-700">
              {activeDay.label} · {activeDay.count} activities
            </span>
            <span aria-hidden="true" className="text-stone-300">
              /
            </span>
            <span className="font-medium text-zinc-900">{activeDay.note}</span>
          </div>
        )}

        <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 shrink-0">
          <span>Less</span>
          <span
            className="inline-block h-4 w-4 rounded bg-[#FFF7ED] border border-stone-200"
            title="0 activities"
          />
          <span
            className="inline-block h-4 w-4 rounded bg-[#FFEDD5] border border-orange-200"
            title="Low activity"
          />
          <span
            className="inline-block h-4 w-4 rounded bg-[#FDBA74]"
            title="Moderate activity"
          />
          <span
            className="inline-block h-4 w-4 rounded bg-[#F97316]"
            title="High activity"
          />
          <span
            className="inline-block h-4 w-4 rounded bg-[#C2410C]"
            title="Peak activity"
          />
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
