/**
 * GitHub REST API Client
 * Fetches public repositories with localStorage TTL caching and curated fallback descriptions.
 */

import { REPO_OVERRIDES } from './config.js';

const CACHE_KEY = 'mw_github_repos_cache_v3';
const CACHE_TTL_MS = 45 * 60 * 1000;

export const LANGUAGE_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  C: '#555555',
  'C++': '#f34b7d',
  Other: '#06b6d4',
};

export async function fetchUserRepositories(username = 'Mahmoud-Walid1', forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { timestamp, data } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_TTL_MS && Array.isArray(data) && data.length > 0) {
          return { data, fromCache: true, timestamp };
        }
      }
    } catch (e) {
      console.warn('Cache read error:', e);
    }
  }

  const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github.v3+json' },
    });

    if (!response.ok) {
      throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
    }

    const rawRepos = await response.json();

    const processed = rawRepos
      .filter((repo) => !repo.fork && repo.name !== username)
      .map((repo) => {
        const override = REPO_OVERRIDES[repo.name];
        return {
          id: repo.id,
          name: repo.name,
          displayTitle: override?.title || repo.name.replace(/[-_]+/g, ' '),
          description: repo.description || override?.description || 'Public engineering repository on GitHub.',
          language: repo.language || 'Other',
          stars: repo.stargazers_count || 0,
          forks: repo.forks_count || 0,
          url: repo.html_url,
          homepage: repo.homepage && repo.homepage.trim().length > 0 ? repo.homepage.trim() : null,
          updatedAt: new Date(repo.updated_at).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        };
      });

    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: processed }));
    } catch (e) {
      console.warn('Cache write error:', e);
    }

    return { data: processed, fromCache: false, timestamp: Date.now() };
  } catch (err) {
    console.error('Failed to fetch from GitHub API, checking stale cache:', err);
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data } = JSON.parse(cached);
        if (data && data.length > 0) return { data, fromCache: true, isStale: true };
      }
    } catch (_) {}
    throw err;
  }
}
