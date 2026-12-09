import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  fetchLiveGitHubActivity,
  getBaselineGitHubActivity,
  resolveGitHubUsername,
  type GitHubActivityPayload,
} from './src/utils/githubActivity.ts';

const PORT = 3000;
const HOST = '0.0.0.0';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

interface CachedActivity {
  payload: GitHubActivityPayload;
  expiresAt: number;
}

let activityCache: CachedActivity | null = null;

async function getActivityPayload(): Promise<GitHubActivityPayload> {
  const now = Date.now();
  if (activityCache && activityCache.expiresAt > now) {
    return activityCache.payload;
  }

  const token = (process.env.GITHUB_TOKEN ?? '').trim();
  const username = resolveGitHubUsername(process.env.GITHUB_USERNAME);

  if (!token) {
    return getBaselineGitHubActivity();
  }

  try {
    const livePayload = await fetchLiveGitHubActivity(username, token);
    activityCache = {
      payload: livePayload,
      expiresAt: now + CACHE_TTL_MS,
    };
    return livePayload;
  } catch {
    // Gracefully fall back to the baseline calendar without exposing upstream errors or tokens
    return getBaselineGitHubActivity();
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  const bentoAssetsDir = path.resolve(process.cwd(), 'assets', 'bento');

  // Serve GitHub Bento SVG cards with strict path confinement
  app.get('/assets/bento/:filename', (req, res) => {
    const rawName = String(req.params.filename ?? '');
    if (!/^[a-z0-9-]+\.svg$/i.test(rawName)) {
      res.status(400).send('Invalid asset name');
      return;
    }

    const resolvedPath = path.resolve(bentoAssetsDir, rawName);
    if (!resolvedPath.startsWith(bentoAssetsDir + path.sep)) {
      res.status(403).send('Forbidden');
      return;
    }

    if (!fs.existsSync(resolvedPath)) {
      res.status(404).send('Not found');
      return;
    }

    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.sendFile(resolvedPath);
  });

  // Live GitHub Activity proxy endpoint (reads server-side GITHUB_TOKEN only)
  app.get('/api/github-activity', async (_req, res) => {
    try {
      const payload = await getActivityPayload();
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json(payload);
    } catch {
      res.json(getBaselineGitHubActivity());
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
