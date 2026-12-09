import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeXml,
  getBaselineGitHubActivity,
  isValidGitHubUsername,
  normalizeGitHubCalendar,
  renderGitHubActivitySvg,
  resolveGitHubUsername,
  type RawGitHubCalendar,
} from './githubActivity';

function createMockCalendar(totalWeeks: number): RawGitHubCalendar {
  const start = new Date(Date.UTC(2026, 6, 5)); // Sunday, Jul 5 2026
  const weeks = Array.from({ length: totalWeeks }, (_, weekIdx) => {
    const contributionDays = Array.from({ length: 7 }, (_, dayIdx) => {
      const dt = new Date(start.getTime() + (weekIdx * 7 + dayIdx) * 86400000);
      const iso = dt.toISOString().slice(0, 10);
      const count = weekIdx === totalWeeks - 3 && dayIdx === 2 ? 24 : (weekIdx + dayIdx) % 9;
      return {
        date: iso,
        contributionCount: count,
        weekday: dt.getUTCDay(),
      };
    });
    return { contributionDays };
  });

  return {
    totalContributions: 1420,
    weeks,
  };
}

test('validates GitHub usernames strictly and falls back safely', () => {
  assert.equal(isValidGitHubUsername('SilencioOrgs'), true);
  assert.equal(isValidGitHubUsername('asnor-dev-01'), true);
  assert.equal(isValidGitHubUsername('-invalid'), false);
  assert.equal(isValidGitHubUsername('user/../../etc'), false);
  assert.equal(isValidGitHubUsername('<script>alert(1)</script>'), false);

  assert.equal(resolveGitHubUsername('SilencioOrgs'), 'SilencioOrgs');
  assert.equal(resolveGitHubUsername('bad/user!'), 'SilencioOrgs');
});

test('escapes XML special characters safely for SVG rendering', () => {
  assert.equal(
    escapeXml(`<text>"A" & 'B'</text>`),
    '&lt;text&gt;&quot;A&quot; &amp; &apos;B&apos;&lt;/text&gt;'
  );
});

test('normalizes GitHub GraphQL contributionCalendar into 22 weeks x 7 days', () => {
  const mock = createMockCalendar(30);
  const normalized = normalizeGitHubCalendar('SilencioOrgs', mock, 22);

  assert.equal(normalized.username, 'SilencioOrgs');
  assert.equal(normalized.source, 'github-live');
  assert.equal(normalized.annualContributions, 1420);
  assert.equal(normalized.weeksCount, 22);
  assert.equal(normalized.cells.length, 22 * 7);
  assert.equal(normalized.weeklyPoints.length, 22);
  assert.ok(normalized.monthMarkers.length >= 4);

  const peakCell = normalized.cells.find((c) => c.count === 24);
  assert.ok(peakCell);
  assert.equal(peakCell.weekIndex, 19);
  assert.equal(peakCell.dayIndex, 2);
});

test('renders valid dark-mode orange SVG containing real counts and clamped peak badge', () => {
  const baseline = getBaselineGitHubActivity();
  const svg = renderGitHubActivitySvg(baseline);

  assert.ok(svg.startsWith('<svg width="880" height="456"'));
  assert.ok(svg.includes('#161B22'));
  assert.ok(svg.includes('@SilencioOrgs'));
  assert.ok(svg.includes('1,871 contributions in the past year'));
  assert.ok(svg.includes('87 peak'));
  assert.ok(svg.includes('<path d="M '));
  assert.ok(svg.includes('>21</text>'));

  // Test peak at week 0 to ensure badge X stays inside bounds (>= 64)
  const edgeMock = createMockCalendar(22);
  edgeMock.weeks[0].contributionDays[1].contributionCount = 50;
  const edgeSvg = renderGitHubActivitySvg(
    normalizeGitHubCalendar('SilencioOrgs', edgeMock, 22)
  );
  assert.ok(edgeSvg.includes('x="64.0" y="314.0"'));
});
