import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const GITHUB_GRAPHQL_ENDPOINT = 'https://api.github.com/graphql';
const GITHUB_USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const DEFAULT_USERNAME = 'SilencioOrgs';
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

const SVG_SQUARE_PALETTE = {
  0: { fill: '#1C2128', stroke: '#30363D', text: '#4E5660' },
  1: { fill: '#122D21', stroke: '#1E4D38', text: '#74C69D' },
  2: { fill: '#1C4B35', stroke: '#2D6A4F', text: '#B7E4C7' },
  3: { fill: '#2D6A4F', stroke: '#40916C', text: '#ECFDF5' },
  4: { fill: '#40916C', stroke: '#74C69D', text: '#0D1117' },
};

const FONT_DISPLAY =
  "'Urbanist', 'Inter', -apple-system, BlinkMacSystemFont, system-ui, sans-serif";
const FONT_SANS =
  "'Inter', 'Urbanist', -apple-system, BlinkMacSystemFont, system-ui, sans-serif";
const FONT_MONO =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

export function isValidGitHubUsername(username) {
  return GITHUB_USERNAME_REGEX.test(String(username ?? '').trim());
}

export function resolveGitHubUsername(rawUsername) {
  const candidate = String(rawUsername ?? '').trim();
  return isValidGitHubUsername(candidate) ? candidate : DEFAULT_USERNAME;
}

export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function getOrangeIntensityLevel(count) {
  if (count <= 0) return 0;
  if (count <= 4) return 1;
  if (count <= 9) return 2;
  if (count <= 15) return 3;
  return 4;
}

function sanitizeCount(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

function parseIsoDateUtc(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate ?? ''));
  if (!match) {
    return { month: 'Jan', dayPadded: '01', weekday: 0 };
  }
  const dt = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return {
    month: MONTH_NAMES[dt.getUTCMonth()] ?? 'Jan',
    dayPadded: String(dt.getUTCDate()).padStart(2, '0'),
    weekday: dt.getUTCDay(),
  };
}

/**
 * Normalizes a full GitHub GraphQL contributionCalendar (all 52–53 weeks)
 * into a 7-row x N-week grid plus weekly totals for the trend graph.
 */
export function normalizeFullYearCalendar(username, calendar) {
  const safeUsername = resolveGitHubUsername(username);
  const rawWeeks = Array.isArray(calendar?.weeks) ? calendar.weeks : [];
  const weeksCount = rawWeeks.length;

  const cells = [];
  const weeklyPoints = [];
  const rawMonthMarkers = [];
  let lastMonth = '';

  rawWeeks.forEach((week, weekIndex) => {
    const rawDays = Array.isArray(week?.contributionDays)
      ? week.contributionDays
      : [];
    const daysBySlot = Array.from({ length: 7 }, () => null);

    rawDays.forEach((day, idx) => {
      const parsed = parseIsoDateUtc(day.date);
      const slot =
        typeof day.weekday === 'number' && day.weekday >= 0 && day.weekday <= 6
          ? day.weekday
          : parsed.weekday >= 0 && parsed.weekday <= 6
            ? parsed.weekday
            : idx % 7;
      daysBySlot[slot] = { ...day, parsed };
    });

    const firstDay = rawDays[0];
    const startParsed = firstDay
      ? parseIsoDateUtc(firstDay.date)
      : { month: 'Jan', dayPadded: '01', weekday: 0 };
    const weekLabel = `${startParsed.month} ${startParsed.dayPadded}`;

    if (startParsed.month !== lastMonth) {
      rawMonthMarkers.push({ month: startParsed.month, weekIndex });
      lastMonth = startParsed.month;
    }

    let weekTotal = 0;
    for (let dayIndex = 0; dayIndex < 7; dayIndex += 1) {
      const slotDay = daysBySlot[dayIndex];
      const count = slotDay ? sanitizeCount(slotDay.contributionCount) : 0;
      weekTotal += count;
      cells.push({
        weekIndex,
        dayIndex,
        count,
        present: Boolean(slotDay),
      });
    }

    weeklyPoints.push({
      weekIndex,
      label: weekLabel,
      month: startParsed.month,
      total: weekTotal,
    });
  });

  return {
    username: safeUsername,
    annualContributions: sanitizeCount(calendar?.totalContributions),
    weeksCount,
    cells,
    weeklyPoints,
    monthMarkers: rawMonthMarkers,
  };
}

/**
 * Generates a realistic full-year (53-week) baseline dataset for initial rendering
 * before GitHub Actions runs with the live token.
 */
export function buildBaselineFullYearCalendar(username = DEFAULT_USERNAME) {
  const weeksCount = 53;
  const startDate = new Date(Date.UTC(2025, 11, 7)); // Sun Dec 7, 2025 -> 53 weeks through Dec 2026
  const weeks = [];
  let totalContributions = 0;

  // Deterministic wave profile mirroring realistic full-year engineering bursts
  for (let w = 0; w < weeksCount; w += 1) {
    const contributionDays = [];
    const burst =
      w >= 40 && w <= 46
        ? 3.1
        : w >= 47
          ? 2.0
          : w >= 28 && w <= 39
            ? 1.15
            : w >= 12 && w <= 22
              ? 0.9
              : 0.45;

    for (let d = 0; d < 7; d += 1) {
      const dt = new Date(startDate.getTime() + (w * 7 + d) * 86400000);
      const iso = dt.toISOString().slice(0, 10);
      const isWeekend = d === 0 || d === 6;
      const hash = ((w * 37 + d * 17 + (w * d) * 7) % 19);
      let count = 0;
      if (isWeekend) {
        count = hash > 13 ? Math.round((hash - 12) * burst) : 0;
      } else {
        count = hash > 4 ? Math.round((hash - 3) * burst) : 0;
      }
      // Signature peak sprint matching SilencioOrgs active build cadence
      if (w === 42 && d === 2) count = 48;
      if (w === 42 && d === 3) count = 34;
      if (w === 44 && d === 1) count = 29;
      totalContributions += count;
      contributionDays.push({
        date: iso,
        contributionCount: count,
        weekday: dt.getUTCDay(),
      });
    }
    weeks.push({ contributionDays });
  }

  return normalizeFullYearCalendar(username, {
    totalContributions,
    weeks,
  });
}

function filterSpacedMonthMarkers(markers, getX, minSpacingPx = 30) {
  const placed = [];
  for (const marker of markers) {
    const x = getX(marker.weekIndex);
    if (placed.length === 0) {
      placed.push({ ...marker, x });
      continue;
    }
    const prev = placed[placed.length - 1];
    if (x - prev.x >= minSpacingPx) {
      placed.push({ ...marker, x });
    } else if (placed.length === 1 && prev.weekIndex === 0) {
      // Replace tiny leading partial-month sliver at week 0 with the full next month
      placed[0] = { ...marker, x };
    }
  }
  return placed;
}

/**
 * Renders the compact 880x364 dark-mode GitHub Bento card showing ALL 52–53 weeks
 * with the exact activity count inside every little square and the orange trend graph below.
 */
export function renderFullYearActivitySvg(data) {
  const safeHandle = escapeXml(`@${resolveGitHubUsername(data.username)}`);
  const annualText = escapeXml(
    `${data.annualContributions.toLocaleString('en-US')} contributions in the past year`
  );

  const weeksCount = Math.max(1, data.weeksCount);
  const startX = 46;
  const rightEdge = 856;
  const gridWidth = rightEdge - startX; // 810px
  const cellW = weeksCount > 40 ? 13.6 : 24;
  const cellH = 14.2;
  const colStep =
    weeksCount === 1 ? 0 : (gridWidth - cellW) / (weeksCount - 1);
  const startY = 68;
  const rowStep = 16.5;

  const calendarMonths = filterSpacedMonthMarkers(
    data.monthMarkers,
    (weekIdx) => startX + weekIdx * colStep,
    30
  );

  const monthHeaderLines = calendarMonths
    .map(
      (m) =>
        `  <text x="${m.x.toFixed(1)}" y="59" fill="#8B949E" font-family="${FONT_MONO}" font-size="8.8" font-weight="600">${escapeXml(m.month)}</text>`
    )
    .join('\n');

  const squareLines = data.cells
    .filter((cell) => cell.present)
    .map((cell) => {
      const x = startX + cell.weekIndex * colStep;
      const y = startY + cell.dayIndex * rowStep;
      const level = getOrangeIntensityLevel(cell.count);
      const colors = SVG_SQUARE_PALETTE[level];
      const countText = cell.count > 99 ? '99+' : String(cell.count);
      const fontSize =
        countText.length >= 3 ? '5.3' : countText.length === 2 ? '6.6' : '7.5';
      const textX = (x + cellW / 2).toFixed(1);
      const textY = (y + (countText.length >= 3 ? 9.1 : 9.6)).toFixed(1);

      return `    <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH.toFixed(1)}" rx="3" fill="${colors.fill}" stroke="${colors.stroke}" stroke-width="0.75" /><text x="${textX}" y="${textY}" font-size="${fontSize}" fill="${colors.text}">${countText}</text>`;
    })
    .join('\n');

  // Full-year Weekly Contribution Trend Graph below the calendar
  const graphLeft = 53;
  const graphRight = 849;
  const graphTop = 248;
  const graphBottom = 322;
  const graphSpanX = graphRight - graphLeft;
  const graphSpanY = graphBottom - graphTop;

  const peakWeek = data.weeklyPoints.reduce(
    (best, pt) => (!best || pt.total > best.total ? pt : best),
    null
  );
  const maxWeekly = Math.max(peakWeek?.total ?? 0, 1);
  const midWeekly = Math.round(maxWeekly / 2);

  const graphCoords = data.weeklyPoints.map((pt, idx) => {
    const x =
      weeksCount === 1
        ? (graphLeft + graphRight) / 2
        : graphLeft + (idx / (weeksCount - 1)) * graphSpanX;
    const y = graphBottom - (pt.total / maxWeekly) * graphSpanY;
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
        return `  <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.2" fill="#D97746" stroke="#0D1117" stroke-width="2" />`;
      }
      return `  <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="1.9" fill="#52B788" />`;
    })
    .join('\n');

  const peakTagW = 72;
  const peakTagX = peakCoord
    ? Math.max(52, Math.min(graphRight - peakTagW, peakCoord.x - peakTagW / 2))
    : 500;
  const peakTagCenterX = peakTagX + peakTagW / 2;

  const peakHeadline = peakWeek
    ? escapeXml(
        `WEEKLY CONTRIBUTION GRAPH · PEAK ${peakWeek.label.toUpperCase()} (${peakWeek.total} ACTIVITIES)`
      )
    : 'WEEKLY CONTRIBUTION GRAPH';

  const graphMonths = filterSpacedMonthMarkers(
    data.monthMarkers,
    (weekIdx) => graphCoords[weekIdx]?.x ?? graphLeft,
    30
  );

  const xAxisMonthLines = graphMonths
    .map(
      (m) =>
        `  <text x="${m.x.toFixed(1)}" y="342" fill="#8B949E" font-family="${FONT_MONO}" font-size="8.6">${escapeXml(m.month)}</text>`
    )
    .join('\n');

  return `<svg width="880" height="364" viewBox="0 0 880 364" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-Year GitHub Activity Calendar with Count per Square and Trend Graph">
  <defs>
    <linearGradient id="activityAreaGrad" x1="0" y1="242" x2="0" y2="326" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#40916C" stop-opacity="0.26" />
      <stop offset="100%" stop-color="#40916C" stop-opacity="0.02" />
    </linearGradient>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&amp;family=JetBrains+Mono:wght@500;600;700;800&amp;family=Urbanist:wght@700;800&amp;display=swap');
      svg { width: 100%; height: 100%; }
    </style>
  </defs>

  <!-- Outer Dark GitHub Bento Card -->
  <rect x="4" y="4" width="872" height="356" rx="20" fill="#161B22" stroke="#30363D" stroke-width="1.5" />

  <!-- Header -->
  <text x="24" y="34" fill="#F0F6FC" font-family="${FONT_DISPLAY}" font-size="18" font-weight="800" letter-spacing="-0.4">
    GitHub Activity
  </text>
  <text x="166" y="34" fill="#74C69D" font-family="${FONT_MONO}" font-size="11.2" font-weight="600">
    ${annualText}
  </text>
  <rect x="744" y="16" width="112" height="26" rx="8" fill="#0D1117" stroke="#30363D" />
  <text x="800" y="33" text-anchor="middle" fill="#C9D1D9" font-family="${FONT_MONO}" font-size="10.4" font-weight="600">
    ${safeHandle}
  </text>

  <!-- Full-Year Month Headers & Day Labels -->
${monthHeaderLines}
  <text x="20" y="94.5" fill="#8B949E" font-family="${FONT_MONO}" font-size="8.2" font-weight="600">Mon</text>
  <text x="20" y="127.5" fill="#8B949E" font-family="${FONT_MONO}" font-size="8.2" font-weight="600">Wed</text>
  <text x="20" y="160.5" fill="#8B949E" font-family="${FONT_MONO}" font-size="8.2" font-weight="600">Fri</text>

  <!-- Full-Year 7-Row x ${weeksCount}-Week Contribution Grid (Count Inside Every Square) -->
  <g font-family="${FONT_MONO}" font-weight="700" text-anchor="middle">
${squareLines}
  </g>

  <!-- Divider + Graph Header + Scale Legend -->
  <line x1="24" y1="196" x2="856" y2="196" stroke="#21262D" stroke-width="1.2" />
  <text x="24" y="214" fill="#8B949E" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" letter-spacing="0.5">
    ${peakHeadline}
  </text>

  <text x="688" y="214" fill="#8B949E" font-family="${FONT_SANS}" font-size="9.5" font-weight="600">Less</text>
  <rect x="716" y="205" width="12" height="11" rx="2.5" fill="#1C2128" stroke="#30363D" />
  <rect x="732" y="205" width="12" height="11" rx="2.5" fill="#122D21" stroke="#1E4D38" />
  <rect x="748" y="205" width="12" height="11" rx="2.5" fill="#1C4B35" stroke="#2D6A4F" />
  <rect x="764" y="205" width="12" height="11" rx="2.5" fill="#2D6A4F" stroke="#40916C" />
  <rect x="780" y="205" width="12" height="11" rx="2.5" fill="#40916C" stroke="#74C69D" />
  <text x="798" y="214" fill="#8B949E" font-family="${FONT_SANS}" font-size="9.5" font-weight="600">More</text>

  <!-- Peak Callout Tag (Subtle Terracotta Accent) -->
  <rect x="${peakTagX.toFixed(1)}" y="224.0" width="${peakTagW}" height="17" rx="5" fill="#261812" stroke="#C96A3B" />
  <text x="${peakTagCenterX.toFixed(1)}" y="235.5" text-anchor="middle" fill="#F3C8B2" font-family="${FONT_MONO}" font-size="8.8" font-weight="700">${peakWeek?.total ?? 0} peak</text>

  <!-- Graph Gridlines -->
  <line x1="52" y1="248" x2="854" y2="248" stroke="#21262D" stroke-dasharray="3 4" />
  <line x1="52" y1="285" x2="854" y2="285" stroke="#21262D" stroke-dasharray="3 4" />
  <line x1="52" y1="322" x2="854" y2="322" stroke="#30363D" />
  <text x="24" y="251" fill="#6E7681" font-family="${FONT_MONO}" font-size="8.8">${maxWeekly}</text>
  <text x="24" y="288" fill="#6E7681" font-family="${FONT_MONO}" font-size="8.8">${midWeekly}</text>
  <text x="24" y="325" fill="#6E7681" font-family="${FONT_MONO}" font-size="8.8">0</text>

  <!-- Full-Year Muted Forest Area + Line Graph -->
  <path d="${areaPath}" fill="url(#activityAreaGrad)" />
  <path d="${linePath}" stroke="#40916C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
${circleLines}

  <!-- X-Axis Full-Year Month Labels -->
${xAxisMonthLines}
</svg>
`;
}

export async function fetchLiveFullYearCalendar(username, token) {
  const safeUsername = resolveGitHubUsername(username);
  const trimmedToken = String(token ?? '').trim();
  if (!trimmedToken) {
    throw new Error('Missing GH_TOKEN or GITHUB_TOKEN');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${trimmedToken}`,
        'Content-Type': 'application/json',
        'User-Agent': 'silencioorgs-readme-activity-sync',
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

    const body = await response.json();
    if (Array.isArray(body?.errors) && body.errors.length > 0) {
      throw new Error('GitHub GraphQL returned an error');
    }

    const calendar =
      body?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar || !Array.isArray(calendar.weeks)) {
      throw new Error('Contribution calendar missing from GitHub response');
    }

    return normalizeFullYearCalendar(safeUsername, calendar);
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const token = String(
    process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN ?? ''
  ).trim();
  const username = resolveGitHubUsername(process.env.GITHUB_USERNAME);
  const useBaseline = process.argv.includes('--baseline');

  if (!token && !useBaseline) {
    console.error(
      'Missing GH_TOKEN or GITHUB_TOKEN environment variable. Pass --baseline to render sample data.'
    );
    process.exit(1);
  }

  const activity = useBaseline
    ? buildBaselineFullYearCalendar(username)
    : await fetchLiveFullYearCalendar(username, token);

  const svg = renderFullYearActivitySvg(activity);

  const outputDir = path.resolve(process.cwd(), 'assets', 'bento');
  const outputPath = path.resolve(outputDir, 'github-activity-bar.svg');
  if (!outputPath.startsWith(outputDir + path.sep)) {
    throw new Error('Output path escaped assets/bento');
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, svg, 'utf-8');

  console.log(
    `Updated assets/bento/github-activity-bar.svg for @${activity.username} (${activity.weeksCount} weeks, ${activity.annualContributions} contributions).`
  );
}

const isDirectRun =
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  main().catch((err) => {
    console.error(
      'Failed to update GitHub activity SVG:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    process.exit(1);
  });
}
