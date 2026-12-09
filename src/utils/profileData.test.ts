import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  SKILL_GROUPS,
  FEATURED_PROJECTS,
  MONTHLY_ACTIVITY,
  DAILY_ACTIVITY,
  filterSkillGroups,
  countSkills,
  formatStackLine,
  sumMonthlyActivity,
  getPeakMonthlyActivity,
  getOrangeIntensityLevel,
  parseReadmeSummary,
} from './profileData';

test('contains all 35 technologies and 1,871 total annual GitHub contributions', () => {
  assert.equal(countSkills(SKILL_GROUPS), 35);
  assert.equal(sumMonthlyActivity(MONTHLY_ACTIVITY), 1871);
  assert.equal(DAILY_ACTIVITY.length, 20);
});

test('identifies October as peak activity month and classifies orange intensity levels', () => {
  const peak = getPeakMonthlyActivity(MONTHLY_ACTIVITY);
  assert.ok(peak);
  assert.equal(peak.month, 'OCT');
  assert.equal(peak.count, 212);

  assert.equal(getOrangeIntensityLevel(0, 24), 0);
  assert.equal(getOrangeIntensityLevel(4, 24), 1);
  assert.equal(getOrangeIntensityLevel(11, 24), 2);
  assert.equal(getOrangeIntensityLevel(17, 24), 3);
  assert.equal(getOrangeIntensityLevel(24, 24), 4);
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

test('verifies Exeku is featured without ToonForge and README omits About and ToonForge', () => {
  assert.equal(FEATURED_PROJECTS.length, 1);
  assert.equal(FEATURED_PROJECTS[0].id, 'exeku');
  assert.equal(
    FEATURED_PROJECTS.some((p) => p.id.toLowerCase().includes('toonforge')),
    false
  );

  const readmeRaw = readFileSync(
    new URL('../../README.md', import.meta.url),
    'utf-8'
  );
  const focusSvg = readFileSync(
    new URL('../../assets/bento/bento-focus-projects.svg', import.meta.url),
    'utf-8'
  );
  const activitySvg = readFileSync(
    new URL('../../assets/bento/github-activity-bar.svg', import.meta.url),
    'utf-8'
  );
  const summary = parseReadmeSummary(readmeRaw);
  assert.equal(summary.svgCardCount, 4);
  assert.equal(summary.hasAboutSection, false);
  assert.ok(summary.linkCount >= 4);
  assert.equal(/toonforge/i.test(readmeRaw), false);
  assert.equal(/toonforge/i.test(focusSvg), false);
  assert.equal(/toonforge/i.test(activitySvg), false);
});
