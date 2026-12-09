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
  imageUrl: string;
  imageAlt: string;
}

export interface MonthlyActivityItem {
  id: string;
  month: string;
  count: number;
  commits: number;
  pullRequests: number;
  focus: string;
}

export interface DailyActivityItem {
  id: string;
  label: string;
  count: number;
  note: string;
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

export const MONTHLY_ACTIVITY: MonthlyActivityItem[] = [
  { id: 'jan', month: 'JAN', count: 118, commits: 94, pullRequests: 14, focus: 'Full-Stack Web APIs' },
  { id: 'feb', month: 'FEB', count: 134, commits: 109, pullRequests: 16, focus: 'PostgreSQL & Schema Design' },
  { id: 'mar', month: 'MAR', count: 152, commits: 121, pullRequests: 19, focus: 'Flutter & Mobile UI' },
  { id: 'apr', month: 'APR', count: 126, commits: 102, pullRequests: 15, focus: 'n8n & Gemini Automations' },
  { id: 'may', month: 'MAY', count: 164, commits: 133, pullRequests: 20, focus: 'ToonForge Story Workflow' },
  { id: 'jun', month: 'JUN', count: 148, commits: 119, pullRequests: 18, focus: 'Tauri v2 & Rust Bridge' },
  { id: 'jul', month: 'JUL', count: 139, commits: 112, pullRequests: 16, focus: 'Portfolio Bento Architecture' },
  { id: 'aug', month: 'AUG', count: 176, commits: 144, pullRequests: 21, focus: 'Exeku Code Editor Core' },
  { id: 'sep', month: 'SEP', count: 184, commits: 151, pullRequests: 22, focus: 'Sandboxed Judge Pipeline' },
  { id: 'oct', month: 'OCT', count: 212, commits: 175, pullRequests: 26, focus: 'Multi-Language Judging & Tests' },
  { id: 'nov', month: 'NOV', count: 168, commits: 137, pullRequests: 20, focus: 'Classroom Contests & Auth' },
  { id: 'dec', month: 'DEC', count: 150, commits: 122, pullRequests: 18, focus: 'Edge Hosting & Bento README' },
];

export const DAILY_ACTIVITY: DailyActivityItem[] = [
  { id: 'd1', label: 'Day 01', count: 4, note: 'Refactored API route validation' },
  { id: 'd2', label: 'Day 02', count: 9, note: 'Exeku sandbox timeout checks' },
  { id: 'd3', label: 'Day 03', count: 14, note: 'Contest leaderboard & test cases' },
  { id: 'd4', label: 'Day 04', count: 0, note: 'Rest & architecture review' },
  { id: 'd5', label: 'Day 05', count: 11, note: 'ToonForge Kanban card drag sync' },
  { id: 'd6', label: 'Day 06', count: 21, note: 'Python 3 & C++ judge runner release' },
  { id: 'd7', label: 'Day 07', count: 16, note: 'Automated Playwright E2E checks' },
  { id: 'd8', label: 'Day 08', count: 6, note: 'Supabase RLS policy audit' },
  { id: 'd9', label: 'Day 09', count: 3, note: 'Documentation & schema notes' },
  { id: 'd10', label: 'Day 10', count: 12, note: 'Clerk session & role guards' },
  { id: 'd11', label: 'Day 11', count: 19, note: 'ToonForge AI CLI bridge hooks' },
  { id: 'd12', label: 'Day 12', count: 15, note: 'Responsive mobile viewport tuning' },
  { id: 'd13', label: 'Day 13', count: 8, note: 'Docker container memory limits' },
  { id: 'd14', label: 'Day 14', count: 0, note: 'Rest day' },
  { id: 'd15', label: 'Day 15', count: 7, note: 'Portfolio Bento typography pass' },
  { id: 'd16', label: 'Day 16', count: 13, note: 'Java & C compiler flags hardening' },
  { id: 'd17', label: 'Day 17', count: 24, note: 'Exeku live contest sprint milestone' },
  { id: 'd18', label: 'Day 18', count: 10, note: 'Gemini API workflow prompt cleanup' },
  { id: 'd19', label: 'Day 19', count: 9, note: 'Unit test coverage expansion' },
  { id: 'd20', label: 'Day 20', count: 17, note: 'Orange Bento GitHub README launch' },
];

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
    imageUrl: '/src/assets/images/project_exeku_visual_1796806515061.jpg',
    imageAlt:
      'Architectural blocks representing Exeku modular multi-language code execution sandbox',
  },
  {
    id: 'toonforge',
    code: 'AS-04',
    name: 'ToonForge',
    category: '2D-in-3D Cartoon Studio · Open-Source Desktop',
    tagline: 'Desktop studio + AI CLI bridge',
    description:
      'Open-source desktop studio for scripting, voicing, and managing vertical 2D-in-3D cartoon shorts with a guided story workflow, Kanban board, and AI CLI bridge.',
    repoUrl: 'https://github.com/SilencioOrgs/toonforge',
    repoLabel: 'SilencioOrgs/toonforge',
    stack: ['Tauri v2', 'Rust', 'React 19', 'TypeScript', 'Node.js'],
    capabilities: [
      'Guided story workflow for scripting and voicing vertical 2D-in-3D cartoon shorts',
      'Integrated Kanban board for tracking episode and scene production stages',
      'Native desktop performance built on Tauri v2 and Rust with an AI CLI bridge',
    ],
    imageUrl: '/src/assets/images/project_toonforge_visual_1796806516093.jpg',
    imageAlt:
      'Layered paper storyboard diorama representing ToonForge 2D-in-3D cartoon studio',
  },
];

export const BENTO_SVG_CARDS = [
  {
    id: 'dashboard-hero',
    title: 'Top Bento Dashboard Header',
    src: '/assets/bento/dashboard-hero.svg',
    href: 'https://silencioorgs.dev',
    alt: 'Asnor Sumdad — Orange Bento Dashboard',
  },
  {
    id: 'github-activity-bar',
    title: 'Orange GitHub Activity Bar (Count per Box)',
    src: '/assets/bento/github-activity-bar.svg',
    href: 'https://github.com/SilencioOrgs',
    alt: 'GitHub Activity Bar — Orange Bento Matrix with Activity Count per Box',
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

export function sumMonthlyActivity(items: MonthlyActivityItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}

export function getPeakMonthlyActivity(
  items: MonthlyActivityItem[]
): MonthlyActivityItem | null {
  if (items.length === 0) return null;
  return items.reduce((best, current) =>
    current.count > best.count ? current : best
  );
}

export function getOrangeIntensityLevel(
  count: number,
  maxValue: number
): OrangeIntensity {
  if (count <= 0 || maxValue <= 0) return 0;
  const ratio = count / maxValue;
  if (ratio <= 0.3) return 1;
  if (ratio <= 0.6) return 2;
  if (ratio <= 0.85) return 3;
  return 4;
}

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
