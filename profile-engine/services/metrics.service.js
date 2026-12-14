/**
 * Transforms raw GitHub telemetry into clean Bento card datasets.
 */

import { FEATURED_OVERRIDES, PROFILE } from '../config/profile.config.js';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonthYear(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function formatSyncDate(date = new Date()) {
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${MONTH_NAMES[date.getUTCMonth()]} ${day}, ${date.getUTCFullYear()}`;
}

function computeTopLanguages(repos) {
  const totals = new Map();

  for (const repo of repos) {
    if (repo.name === PROFILE.username) continue;
    const edges = repo.languages?.edges || [];
    if (edges.length > 0) {
      for (const { size, node } of edges) {
        const prev = totals.get(node.name) || { name: node.name, color: node.color || '#64748B', size: 0 };
        prev.size += size;
        totals.set(node.name, prev);
      }
    } else if (repo.primaryLanguage) {
      const lang = repo.primaryLanguage;
      const prev = totals.get(lang.name) || { name: lang.name, color: lang.color || '#64748B', size: 0 };
      prev.size += 1000;
      totals.set(lang.name, prev);
    }
  }

  const sorted = [...totals.values()].sort((a, b) => b.size - a.size).slice(0, 4);
  const sum = sorted.reduce((acc, item) => acc + item.size, 0) || 1;

  let assigned = 0;
  return sorted.map((item, idx) => {
    const pct = idx === sorted.length - 1 ? 100 - assigned : Math.max(1, Math.round((item.size / sum) * 100));
    assigned += pct;
    return { name: item.name, color: item.color, pct };
  });
}

function computeWeeklySeries(weeks) {
  const slice = weeks.slice(-12);
  if (slice.length === 0) {
    return Array.from({ length: 12 }, (_, i) => ({ label: `W${i + 1}`, count: 0 }));
  }
  return slice.map((w, idx) => {
    const count = (w.contributionDays || []).reduce((acc, d) => acc + (d.contributionCount || 0), 0);
    return { label: `W${idx + 1}`, count };
  });
}

function selectFeaturedProjects(repos) {
  const candidates = repos.filter((r) => r.name !== PROFILE.username);

  const scored = candidates.map((repo) => {
    const override = FEATURED_OVERRIDES[repo.name];
    const ageDays = Math.max(0, (Date.now() - new Date(repo.pushedAt).getTime()) / 86400000);
    const recencyScore = Math.max(0, 45 - ageDays * 0.15);
    const liveBonus = repo.homepageUrl ? 22 : 0;
    const starBonus = (repo.stargazerCount || 0) * 15;
    const basePriority = override ? override.priority : 30;
    const score = basePriority + liveBonus + starBonus + recencyScore;

    return {
      score,
      name: repo.name,
      title: override?.title || repo.name.replace(/[-_]+/g, ' '),
      description: override?.desc || repo.description || 'Public engineering repository on GitHub.',
      url: repo.url,
      liveUrl: repo.homepageUrl || null,
      language: repo.primaryLanguage?.name || 'Code',
      languageColor: repo.primaryLanguage?.color || '#06B6D4',
      stars: repo.stargazerCount || 0,
      updatedLabel: formatMonthYear(repo.pushedAt),
      icon: override?.icon || 'code',
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 4);
}

export function buildMetrics(raw) {
  const weeklySeries = computeWeeklySeries(raw.weeks);
  const last12WeeksTotal = weeklySeries.reduce((acc, w) => acc + w.count, 0);

  return {
    publicRepoCount: raw.publicRepoCount,
    totalContributions: raw.totalContributions,
    last12WeeksTotal,
    weeklySeries,
    topLanguages: computeTopLanguages(raw.repos),
    featuredProjects: selectFeaturedProjects(raw.repos),
    syncedDate: formatSyncDate(),
  };
}
