/**
 * Builds the clean, adaptive Dark/Light Bento Grid README.md.
 */

import { CONTACTS, PROFILE, VENTURES } from '../config/profile.config.js';

function pictureTag(name, alt, width) {
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/bento/${name}-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./assets/bento/${name}-light.svg"><img alt="${alt}" src="./assets/bento/${name}-dark.svg" width="${width}" /></picture>`;
}

export function buildReadme(metrics) {
  const ventureLinks = VENTURES.map(
    (v) => `  <a href="${v.url}">${pictureTag(`venture-${v.id}`, v.name, '49.2%')}</a>`
  ).join('\n');

  const projectLinks = metrics.featuredProjects.map(
    (p, idx) => `  <a href="${p.url}">${pictureTag(`project-${idx + 1}`, p.title, '49.2%')}</a>`
  );

  const contactLinks = CONTACTS.map(
    (c) => `  <a href="${c.url}">${pictureTag(`contact-${c.id}`, c.label, '19.2%')}</a>`
  ).join('\n');

  return `<div align="center">

<a href="${PROFILE.portfolioUrl}">${pictureTag('hero', `${PROFILE.name} Overview`, '100%')}</a>

<br />

<p align="center">
${ventureLinks}
</p>

<p align="center">
${projectLinks.slice(0, 2).join('\n')}
</p>

<p align="center">
${projectLinks.slice(2, 4).join('\n')}
</p>

${pictureTag('stack-activity', 'Core Stack and 12-Week Activity Pulse', '100%')}

<br />

<p align="center">
${contactLinks}
</p>

<sub>Auto-updated every 12h via GitHub Actions &bull; Last synced ${metrics.syncedDate}</sub>

</div>
`;
}
