/**
 * Entry point: fetches public GitHub telemetry and renders Dark/Light Bento assets + README.md.
 */

import fs from 'node:fs';
import path from 'node:path';
import { CONTACTS, PROFILE, VENTURES } from './config/profile.config.js';
import { fetchGitHubData } from './services/github.service.js';
import { buildMetrics } from './services/metrics.service.js';
import { renderHeroCard } from './cards/hero.card.js';
import { renderVentureCard } from './cards/venture.card.js';
import { renderProjectCard } from './cards/project.card.js';
import { renderStackActivityCard } from './cards/stack-activity.card.js';
import { renderContactPill } from './cards/contact-pill.card.js';
import { buildReadme } from './builders/readme.builder.js';

const OUT_DIR = path.resolve(process.cwd(), 'assets/bento');
const MODES = ['dark', 'light'];

function writeDualTheme(baseName, renderFn) {
  for (const mode of MODES) {
    fs.writeFileSync(path.join(OUT_DIR, `${baseName}-${mode}.svg`), renderFn(mode), 'utf8');
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const raw = await fetchGitHubData(PROFILE.username);
  const metrics = buildMetrics(raw);

  writeDualTheme('hero', (mode) => renderHeroCard(metrics, mode));

  VENTURES.forEach((venture, idx) => {
    writeDualTheme(`venture-${venture.id}`, (mode) => renderVentureCard(venture, mode, idx * 80));
  });

  metrics.featuredProjects.forEach((project, idx) => {
    writeDualTheme(`project-${idx + 1}`, (mode) => renderProjectCard(project, mode, idx));
  });

  writeDualTheme('stack-activity', (mode) => renderStackActivityCard(metrics, mode));

  CONTACTS.forEach((contact) => {
    writeDualTheme(`contact-${contact.id}`, (mode) => renderContactPill(contact, mode));
  });

  fs.writeFileSync(path.resolve(process.cwd(), 'README.md'), buildReadme(metrics), 'utf8');

  console.log(
    `Generated Bento profile for ${PROFILE.username}: ${metrics.publicRepoCount} public repos, ` +
    `${metrics.totalContributions} yearly contributions, ${metrics.featuredProjects.length} featured projects.`
  );
}

main().catch((err) => {
  console.error('Profile generation failed:', err);
  process.exit(1);
});
