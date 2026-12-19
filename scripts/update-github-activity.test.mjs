import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  buildBaselineFullYearCalendar,
  escapeXml,
  getOrangeIntensityLevel,
  isValidGitHubUsername,
  normalizeFullYearCalendar,
  renderFullYearActivitySvg,
  resolveGitHubUsername,
} from './update-github-activity.mjs';

test('validates GitHub usernames strictly and escapes XML safely', () => {
  assert.equal(isValidGitHubUsername('SilencioOrgs'), true);
  assert.equal(isValidGitHubUsername('bad/user/../etc'), false);
  assert.equal(resolveGitHubUsername('<script>'), 'SilencioOrgs');
  assert.equal(escapeXml(`"A" & <B>`), '&quot;A&quot; &amp; &lt;B&gt;');
});

test('normalizes a full 53-week GitHub year and renders monochrome pixel SVG without commit counts in cells', () => {
  const baseline = buildBaselineFullYearCalendar('SilencioOrgs');
  assert.equal(baseline.weeksCount, 53);
  assert.equal(baseline.cells.length, 53 * 7);
  assert.equal(baseline.weeklyPoints.length, 53);

  const svg = renderFullYearActivitySvg(baseline);
  assert.ok(svg.startsWith('<svg width="880" height="364"'));
  assert.ok(svg.includes('#0A0A0A'));
  assert.ok(svg.includes('@SilencioOrgs'));
  assert.ok(svg.includes('Full-Year 7-Row x 53-Week Pixel Contribution Grid'));
  assert.ok(svg.includes('<path d="M '));

  const heavyCalendar = {
    totalContributions: 1879,
    weeks: Array.from({ length: 53 }, (_, w) => ({
      contributionDays: Array.from({ length: 7 }, (_, d) => ({
        date: new Date(Date.UTC(2025, 11, 7) + (w * 7 + d) * 86400000)
          .toISOString()
          .slice(0, 10),
        contributionCount: w === 45 && d === 2 ? 120 : w === 45 && d === 3 ? 27 : d,
        contributionLevel:
          w === 45 && d === 2
            ? 'FOURTH_QUARTILE'
            : w === 45 && d === 3
              ? 'FIRST_QUARTILE'
              : d === 0
                ? 'NONE'
                : 'FIRST_QUARTILE',
        weekday: d,
      })),
    })),
  };

  const normalized = normalizeFullYearCalendar('SilencioOrgs', heavyCalendar);
  const heavySvg = renderFullYearActivitySvg(normalized);
  assert.ok(heavySvg.includes('1,879 contributions in the past year'));
  assert.ok(heavySvg.includes('width="12.4" height="12.4" fill="#383838" stroke="#4D4D4D" stroke-width="0.75" />'));
  assert.ok(heavySvg.includes('width="12.4" height="12.4" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.75" />'));
  const gridBlock = heavySvg.match(/<g shape-rendering="crispEdges">([\s\S]*?)<\/g>/)?.[1] ?? '';
  assert.equal(gridBlock.includes('<text'), false);
  assert.equal(getOrangeIntensityLevel(0), 0);
  assert.equal(getOrangeIntensityLevel(27, 'FIRST_QUARTILE'), 1);
  assert.equal(getOrangeIntensityLevel(120, 'FOURTH_QUARTILE'), 4);
  assert.equal(getOrangeIntensityLevel(120), 4);
});

test('verifies README.md and all 4 B&W pixel bento SVGs stay free of About and ToonForge', () => {
  const readme = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf-8');
  const hero = fs.readFileSync(
    new URL('../assets/bento/dashboard-hero.svg', import.meta.url),
    'utf-8'
  );
  const focus = fs.readFileSync(
    new URL('../assets/bento/bento-focus-projects.svg', import.meta.url),
    'utf-8'
  );
  const stack = fs.readFileSync(
    new URL('../assets/bento/bento-stack-connect.svg', import.meta.url),
    'utf-8'
  );

  assert.equal(/^#{1,4}\s+about\b/im.test(readme), false);
  assert.equal(/toonforge/i.test(readme), false);
  assert.equal(/toonforge/i.test(focus), false);
  assert.ok(readme.includes('href="https://exeku.tech"'));
  assert.equal(readme.includes('github.com/SilencioOrgs/exeku'), false);
  assert.ok(hero.includes('#0A0A0A'));
  assert.ok(focus.includes('#0A0A0A'));
  assert.ok(stack.includes('#0A0A0A'));
});
