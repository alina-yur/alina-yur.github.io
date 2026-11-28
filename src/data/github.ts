// Fetches star and fork counts from the GitHub API when the site is built.
// On GitHub Actions the workflow passes GITHUB_TOKEN, which raises the rate limit.
// If the request fails (offline, rate-limited), the counts are simply not shown.

export type RepoStats = { stars: number; forks: number };

const cache = new Map<string, Promise<RepoStats | undefined>>();

export function repoStats(repoUrl: string): Promise<RepoStats | undefined> {
  const m = repoUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  if (!m) return Promise.resolve(undefined);
  const key = `${m[1]}/${m[2]}`;
  if (!cache.has(key)) cache.set(key, load(key));
  return cache.get(key)!;
}

async function load(key: string): Promise<RepoStats | undefined> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(`https://api.github.com/repos/${key}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'alina-yur.github.io',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return undefined;
    const d = (await res.json()) as { stargazers_count?: number; forks_count?: number };
    if (typeof d.stargazers_count !== 'number') return undefined;
    return { stars: d.stargazers_count, forks: d.forks_count ?? 0 };
  } catch {
    return undefined;
  }
}
