import {
  ACTIVITY_CALENDAR_CELLS,
  CALENDAR_WEEK_COUNT,
  PROFILE,
  WEEKLY_TREND_POINTS,
  getMonthColumnMarkers,
  getOrangeIntensityLevel,
  getPeakWeeklyTrend,
  type CalendarDayCell,
  type OrangeIntensity,
  type WeeklyTrendPoint,
} from './profileData.ts';

export interface MonthMarker {
  month: string;
  weekIndex: number;
}

export interface GitHubActivityPayload {
  username: string;
  annualContributions: number;
  weeksCount: number;
  cells: CalendarDayCell[];
  weeklyPoints: WeeklyTrendPoint[];
  monthMarkers: MonthMarker[];
  source: 'github-live' | 'baseline';
  updatedAt: string;
}

export interface RawGitHubContributionDay {
  date: string;
  contributionCount: number;
  weekday?: number;
}

export interface RawGitHubContributionWeek {
  contributionDays: RawGitHubContributionDay[];
}

export interface RawGitHubCalendar {
  totalContributions: number;
  weeks: RawGitHubContributionWeek[];
}

const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const GITHUB_GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CONTRIBUTIONS_QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
            weekday
          }
        }
      }
    }
  }
}
`;

export function isValidGitHubUsername(username: string): boolean {
  return GITHUB_USERNAME_REGEX.test(username.trim());
}

export function resolveGitHubUsername(rawUsername?: string): string {
  const candidate = (rawUsername ?? '').trim();
  if (candidate && isValidGitHubUsername(candidate)) {
    return candidate;
  }
  return PROFILE.handle.replace(/^@/, '');
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseIsoDateUtc(isoDate: string): {
  month: string;
  dayPadded: string;
  weekday: number;
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    return { month: 'Jan', dayPadded: '01', weekday: 0 };
  }
  const year = Number(match[1]);
  const monthIdx = Math.max(0, Math.min(11, Number(match[2]) - 1));
  const day = Math.max(1, Math.min(31, Number(match[3])));
  const dt = new Date(Date.UTC(year, monthIdx, day));
  return {
    month: MONTH_NAMES[dt.getUTCMonth()] ?? 'Jan',
    dayPadded: String(dt.getUTCDate()).padStart(2, '0'),
    weekday: dt.getUTCDay(),
  };
}

function sanitizeCount(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) {
    return 0;
  }
  return Math.floor(num);
}

export function normalizeGitHubCalendar(
  username: string,
  calendar: RawGitHubCalendar,
  weeksLimit = CALENDAR_WEEK_COUNT
): GitHubActivityPayload {
  const safeUsername = resolveGitHubUsername(username);
  const rawWeeks = Array.isArray(calendar.weeks) ? calendar.weeks : [];
  const slicedWeeks = rawWeeks.slice(-weeksLimit);

  const cells: CalendarDayCell[] = [];
  const weeklyPoints: WeeklyTrendPoint[] = [];
  const monthMarkers: MonthMarker[] = [];
  let lastMonth = '';

  slicedWeeks.forEach((week, weekIndex) => {
    const daysBySlot: (RawGitHubContributionDay | null)[] = Array.from(
      { length: 7 },
      () => null
    );

    const rawDays = Array.isArray(week.contributionDays)
      ? week.contributionDays
      : [];

    rawDays.forEach((day, idx) => {
      const parsed = parseIsoDateUtc(day.date);
      const slot =
        typeof day.weekday === 'number' && day.weekday >= 0 && day.weekday <= 6
          ? day.weekday
          : parsed.weekday >= 0 && parsed.weekday <= 6
            ? parsed.weekday
            : idx % 7;
      daysBySlot[slot] = day;
    });

    const firstRealDay = rawDays[0];
    const weekStartParsed = firstRealDay
      ? parseIsoDateUtc(firstRealDay.date)
      : { month: 'Jan', dayPadded: '01', weekday: 0 };
    const weekLabel = `${weekStartParsed.month} ${weekStartParsed.dayPadded}`;

    if (weekStartParsed.month !== lastMonth) {
      monthMarkers.push({ month: weekStartParsed.month, weekIndex });
      lastMonth = weekStartParsed.month;
    }

    let weekTotal = 0;
    let weekMaxDay = 0;

    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const rawDay = daysBySlot[dayIndex];
      const count = rawDay ? sanitizeCount(rawDay.contributionCount) : 0;
      const parsed = rawDay
        ? parseIsoDateUtc(rawDay.date)
        : {
            month: weekStartParsed.month,
            dayPadded: weekStartParsed.dayPadded,
            weekday: dayIndex,
          };

      weekTotal += count;
      if (count > weekMaxDay) {
        weekMaxDay = count;
      }

      cells.push({
        id: `w${weekIndex}-d${dayIndex}`,
        weekIndex,
        dayIndex,
        dateLabel: rawDay
          ? `${parsed.month} ${parsed.dayPadded} · ${DAY_NAMES[dayIndex]}`
          : `${weekLabel} · ${DAY_NAMES[dayIndex]}`,
        monthLabel: parsed.month,
        count,
        note:
          count === 0
            ? 'No recorded GitHub activity'
            : count === 1
              ? '1 GitHub contribution recorded'
              : `${count} GitHub contributions recorded`,
      });
    }

    weeklyPoints.push({
      weekIndex,
      label: weekLabel,
      monthLabel: weekStartParsed.month,
      total: weekTotal,
      maxDay: weekMaxDay,
    });
  });

  return {
    username: safeUsername,
    annualContributions: sanitizeCount(calendar.totalContributions),
    weeksCount: slicedWeeks.length,
    cells,
    weeklyPoints,
    monthMarkers,
    source: 'github-live',
    updatedAt: new Date().toISOString(),
  };
}

export function getBaselineGitHubActivity(): GitHubActivityPayload {
  return {
    username: resolveGitHubUsername(PROFILE.handle.replace(/^@/, '')),
    annualContributions: PROFILE.annualContributions,
    weeksCount: CALENDAR_WEEK_COUNT,
    cells: ACTIVITY_CALENDAR_CELLS,
    weeklyPoints: WEEKLY_TREND_POINTS,
    monthMarkers: getMonthColumnMarkers(),
    source: 'baseline',
    updatedAt: new Date().toISOString(),
  };
}

export async function fetchLiveGitHubActivity(
  username: string,
  token: string,
  weeksLimit = CALENDAR_WEEK_COUNT
): Promise<GitHubActivityPayload> {
  const safeUsername = resolveGitHubUsername(username);
  const trimmedToken = token.trim();
  if (!trimmedToken) {
    throw new Error('GitHub token is missing');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${trimmedToken}`,
        'Content-Type': 'application/json',
        'User-Agent': 'silencioorgs-bento-activity-sync',
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { login: safeUsername },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub GraphQL responded with status ${response.status}`);
    }

    const body = (await response.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: RawGitHubCalendar;
          };
        } | null;
      };
      errors?: { message?: string }[];
    };

    if (Array.isArray(body.errors) && body.errors.length > 0) {
      throw new Error('GitHub GraphQL returned an error');
    }

    const calendar =
      body.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar || !Array.isArray(calendar.weeks)) {
      throw new Error('GitHub contribution calendar missing from response');
    }

    return normalizeGitHubCalendar(safeUsername, calendar, weeksLimit);
  } finally {
    clearTimeout(timeout);
  }
}

const SVG_SQUARE_PALETTE: Record<
  OrangeIntensity,
  { fill: string; stroke: string; text: string }
> = {
  0: { fill: '#1C2128', stroke: '#30363D', text: '#6E7681' },
  1: { fill: '#431407', stroke: '#7C2D12', text: '#FDBA74' },
  2: { fill: '#9A3412', stroke: '#C2410C', text: '#FFEDD5' },
  3: { fill: '#EA580C', stroke: '#F97316', text: '#FFFFFF' },
  4: { fill: '#FB923C', stroke: '#FDBA74', text: '#0D1117' },
};

export function renderGitHubActivitySvg(data: GitHubActivityPayload): string {
  const safeHandle = escapeXml(`@${resolveGitHubUsername(data.username)}`);
  const annualFormatted = escapeXml(
    `${data.annualContributions.toLocaleString('en-US')} contributions in the past year`
  );

  const weeksCount = Math.max(1, data.weeksCount);
  const startX = 64;
  const startY = 82;
  const colStep = 36;
  const rowStep = 29;
  const cellW = 31;
  const cellH = 25;

  const monthHeaderLines = data.monthMarkers
    .map((marker) => {
      const x = startX + marker.weekIndex * colStep;
      return `  <text x="${x}" y="72" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="600">${escapeXml(marker.month)}</text>`;
    })
    .join('\n');

  const maxDayCount = Math.max(...data.cells.map((c) => c.count), 1);

  const squareLines = data.cells
    .map((cell) => {
      const x = startX + cell.weekIndex * colStep;
      const y = startY + cell.dayIndex * rowStep;
      const level = getOrangeIntensityLevel(cell.count, maxDayCount);
      const colors = SVG_SQUARE_PALETTE[level];
      const textX = (x + cellW / 2).toFixed(1);
      const textY = (y + 16.5).toFixed(1);
      const countText = cell.count > 99 ? '99+' : String(cell.count);
      return `    <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="6" fill="${colors.fill}" stroke="${colors.stroke}" /><text x="${textX}" y="${textY}" fill="${colors.text}">${countText}</text>`;
    })
    .join('\n');

  // Weekly graph geometry (matches 880x456 card)
  const graphLeft = 72;
  const graphRight = 843;
  const graphTop = 338;
  const graphBottom = 406;
  const graphSpanX = graphRight - graphLeft;
  const graphSpanY = graphBottom - graphTop;

  const peakWeek = getPeakWeeklyTrend(data.weeklyPoints);
  const maxWeeklyTotal = Math.max(peakWeek?.total ?? 0, 1);
  const midWeeklyLabel = Math.round(maxWeeklyTotal / 2);

  const graphCoords = data.weeklyPoints.map((pt, idx) => {
    const x =
      weeksCount === 1
        ? (graphLeft + graphRight) / 2
        : graphLeft + (idx / (weeksCount - 1)) * graphSpanX;
    const y = graphBottom - (pt.total / maxWeeklyTotal) * graphSpanY;
    return {
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      point: pt,
    };
  });

  const linePath = graphCoords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    graphCoords.length > 0
      ? `${linePath} L ${graphCoords[graphCoords.length - 1].x.toFixed(1)} ${graphBottom.toFixed(1)} L ${graphCoords[0].x.toFixed(1)} ${graphBottom.toFixed(1)} Z`
      : '';

  const peakCoord =
    graphCoords.find((c) => c.point.weekIndex === peakWeek?.weekIndex) ??
    graphCoords[0];

  const circleLines = graphCoords
    .map((c) => {
      if (peakCoord && c.point.weekIndex === peakCoord.point.weekIndex) {
        return `  <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="#FB923C" stroke="#0D1117" stroke-width="2" />`;
      }
      return `  <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="2.6" fill="#F97316" />`;
    })
    .join('\n');

  const peakTagW = 72;
  const peakTagX = peakCoord
    ? Math.max(64, Math.min(851 - peakTagW, peakCoord.x - peakTagW / 2))
    : 515;
  const peakTagCenterX = peakTagX + peakTagW / 2;
  const peakHeadline = peakWeek
    ? escapeXml(
        `WEEKLY CONTRIBUTION GRAPH · PEAK ${peakWeek.label.toUpperCase()} (${peakWeek.total} ACTIVITIES)`
      )
    : 'WEEKLY CONTRIBUTION GRAPH';

  const xAxisMonthLines = data.monthMarkers
    .map((marker) => {
      const coord = graphCoords[marker.weekIndex];
      if (!coord) return '';
      return `  <text x="${coord.x.toFixed(1)}" y="428" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5">${escapeXml(marker.month)}</text>`;
    })
    .filter(Boolean)
    .join('\n');

  return `<svg width="880" height="456" viewBox="0 0 880 456" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitHub Activity Calendar with Count per Square and Trend Graph">
  <defs>
    <linearGradient id="activityAreaGrad" x1="0" y1="326" x2="0" y2="418" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#F97316" stop-opacity="0.38" />
      <stop offset="100%" stop-color="#F97316" stop-opacity="0.02" />
    </linearGradient>
  </defs>

  <!-- Outer Dark GitHub Bento Card -->
  <rect x="4" y="4" width="872" height="448" rx="22" fill="#161B22" stroke="#30363D" stroke-width="1.5" />

  <!-- Header -->
  <text x="28" y="38" fill="#F0F6FC" font-family="'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif" font-size="18.5" font-weight="800" letter-spacing="-0.4">
    GitHub Activity
  </text>
  <text x="184" y="38" fill="#FB923C" font-family="'SFMono-Regular', Consolas, monospace" font-size="12" font-weight="700">
    ${annualFormatted}
  </text>
  <rect x="738" y="18" width="114" height="28" rx="8" fill="#0D1117" stroke="#30363D" />
  <text x="795" y="36" text-anchor="middle" fill="#FDBA74" font-family="'SFMono-Regular', Consolas, monospace" font-size="11.2" font-weight="700">
    ${safeHandle}
  </text>

  <!-- Month Headers & Day Labels -->
${monthHeaderLines}
  <text x="28" y="127" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600">Mon</text>
  <text x="28" y="185" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600">Wed</text>
  <text x="28" y="243" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600">Fri</text>

  <!-- GitHub-Style 7-Row x 22-Col Contribution Grid (Exact Count Inside Every Square) -->
  <g font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="700" text-anchor="middle">
${squareLines}
  </g>

  <!-- Divider + Graph Header -->
  <line x1="28" y1="298" x2="852" y2="298" stroke="#21262D" stroke-width="1.2" />
  <text x="28" y="318" fill="#8B949E" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="700" letter-spacing="0.8">
    ${peakHeadline}
  </text>

  <!-- Subtle Legend Top-Right of Graph -->
  <text x="668" y="318" fill="#8B949E" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600">Less</text>
  <rect x="698" y="308" width="14" height="12" rx="3" fill="#1C2128" stroke="#30363D" />
  <rect x="716" y="308" width="14" height="12" rx="3" fill="#431407" stroke="#7C2D12" />
  <rect x="734" y="308" width="14" height="12" rx="3" fill="#9A3412" />
  <rect x="752" y="308" width="14" height="12" rx="3" fill="#EA580C" />
  <rect x="770" y="308" width="14" height="12" rx="3" fill="#FB923C" />
  <text x="792" y="318" fill="#8B949E" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="600">More</text>

  <!-- Graph Gridlines -->
  <line x1="64" y1="338" x2="851" y2="338" stroke="#21262D" stroke-dasharray="3 4" />
  <line x1="64" y1="372" x2="851" y2="372" stroke="#21262D" stroke-dasharray="3 4" />
  <line x1="64" y1="406" x2="851" y2="406" stroke="#30363D" />
  <text x="28" y="342" fill="#6E7681" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5">${maxWeeklyTotal}</text>
  <text x="28" y="376" fill="#6E7681" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5">${midWeeklyLabel}</text>
  <text x="28" y="409" fill="#6E7681" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5">0</text>

  <!-- Orange Area + Line Graph -->
  <path d="${areaPath}" fill="url(#activityAreaGrad)" />
  <path d="${linePath}" stroke="#F97316" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
${circleLines}

  <!-- Peak Callout Tag -->
  <rect x="${peakTagX.toFixed(1)}" y="314.0" width="${peakTagW}" height="18" rx="5" fill="#431407" stroke="#F97316" />
  <text x="${peakTagCenterX.toFixed(1)}" y="326.0" text-anchor="middle" fill="#FFEDD5" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5" font-weight="700">${peakWeek?.total ?? 0} peak</text>

  <!-- X-Axis Month Labels -->
${xAxisMonthLines}
</svg>
`;
}
