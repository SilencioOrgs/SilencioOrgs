export type SkillTrack =
  | 'all'
  | 'fullstack-mobile'
  | 'backend-data'
  | 'cloud-devops'
  | 'ai-automation';

export type OrangeIntensity = 0 | 1 | 2 | 3 | 4;

export interface SkillGroup {
  id: string;
  title: string;
  pillar: string;
  track: Exclude<SkillTrack, 'all'>;
  items: string[];
}

export interface CoreFocusItem {
  number: string;
  area: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  code: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  repoUrl: string;
  repoLabel: string;
  stack: string[];
  capabilities: string[];
}

export interface SelectedWorkItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  url: string;
}

export interface CalendarDayCell {
  id: string;
  weekIndex: number;
  dayIndex: number; // 0 = Sun ... 6 = Sat
  dateLabel: string;
  monthLabel: string;
  count: number;
  note: string;
}

export interface WeeklyTrendPoint {
  weekIndex: number;
  label: string;
  monthLabel: string;
  total: number;
  maxDay: number;
}

export interface DashboardStat {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  institution: string;
  degree: string;
  location: string;
  status: string;
  connectNote: string;
  annualContributions: number;
  stats: DashboardStat[];
  links: {
    portfolio: string;
    portfolioLabel: string;
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface ReadmeSummary {
  lineCount: number;
  svgCardCount: number;
  linkCount: number;
  hasAboutSection: boolean;
}

export const SKILL_TRACKS: { id: SkillTrack; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'fullstack-mobile', label: 'Languages & UI' },
  { id: 'backend-data', label: 'Backend & Data' },
  { id: 'cloud-devops', label: 'Cloud & Infra' },
  { id: 'ai-automation', label: 'AI & Automation' },
];

export const PROFILE: ProfileData = {
  name: 'Asnor Sumdad',
  handle: '@SilencioOrgs',
  role: 'AI-Assisted Full-Stack Developer & Computer Engineering Student',
  institution: 'Laguna State Polytechnic University',
  degree: 'B.S. in Computer Engineering',
  location: 'Laguna, Philippines',
  status:
    'Open to Software Development / Software Engineering internship and OJT opportunities.',
  connectNote:
    'Always happy to connect with engineers, collaborate on meaningful projects, or discuss software engineering internships and OJT roles.',
  annualContributions: 1871,
  stats: [
    { label: 'Exp', value: '3y' },
    { label: 'Builds', value: '09' },
    { label: 'Tools', value: '35' },
    { label: 'Certs', value: '06' },
  ],
  links: {
    portfolio: 'https://silencioorgs.dev',
    portfolioLabel: 'silencioorgs.dev',
    github: 'https://github.com/SilencioOrgs',
    linkedin: 'https://www.linkedin.com/in/sumdad-asnor-a-924566327',
    email: 'asnor023@gmail.com',
  },
};

// 22 weeks x 7 days (Sun -> Sat) realistic contribution counts (matching GitHub's 7-row layout)
const RAW_WEEKLY_MATRIX: { month: string; startDay: string; days: number[]; focus: string }[] = [
  { month: 'Jul', startDay: 'Jul 06', days: [0, 3, 5, 2, 4, 1, 0], focus: 'Portfolio Bento Grid setup' },
  { month: 'Jul', startDay: 'Jul 13', days: [1, 4, 6, 3, 5, 2, 0], focus: 'TypeScript & schema cleanup' },
  { month: 'Jul', startDay: 'Jul 20', days: [0, 2, 4, 7, 5, 3, 1], focus: 'Responsive layout & tests' },
  { month: 'Jul', startDay: 'Jul 27', days: [2, 5, 8, 4, 6, 3, 0], focus: 'Supabase auth & policies' },
  { month: 'Aug', startDay: 'Aug 03', days: [0, 6, 9, 5, 7, 4, 2], focus: 'Exeku problem bank API' },
  { month: 'Aug', startDay: 'Aug 10', days: [1, 7, 11, 8, 6, 5, 0], focus: 'Monaco editor integration' },
  { month: 'Aug', startDay: 'Aug 17', days: [3, 5, 8, 10, 9, 4, 1], focus: 'Code runner queue workers' },
  { month: 'Aug', startDay: 'Aug 24', days: [0, 6, 12, 9, 7, 6, 2], focus: 'Python 3 sandbox isolation' },
  { month: 'Sep', startDay: 'Sep 01', days: [2, 8, 13, 11, 9, 5, 1], focus: 'C++ & C compiler runner' },
  { month: 'Sep', startDay: 'Sep 08', days: [0, 7, 10, 14, 8, 6, 3], focus: 'Java execution container' },
  { month: 'Sep', startDay: 'Sep 15', days: [4, 9, 15, 12, 11, 7, 2], focus: 'Deterministic verdict engine' },
  { month: 'Sep', startDay: 'Sep 22', days: [1, 11, 16, 13, 10, 8, 0], focus: 'Contest timer & leaderboard' },
  { month: 'Oct', startDay: 'Oct 01', days: [3, 14, 18, 15, 12, 9, 4], focus: 'Live classroom contest beta' },
  { month: 'Oct', startDay: 'Oct 08', days: [5, 16, 21, 17, 14, 11, 3], focus: 'Peak sandbox stress tests' },
  { month: 'Oct', startDay: 'Oct 15', days: [2, 13, 19, 16, 15, 10, 4], focus: 'Clerk role guards & grading' },
  { month: 'Oct', startDay: 'Oct 22', days: [1, 10, 15, 14, 12, 8, 2], focus: 'Automated E2E test suite' },
  { month: 'Nov', startDay: 'Nov 01', days: [0, 8, 12, 11, 9, 6, 3], focus: 'n8n & Gemini API pipelines' },
  { month: 'Nov', startDay: 'Nov 08', days: [2, 9, 14, 10, 11, 7, 1], focus: 'Rydar mobile telemetry UI' },
  { month: 'Nov', startDay: 'Nov 15', days: [1, 7, 11, 13, 8, 5, 0], focus: 'Docker & edge deployment' },
  { month: 'Nov', startDay: 'Nov 22', days: [3, 10, 15, 12, 9, 6, 2], focus: 'Exeku arena performance pass' },
  { month: 'Dec', startDay: 'Dec 01', days: [2, 12, 17, 14, 11, 8, 4], focus: 'Dark-mode Bento README' },
  { month: 'Dec', startDay: 'Dec 08', days: [4, 11, 16, 13, 15, 9, 3], focus: 'Orange GitHub activity graph' },
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const ACTIVITY_CALENDAR_CELLS: CalendarDayCell[] =
  RAW_WEEKLY_MATRIX.flatMap((week, weekIndex) =>
    week.days.map((count, dayIndex) => ({
      id: `w${weekIndex}-d${dayIndex}`,
      weekIndex,
      dayIndex,
      dateLabel: `${week.startDay} · ${DAY_NAMES[dayIndex]}`,
      monthLabel: week.month,
      count,
      note: count === 0 ? 'Rest & planning day' : week.focus,
    }))
  );

export const WEEKLY_TREND_POINTS: WeeklyTrendPoint[] = RAW_WEEKLY_MATRIX.map(
  (week, weekIndex) => ({
    weekIndex,
    label: week.startDay,
    monthLabel: week.month,
    total: week.days.reduce((sum, n) => sum + n, 0),
    maxDay: Math.max(...week.days),
  })
);

export const CALENDAR_WEEK_COUNT = RAW_WEEKLY_MATRIX.length;

export function getMonthColumnMarkers(): { month: string; weekIndex: number }[] {
  const markers: { month: string; weekIndex: number }[] = [];
  let lastMonth = '';
  RAW_WEEKLY_MATRIX.forEach((week, weekIndex) => {
    if (week.month !== lastMonth) {
      markers.push({ month: week.month, weekIndex });
      lastMonth = week.month;
    }
  });
  return markers;
}

export function sumCalendarWindow(cells: CalendarDayCell[]): number {
  return cells.reduce((sum, cell) => sum + cell.count, 0);
}

export function getPeakWeeklyTrend(
  points: WeeklyTrendPoint[]
): WeeklyTrendPoint | null {
  if (points.length === 0) return null;
  return points.reduce((best, current) =>
    current.total > best.total ? current : best
  );
}

export function getOrangeIntensityLevel(
  count: number,
  maxValue = 21
): OrangeIntensity {
  if (count <= 0 || maxValue <= 0) return 0;
  if (count <= 4) return 1;
  if (count <= 9) return 2;
  if (count <= 15) return 3;
  return 4;
}

export function buildTrendSvgPaths(
  points: WeeklyTrendPoint[],
  width: number,
  height: number,
  padX = 12,
  padTop = 12,
  padBottom = 16
): { linePath: string; areaPath: string; coords: { x: number; y: number; point: WeeklyTrendPoint }[] } {
  if (points.length === 0) {
    return { linePath: '', areaPath: '', coords: [] };
  }
  const maxTotal = Math.max(...points.map((p) => p.total), 1);
  const usableW = width - padX * 2;
  const usableH = height - padTop - padBottom;
  const baseY = height - padBottom;

  const coords = points.map((point, idx) => {
    const x =
      points.length === 1
        ? width / 2
        : padX + (idx / (points.length - 1)) * usableW;
    const y = baseY - (point.total / maxTotal) * usableH;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), point };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
    .join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${baseY} L ${coords[0].x} ${baseY} Z`;

  return { linePath, areaPath, coords };
}

export const CORE_FOCUS: CoreFocusItem[] = [
  {
    number: '01',
    area: 'Full-Stack Web',
    summary:
      'End-to-end TypeScript/React & Next.js apps backed by Node.js, FastAPI, Django, and relational databases.',
    highlights: ['TypeScript', 'React & Next.js', 'Node · FastAPI · Django'],
  },
  {
    number: '02',
    area: 'Cross-Platform Mobile',
    summary:
      'Production mobile interfaces and native-bridged apps using Flutter, React Native, and Capacitor.',
    highlights: ['Flutter', 'React Native', 'Capacitor'],
  },
  {
    number: '03',
    area: 'AI & Automation',
    summary:
      'Local LLM workflows (Ollama), multimodal API integrations (Gemini API), and automated pipelines (n8n).',
    highlights: ['Gemini API', 'Ollama', 'Claude Code · n8n'],
  },
  {
    number: '04',
    area: 'Systems & Tooling',
    summary:
      'Linux environments, containerized deployments (Docker), REST APIs, Git workflows, and edge hosting.',
    highlights: ['Linux', 'Docker', 'REST APIs · Edge'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    pillar: 'Full-Stack, Mobile & AI',
    track: 'fullstack-mobile',
    items: [
      'TypeScript',
      'JavaScript',
      'Python',
      'PHP',
      'SQL',
      'Rust',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend, Mobile & Desktop',
    pillar: 'Full-Stack, Mobile & AI',
    track: 'fullstack-mobile',
    items: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Three.js',
      'Flutter',
      'React Native',
      'Capacitor',
      'Tauri',
    ],
  },
  {
    id: 'backend-databases',
    title: 'Backend & Databases',
    pillar: 'Deployment, Data & Operations',
    track: 'backend-data',
    items: ['Node.js', 'FastAPI', 'Django', 'PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    id: 'cloud-infra',
    title: 'Cloud, BaaS & Infrastructure',
    pillar: 'Deployment, Data & Operations',
    track: 'cloud-devops',
    items: [
      'Supabase',
      'Firebase',
      'Clerk',
      'Vercel',
      'Cloudflare',
      'Docker',
      'Linux',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Workflow Automation',
    pillar: 'Full-Stack, Mobile & AI',
    track: 'ai-automation',
    items: ['Gemini API', 'Ollama', 'Claude Code', 'n8n'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'exeku',
    code: 'AS-05',
    name: 'Exeku',
    category: 'Classroom Contest Platform · Full-Stack Web',
    tagline: 'Web app + sandboxed judge',
    description:
      'Programming practice and classroom contest platform with a built-in code editor, isolated multi-language sandbox execution (Python 3, Java, C++, C), and deterministic auto-judging verdicts.',
    repoUrl: 'https://github.com/SilencioOrgs/exeku',
    repoLabel: 'SilencioOrgs/exeku',
    stack: [
      'Next.js',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Clerk',
      'Three.js',
    ],
    capabilities: [
      'Built-in code editor tailored for programming practice and timed classroom contests',
      'Isolated multi-language sandbox execution supporting Python 3, Java, C++, and C',
      'Deterministic auto-judging verdicts for reliable submission grading',
    ],
  },
];

export const SELECTED_WORKS: SelectedWorkItem[] = [
  {
    id: 'ate-ai-kitchen',
    name: "Ate Ai's Kitchen",
    category: 'Ordering System · Full-Stack Web',
    summary: 'Digital ordering workflow and storefront for local food operations.',
    url: 'https://silencioorgs.dev/#projects',
  },
  {
    id: 'chadgpt-tone',
    name: 'ChadGPT - Tone Profiler',
    category: 'AI Analysis · NLP Web App',
    summary: 'Sentiment and communication tone profiling engine for real-time text.',
    url: 'https://silencioorgs.dev/#projects',
  },
  {
    id: 'fb-automation',
    name: 'AI Facebook Content Automation',
    category: 'Workflow Pipeline · n8n & AI',
    summary: 'Automated content drafting, scheduling, and publishing workflow.',
    url: 'https://silencioorgs.dev/#projects',
  },
  {
    id: 'rydar-telemetry',
    name: 'Rydar Mobile Telemetry',
    category: 'Cross-Platform Mobile · Telemetry',
    summary: 'Mobile companion telemetry dashboard built for live ride tracking.',
    url: 'https://silencioorgs.dev/#projects',
  },
];

export const BENTO_SVG_CARDS = [
  {
    id: 'dashboard-hero',
    title: 'Top Bento Dashboard Header',
    src: '/assets/bento/dashboard-hero.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Asnor Sumdad — Dark Orange Bento Dashboard',
  },
  {
    id: 'github-activity-bar',
    title: 'GitHub Calendar Grid (Count per Square) + Orange Activity Graph',
    src: '/assets/bento/github-activity-bar.svg',
    href: 'https://github.com/SilencioOrgs',
    alt: 'GitHub Activity Calendar with Count per Square and Trend Graph',
  },
  {
    id: 'bento-focus-projects',
    title: 'Core Focus & Selected Work Bento Grid',
    src: '/assets/bento/bento-focus-projects.svg',
    href: 'https://github.com/SilencioOrgs/exeku',
    alt: 'Core Focus and Featured Builds Bento Grid',
  },
  {
    id: 'bento-stack-connect',
    title: 'Technical Stack & Connect Bento Row',
    src: '/assets/bento/bento-stack-connect.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Technical Stack and Open for Work Bento Card',
  },
];

export function filterSkillGroups(
  groups: SkillGroup[],
  track: SkillTrack,
  query: string
): SkillGroup[] {
  const normalizedQuery = query.trim().toLowerCase();

  return groups
    .filter((group) => track === 'all' || group.track === track)
    .map((group) => {
      if (!normalizedQuery) {
        return group;
      }

      const titleMatches =
        group.title.toLowerCase().includes(normalizedQuery) ||
        group.pillar.toLowerCase().includes(normalizedQuery);

      if (titleMatches) {
        return group;
      }

      const matchingItems = group.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery)
      );

      return {
        ...group,
        items: matchingItems,
      };
    })
    .filter((group) => group.items.length > 0);
}

export function countSkills(groups: SkillGroup[]): number {
  return groups.reduce((total, group) => total + group.items.length, 0);
}

export function formatStackLine(stack: string[]): string {
  return stack.join(' · ');
}

export function parseReadmeSummary(markdown: string): ReadmeSummary {
  const lines = markdown.split(/\r?\n/);
  const svgMatches = markdown.match(/\.\/assets\/bento\/[a-z0-9-]+\.svg/gi);
  const linkMatches = markdown.match(/https?:\/\/[^\s)"'>]+/g);
  const hasAboutSection = /^#{1,4}\s+about\b/im.test(markdown);

  return {
    lineCount: lines.length,
    svgCardCount: svgMatches ? svgMatches.length : 0,
    linkCount: linkMatches ? linkMatches.length : 0,
    hasAboutSection,
  };
}
