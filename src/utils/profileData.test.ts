import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  SKILL_GROUPS,
  FEATURED_PROJECTS,
  ACTIVITY_CALENDAR_CELLS,
  WEEKLY_TREND_POINTS,
  CALENDAR_WEEK_COUNT,
  filterSkillGroups,
  countSkills,
  formatStackLine,
  sumCalendarWindow,
  getPeakWeeklyTrend,
  getOrangeIntensityLevel,
  buildTrendSvgPaths,
  parseReadmeSummary,
} from './profileData';

test('contains 35 tools and a full 22-week x 7-day GitHub calendar dataset', () => {
  assert.equal(countSkills(SKILL_GROUPS), 35);
  assert.equal(CALENDAR_WEEK_COUNT, 22);
  assert.equal(ACTIVITY_CALENDAR_CELLS.length, 22 * 7);
  assert.equal(WEEKLY_TREND_POINTS.length, 22);
  assert.ok(sumCalendarWindow(ACTIVITY_CALENDAR_CELLS) > 900);
});

test('computes peak weekly trend, SVG graph paths, and dark-mode orange intensity levels', () => {
  const peak = getPeakWeeklyTrend(WEEKLY_TREND_POINTS);
  assert.ok(peak);
  assert.equal(peak.monthLabel, 'Oct');
  assert.ok(peak.total >= 80);

  const { linePath, areaPath, coords } = buildTrendSvgPaths(
    WEEKLY_TREND_POINTS,
    800,
    120
  );
  assert.equal(coords.length, 22);
  assert.ok(linePath.startsWith('M '));
  assert.ok(areaPath.endsWith(' Z'));

  assert.equal(getOrangeIntensityLevel(0), 0);
  assert.equal(getOrangeIntensityLevel(3), 1);
  assert.equal(getOrangeIntensityLevel(7), 2);
  assert.equal(getOrangeIntensityLevel(13), 3);
  assert.equal(getOrangeIntensityLevel(19), 4);
});

test('filters skills by track and search query accurately', () => {
  const aiGroups = filterSkillGroups(SKILL_GROUPS, 'ai-automation', '');
  assert.equal(aiGroups.length, 1);
  assert.deepEqual(aiGroups[0].items, [
    'Gemini API',
    'Ollama',
    'Claude Code',
    'n8n',
  ]);

  const rustMatches = filterSkillGroups(SKILL_GROUPS, 'all', 'rust');
  assert.equal(rustMatches.length, 1);
  assert.deepEqual(rustMatches[0].items, ['Rust']);

  const emptyMatches = filterSkillGroups(
    SKILL_GROUPS,
    'ai-automation',
    'PostgreSQL'
  );
  assert.equal(emptyMatches.length, 0);
});

test('formats project stack with typographic separators', () => {
  const exeku = FEATURED_PROJECTS.find((p) => p.id === 'exeku');
  assert.ok(exeku);
  assert.equal(
    formatStackLine(exeku.stack),
    'Next.js · React 19 · TypeScript · Tailwind CSS · Supabase · Clerk · Three.js'
  );
});

test('verifies dark-mode SVGs, GitHub activity graph path, and no About/ToonForge in README', () => {
  assert.equal(FEATURED_PROJECTS.length, 1);
  assert.equal(FEATURED_PROJECTS[0].id, 'exeku');

  const readmeRaw = readFileSync(
    new URL('../../README.md', import.meta.url),
    'utf-8'
  );
  const heroSvg = readFileSync(
    new URL('../../assets/bento/dashboard-hero.svg', import.meta.url),
    'utf-8'
  );
  const activitySvg = readFileSync(
    new URL('../../assets/bento/github-activity-bar.svg', import.meta.url),
    'utf-8'
  );
  const focusSvg = readFileSync(
    new URL('../../assets/bento/bento-focus-projects.svg', import.meta.url),
    'utf-8'
  );
  const stackSvg = readFileSync(
    new URL('../../assets/bento/bento-stack-connect.svg', import.meta.url),
    'utf-8'
  );

  const summary = parseReadmeSummary(readmeRaw);
  assert.equal(summary.svgCardCount, 4);
  assert.equal(summary.hasAboutSection, false);
  assert.equal(/toonforge/i.test(readmeRaw), false);
  assert.equal(/toonforge/i.test(focusSvg), false);
  assert.equal(/toonforge/i.test(activitySvg), false);

  // Verify GitHub dark-mode surface color and embedded activity trend graph path
  assert.ok(heroSvg.includes('#161B22'));
  assert.ok(activitySvg.includes('#161B22'));
  assert.ok(activitySvg.includes('<path d="M '));
  assert.ok(focusSvg.includes('#161B22'));
  assert.ok(stackSvg.includes('#161B22'));
});
