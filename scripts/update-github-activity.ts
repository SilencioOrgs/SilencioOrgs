import fs from 'node:fs';
import path from 'node:path';
import {
  fetchLiveGitHubActivity,
  renderGitHubActivitySvg,
  resolveGitHubUsername,
} from '../src/utils/githubActivity.ts';

async function main() {
  const token = (process.env.GH_TOKEN ?? process.env.GITHUB_TOKEN ?? '').trim();
  const username = resolveGitHubUsername(process.env.GITHUB_USERNAME);

  if (!token) {
    console.error(
      'Missing GH_TOKEN or GITHUB_TOKEN environment variable. Skipping SVG update.'
    );
    process.exit(1);
  }

  const activity = await fetchLiveGitHubActivity(username, token);
  const svg = renderGitHubActivitySvg(activity);

  const outputDir = path.resolve(process.cwd(), 'assets', 'bento');
  const outputPath = path.resolve(outputDir, 'github-activity-bar.svg');

  if (!outputPath.startsWith(outputDir + path.sep)) {
    throw new Error('Resolved SVG output path is outside assets/bento');
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, svg, 'utf-8');

  console.log(
    `Updated assets/bento/github-activity-bar.svg for @${activity.username} (${activity.annualContributions} annual contributions).`
  );
}

main().catch((err) => {
  console.error(
    'Failed to update GitHub activity SVG:',
    err instanceof Error ? err.message : 'Unknown error'
  );
  process.exit(1);
});
