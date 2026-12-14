/**
 * UI Renderer & Interaction Engine
 * Renders repository cards (with Live Demo links), Bento skills grid, skeletons, and search debounce.
 */

import { LANGUAGE_COLORS } from './github.js';

const SKILL_ICONS = {
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  server: '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
};

export function renderRepositories(repos, containerId = 'repos-container') {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (repos.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 48px 24px; text-align: center; border-radius: var(--radius-lg); background: var(--slate-900); border: 1px solid var(--border-subtle);">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 12px; color: var(--slate-500);">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <h4 style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">No repositories match your filter</h4>
        <p style="font-size: 0.8125rem; color: var(--text-muted);">Try adjusting your search query or selecting a different language filter chip.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = repos
    .map((repo, idx) => {
      const langColor = LANGUAGE_COLORS[repo.language] || LANGUAGE_COLORS.Other;
      const delayMs = Math.min(idx * 40, 240);
      const demoHtml = repo.homepage
        ? `<a href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener noreferrer" class="repo-demo-link" title="Open Live Demo">
            <span>Live</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17 17 7"></path>
              <path d="M7 7h10v10"></path>
            </svg>
          </a>`
        : '';

      return `
      <article class="repo-card" style="animation-delay: ${delayMs}ms;">
        <div class="repo-header">
          <a href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer" class="repo-name">
            ${escapeHtml(repo.displayTitle || repo.name)}
          </a>
          <span class="repo-lang-badge">
            <span class="repo-lang-dot" style="background-color: ${langColor};"></span>
            ${escapeHtml(repo.language)}
          </span>
        </div>

        <p class="repo-desc">${escapeHtml(repo.description)}</p>

        <div class="repo-meta">
          <div class="repo-stats">
            <span class="repo-stat" title="Stars">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>${repo.stars}</span>
            </span>
            <span class="repo-stat" title="Forks">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="6" y1="3" x2="6" y2="15"></line>
                <circle cx="18" cy="6" r="3"></circle>
                <circle cx="6" cy="18" r="3"></circle>
                <path d="M18 9a9 9 0 0 1-9 9"></path>
              </svg>
              <span>${repo.forks}</span>
            </span>
          </div>

          <div class="repo-footer-right">
            ${demoHtml}
            <span style="color: var(--slate-500); font-family: var(--font-mono); font-size: 0.6875rem;">${escapeHtml(repo.updatedAt)}</span>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

export function renderSkillsBento(skills, containerId = 'skills-container') {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.classList.add('skills-bento-grid');
  container.innerHTML = skills
    .map((group) => {
      const iconSvg = SKILL_ICONS[group.icon] || SKILL_ICONS.cpu;
      return `
      <div class="skill-bento-card">
        <div class="skill-card-head">
          <div class="skill-icon-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              ${iconSvg}
            </svg>
          </div>
          <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
        </div>
        <div class="skill-pills-wrap">
          ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>
    `;
    })
    .join('');
}

export function renderSkeletons(containerId = 'repos-container', count = 6) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = Array(count)
    .fill(0)
    .map(
      () => `
      <div class="skeleton-card">
        <div class="skeleton-shimmer"></div>
        <div style="display: flex; justify-content: space-between; gap: 12px;">
          <div class="skeleton-line" style="width: 55%; height: 16px;"></div>
          <div class="skeleton-line" style="width: 25%; height: 14px;"></div>
        </div>
        <div>
          <div class="skeleton-line" style="width: 100%; margin-bottom: 8px;"></div>
          <div class="skeleton-line" style="width: 80%;"></div>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-subtle); padding-top: 12px;">
          <div class="skeleton-line" style="width: 30%;"></div>
          <div class="skeleton-line" style="width: 25%;"></div>
        </div>
      </div>
    `
    )
    .join('');
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
